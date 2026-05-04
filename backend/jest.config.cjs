/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  transform: {},
  // Ya no hace falta extensionsToTreatAsEsm porque "type": "module" en package.json indica que .js es ESM
  moduleFileExtensions: ['js', 'json'],
  testMatch: ['**/tests/**/*.test.js'],
  modulePathIgnorePatterns: ['<rootDir>/frontend'],
};
