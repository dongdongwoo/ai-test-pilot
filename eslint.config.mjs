// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['dist/**', 'coverage/**'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-unsafe-argument': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: "NewExpression[callee.name='Date'][arguments.length=0]",
          message: '현재 시각은 Clock을 주입해 사용하세요.',
        },
      ],
      'prettier/prettier': ['error', { endOfLine: 'auto' }],
    },
  },
  {
    files: ['src/common/clock/system-clock.ts'],
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
  {
    files: ['**/*.controller.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/*.repository',
                '**/*.repository.*',
                '**/repository/**',
                '**/repositories/**',
              ],
              message:
                'Controller는 repository를 직접 참조하지 말고 service를 경유하세요.',
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      '**/*.repository.ts',
      '**/repository/**/*.ts',
      '**/repositories/**/*.ts',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/*.controller',
                '**/*.controller.*',
                '**/*.service',
                '**/*.service.*',
              ],
              message:
                'Repository는 데이터 접근만 담당하며 controller/service를 참조하지 않습니다.',
            },
          ],
        },
      ],
    },
  },
);
