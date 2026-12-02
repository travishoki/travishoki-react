import fs from 'fs';
import { IncomingMessage, ServerResponse } from 'http';
import path from 'path';

import react from '@vitejs/plugin-react';
import { defineConfig, PluginOption } from 'vite';

const VIDEO_DIR = path.resolve(import.meta.dirname, 'media/videos');

// The videos live outside `public/` so that a production build does not copy
// several gigabytes into `dist/` for an FTP upload that only ever needs the
// app. They are uploaded to `/videos` on the server by hand instead. This
// serves the same paths from `media/` for the dev and preview servers, with
// byte ranges so seeking and scrubbing behave as they do in production.
const localVideos = (): PluginOption => {
	const serve = (
		req: IncomingMessage,
		res: ServerResponse,
		next: () => void,
	) => {
		const match = /^\/videos\/([^/?#]+)/.exec(req.url ?? '');

		if (!match) return next();

		const file = path.join(VIDEO_DIR, path.basename(match[1]));

		if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return next();

		const { size } = fs.statSync(file);
		const range = req.headers.range;

		res.setHeader('Accept-Ranges', 'bytes');
		res.setHeader('Content-Type', 'video/mp4');

		if (!range) {
			res.setHeader('Content-Length', size);
			fs.createReadStream(file).pipe(res);

			return;
		}

		const [from, to] = range.replace('bytes=', '').split('-');
		const start = Number(from) || 0;
		const end = to ? Number(to) : size - 1;

		res.statusCode = 206;
		res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
		res.setHeader('Content-Length', end - start + 1);
		fs.createReadStream(file, { end, start }).pipe(res);
	};

	return {
		name: 'local-videos',
		configurePreviewServer: (server) => {
			server.middlewares.use(serve);
		},
		configureServer: (server) => {
			server.middlewares.use(serve);
		},
	};
};

export default defineConfig({
	build: {
		rollupOptions: {
			output: {
				assetFileNames: (assetInfo) => {
					const name = assetInfo.names?.[0] ?? '';
					if (/\.(png|jpe?g|gif|svg|webp|ico)$/i.test(name))
						return 'images/[name]-[hash][extname]';
					if (/\.css$/i.test(name)) return 'assets/css/[name]-[hash][extname]';

					return 'assets/[name]-[hash][extname]';
				},
				chunkFileNames: 'assets/js/[name]-[hash].js',
				entryFileNames: 'assets/js/[name]-[hash].js',
			},
		},
	},
	css: {
		preprocessorOptions: {
			scss: {
				loadPaths: [
					path.resolve(import.meta.dirname, 'src'),
					path.resolve(import.meta.dirname, 'node_modules'),
				],
			},
		},
	},
	plugins: [react(), localVideos()],
	resolve: {
		alias: {
			src: path.resolve(import.meta.dirname, 'src'),
			'~animations': path.resolve(import.meta.dirname, 'src/animations'),
			'~components': path.resolve(import.meta.dirname, 'src/components'),
			'~const': path.resolve(import.meta.dirname, 'src/const'),
			'~helpers': path.resolve(import.meta.dirname, 'src/helpers'),
			'~hooks': path.resolve(import.meta.dirname, 'src/hooks'),
			'~images': path.resolve(import.meta.dirname, 'src/images'),
			'~svg': path.resolve(import.meta.dirname, 'src/svg'),
			'~types': path.resolve(import.meta.dirname, 'src/types'),
		},
	},
	server: {
		port: 3000,
	},
});
