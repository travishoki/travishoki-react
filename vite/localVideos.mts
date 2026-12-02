import fs from 'fs';
import { IncomingMessage, ServerResponse } from 'http';
import path from 'path';

import { PluginOption } from 'vite';

/**
 * Serves `/videos/*` from a folder outside `publicDir`.
 *
 * The site's videos are several gigabytes of clips that are uploaded to
 * `/videos` on the server by hand and are gitignored, so a production build has
 * no reason to copy them into `dist/`: the upload only ever needs the app. They
 * sit in `media/videos/` instead, and this gives the dev and preview servers the
 * same paths the built site uses.
 *
 * Byte ranges are honoured so seeking and scrubbing behave locally as they do in
 * production, where the host serves the files with `Accept-Ranges: bytes`.
 */
export const localVideos = (dir: string): PluginOption => {
	const serve = (
		req: IncomingMessage,
		res: ServerResponse,
		next: () => void,
	) => {
		const match = /^\/videos\/([^/?#]+)/.exec(req.url ?? '');

		if (!match) return next();

		// `basename` is what keeps a traversal inside the folder: anything that
		// resolves elsewhere falls through to the SPA handler.
		const file = path.join(dir, path.basename(match[1]));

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
