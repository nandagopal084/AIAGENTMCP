# Playwright Testing Project

A complete Playwright testing setup with TypeScript, page object model pattern, and example tests.

## Installation

```bash
npm install
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in UI mode
npm run test:ui

# Run tests in headed mode (browser visible)
npm run test:headed

# Debug tests
npm run test:debug
```

## Project Structure

- `tests/` - Test files
- `pages/` - Page Object Model classes
- `playwright.config.ts` - Playwright configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Project dependencies

## Configuration

Edit `playwright.config.ts` to:
- Change base URL
- Configure browsers (chromium, firefox, webkit)
- Set up reporters
- Configure retries and timeouts
