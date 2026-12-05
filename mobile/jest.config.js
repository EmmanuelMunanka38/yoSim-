module.exports = {
  preset: 'jest-expo',
  testMatch: ['**/__tests__/**/*.test.ts', '**/__tests__/**/*.test.tsx'],
  moduleNameMapper: { '^lucide-react-native$': '<rootDir>/__tests__/mocks/lucide.js' },
};
