# Front-Registrator Project Guidelines

This document provides essential information for developers working on the Front-Registrator project.

## Build/Configuration Instructions

### Prerequisites
- Node.js (version specified in package.json)
- npm or yarn

### Setup
1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```

### Development
To run the development server:
```
npm run dev
```
This starts the Next.js development server with experimental HTTPS support.

### Production Build
To create a production build:
```
npm run build
```

To start the production server:
```
npm run start
```
Note: The production server runs on port 3003 by default.

## Testing Information

### Test Structure
- Tests are located in the `tests` directory
- Unit tests are in the `tests/unit` subdirectory
- Tests follow the Jest testing framework conventions
- Test files should be named with `.test.ts` or `.spec.ts` extensions

### Running Tests
To run all tests:
```
npm test
```

To run a specific test file:
```
npm test -- "tests/path/to/test.test.ts"
```
Note: When specifying test paths on Windows, use forward slashes in quotes, not backslashes.

### Creating New Tests
1. Create a new test file in the appropriate directory (e.g., `tests/unit/helpers` for helper functions)
2. Import the necessary Jest functions:
   ```typescript
   import { expect, it, describe } from "@jest/globals";
   ```
3. Import the module to be tested:
   ```typescript
   import { yourFunction } from "@/path/to/module";
   ```
4. Structure your tests using `describe` and `it` blocks:
   ```typescript
   describe('Module or Function Name', () => {
     it('should do something specific', () => {
       // Setup
       const input = 'some input';
       
       // Action
       const result = yourFunction(input);
       
       // Assertion
       expect(result).toBe('expected output');
     });
   });
   ```

### Example Test
Here's a simple example of a test for a temperature conversion utility:

```typescript
// File: tests/unit/helpers/temperatureConverter.test.ts
import { celsiusToFahrenheit } from "@/helpers/temperatureConverter";
import { expect, it, describe } from "@jest/globals";

describe('Temperature Converter', () => {
  describe('celsiusToFahrenheit', () => {
    it('should convert 0°C to 32°F', () => {
      const celsius = 0;
      const result = celsiusToFahrenheit(celsius);
      expect(result).toBe(32);
    });
  });
});
```

## Additional Development Information

### Project Structure
- `api/`: API client functions for backend communication
- `app/`: Next.js app router pages and layouts
- `config/`: Configuration files and settings
- `features/`: Feature-specific components and logic
- `helpers/`: Utility functions
- `shared/`: Shared UI components and utilities
- `stores/`: MobX state stores
- `types/`: TypeScript type definitions

### State Management
- The project uses MobX for state management
- Store files are located in the `stores` directory
- Use the `mobx-react-lite` package for React component integration

### UI Components
- The project uses Tailwind CSS for styling
- Reusable UI components are in the `shared/ui` directory
- Component stories are created using Storybook

### Chart Libraries
- The project uses multiple chart libraries:
  - amCharts 5 for complex visualizations
  - Recharts for simpler charts

### Code Style
- Use TypeScript for type safety
- Follow the existing code structure and naming conventions
- Use functional components with hooks for React components
- Use absolute imports with the `@/` prefix (e.g., `@/helpers/formatMeasurement`)