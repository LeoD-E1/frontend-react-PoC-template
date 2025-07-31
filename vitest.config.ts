import { configDefaults, defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(viteConfig, defineConfig({
  test: {
    exclude: [...configDefaults.exclude, 'packages/template/*'],
    environment: 'jsdom',
    globals: true,
    setupFiles: './config/vitest.setup.ts',
    include: ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.tsx', '**/*.spec.ts'],
    maxWorkers: 2
  },
}))