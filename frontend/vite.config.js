import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages has no server-side routing: serving a copy of index.html as 404.html
// lets deep links such as /edumato/rest/3 load the app.
const spaFallback = () => {
    let outDir;
    return {
        name: 'spa-fallback',
        apply: 'build',
        configResolved: (config) => { outDir = resolve(config.root, config.build.outDir); },
        closeBundle: () => copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    };
};

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, import.meta.dirname);
    return {
        base: env.VITE_BASE || '/',
        plugins: [react(), spaFallback()],
        // the demo mode imports the sample data from ../database
        server: { port: 3000, fs: { allow: ['..'] } }
    };
});
