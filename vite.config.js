import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // اجعلها نقطة وشرطة مائلة (مهم جداً)
})