import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

// Set by run.mjs: one build per framework, into dist/<name>.
const name = process.env.DEMO;
const plugins = { html: [], react: [tailwindcss(), react()], vue: [vue()], svelte: [svelte()], native: [react()] }[name];

export default defineConfig({
  root: name,
  base: './',
  plugins,
  build: { outDir: `../dist/${name}`, emptyOutDir: true },
  define: name === 'native' ? { global: 'globalThis', __DEV__: 'false' } : {},
  resolve: name === 'native'
    ? { alias: { 'react-native': 'react-native-web' }, extensions: ['.web.tsx', '.web.ts', '.web.js', '.tsx', '.ts', '.js'] }
    : {},
});
