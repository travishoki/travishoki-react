import path from 'path';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { localVideos } from './vite/localVideos.mjs';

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
	plugins: [
		react(),
		localVideos(path.resolve(import.meta.dirname, 'media/videos')),
	],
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
