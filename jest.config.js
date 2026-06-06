/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  rootDir: '.',
  testMatch: ['**/tests/project.test.js'],
  transform: {},
  modulePathIgnorePatterns: ['<rootDir>/node_modules'],
}
