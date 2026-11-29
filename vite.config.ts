import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // "use memo" を書いたコンポーネントだけを React Compiler の対象にする
    babel({ presets: [reactCompilerPreset({ compilationMode: 'annotation' })] }),
  ],
})
