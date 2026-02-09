import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        // In Vitest 3.2+, 'projects' replaces the old 'workspace' config
        projects: [
            'project-voter/vitest.config.js',
            'project-election-admin/vitest.config.js',
            'project-observer/vitest.config.js',
            'project-sys-admin/vitest.config.js',
            'backend-api/vitest.config.mjs'
        ],
        reporters: ['default', 'html'], // Combined reports for the whole election system
    }
})