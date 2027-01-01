import tsslConfig from 'folib/eslint-config'

export default [
    ...tsslConfig({ tsconfigRootDir: import.meta.dirname }),
    // Include shared source modules with folib 0.6.0.
    { ignores: ['!source/*.ts'] },
]
