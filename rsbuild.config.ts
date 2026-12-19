import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
    plugins: [
        pluginReact({
            reactCompiler: true,
        }),
        pluginTailwindcss(),
    ],
    html: {
        template: './index.html',
    },
    resolve: {
        alias: {
            '@': './src',
        },
    },
    performance: {
        chunkSplit: {
            strategy: 'split-by-module',
        },
    },
});
