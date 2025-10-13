# Playwright Test Automation Coding Conventions

## Project Structure

```
├── tests/
│   ├── functional/                         # End-to-end tests
│   ├── api/                                # API tests
│   └── devices/                            # Tests on mobiles
├── pageFactory/PageRepository              # Page Object Models
├── helpers/                                # Helper functions and utilities
├── fixtures/                               # Test fixtures and data
├── config/                                 # Configuration files
└── utils/                                  # Utility functions
```

## Naming Conventions

### Files and Directories

- Use kebab-case for file and directory names
- Test files should end with `.test.ts`
- Page Object files should end with `.page.ts`
- Component Object files should end with `.component.ts`
- Helper files should end with `.helper.ts`

Examples:

```
login.test.ts
user-profile.page.ts
date-picker.component.ts
authentication.helper.ts
```

### Classes

- Use PascalCase for class names
- Page Object classes should end with "Page"
- Component Object classes should end with "Component"
- Helper classes should end with "Helper"

```typescript
class LoginPage {}
class DatePickerComponent {}
class AuthenticationHelper {}
```

### Methods and Variables

- Use camelCase for method and variable names
- Boolean variables should start with "is", "has", or "should"
- Use meaningful and descriptive names

```typescript
async navigateToHome() {}
const isUserLoggedIn = true;
const shouldDisplayError = false;
```

## Code Organization

### Page Objects

- Each page should have its own Page Object class
- Implement the singleton pattern for Page Objects
- Group related elements and actions together
- Use private methods for internal page functionality

```typescript
export class LoginPage {
  private static instance: LoginPage;
  private readonly page: Page;

  private constructor(page: Page) {
    this.page = page;
  }

  static getInstance(page: Page): LoginPage {
    if (!LoginPage.instance) {
      LoginPage.instance = new LoginPage(page);
    }
    return LoginPage.instance;
  }

  // Locators
  private readonly emailInput = 'input[name="email"]';
  private readonly passwordInput = 'input[name="password"]';
  private readonly loginButton = 'button[type="submit"]';

  // Actions
  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  private async enterEmail(email: string): Promise<void> {
    await this.page.fill(this.emailInput, email);
  }

  private async enterPassword(password: string): Promise<void> {
    await this.page.fill(this.passwordInput, password);
  }

  private async clickLoginButton(): Promise<void> {
    await this.page.click(this.loginButton);
  }
}
```

### Test Structure

- Use describe blocks to group related tests
- Use descriptive test names that explain the scenario
- Follow the Arrange-Act-Assert pattern
- Keep tests focused and atomic

```typescript
describe("User Authentication", () => {
  let loginPage: LoginPage;

  beforeEach(async () => {
    loginPage = LoginPage.getInstance(page);
  });

  test("should successfully log in with valid credentials", async () => {
    // Arrange
    const testUser = await TestDataHelper.getTestUser();

    // Act
    await loginPage.login(testUser.email, testUser.password);

    // Assert
    await expect(page).toHaveURL("/dashboard");
  });
});
```

## Best Practices

### Error Handling

- Implement custom error classes for different types of failures
- Use meaningful error messages
- Implement proper error handling and recovery mechanisms

```typescript
export class TestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TestError";
  }
}

export async function retry<T>(fn: () => Promise<T>, options: RetryOptions): Promise<T> {
  const {maxAttempts = 3, delay = 1000} = options;
  let lastError: Error;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt === maxAttempts) break;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new TestError(`Failed after ${maxAttempts} attempts: ${lastError.message}`);
}
```

### Data Management

- Use fixtures for test data
- Implement data generators for dynamic data
- Avoid hardcoding test data in test files

```typescript
export class TestDataGenerator {
  static generateUser(): User {
    return {
      email: `user_${Date.now()}@example.com`,
      password: `Test${Math.random().toString(36).slice(2)}!`,
      name: `Test User ${Date.now()}`,
    };
  }
}
```

### Configuration Management

- Use environment variables for configuration
- Implement configuration manager
- Support multiple environments

```typescript
export class ConfigManager {
  private static config: Config;

  static getConfig(): Config {
    if (!this.config) {
      this.config = {
        baseUrl: process.env.BASE_URL || "http://localhost:3000",
        timeout: parseInt(process.env.TIMEOUT || "30000"),
        environment: process.env.ENV || "development",
      };
    }
    return this.config;
  }
}
```

### Performance Optimization

- Implement parallel test execution
- Use test sharding for large test suites
- Implement proper cleanup mechanisms

```typescript
// playwright.config.ts
export default defineConfig({
  workers: process.env.CI ? 4 : undefined,
  timeout: 30000,
  retries: process.env.CI ? 2 : 0,
  use: {
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
});
```

### Code Duplication Prevention

- Create reusable helper functions
- Implement command pattern for common actions
- Use composition over inheritance

```typescript
export class BaseComponent {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected async waitAndClick(selector: string): Promise<void> {
    await this.page.waitForSelector(selector);
    await this.page.click(selector);
  }

  protected async waitAndFill(selector: string, value: string): Promise<void> {
    await this.page.waitForSelector(selector);
    await this.page.fill(selector, value);
  }
}
```

## Documentation

- Document public methods and classes
- Use JSDoc comments for documentation
- Include examples in documentation

```typescript
/**
 * Authenticates a user with the application
 * @param {string} email - The user's email address
 * @param {string} password - The user's password
 * @returns {Promise<void>}
 * @throws {AuthenticationError} If authentication fails
 * @example
 * await loginHelper.authenticate('user@example.com', 'password123');
 */
async authenticate(email: string, password: string): Promise<void> {
    // Implementation
}
```

## Naming Conventions

### Variables

- Use camelCase for variable names
- Arrays should have plural names indicating their contents

```typescript
const users: User[] = [];
const activeProducts: Product[] = [];
```

- Boolean variables should:
  - Start with: is, has, should, can, will, does
  - Represent a true/false question

```typescript
const isLoggedIn = true;
const hasPermission = false;
const shouldRedirect = true;
const canEdit = false;
const willExpire = true;
const doesExist = false;
```

- Interface names should:
  - Start with capital I
  - Use PascalCase

```typescript
interface IUserProfile {
  firstName: string;
  lastName: string;
}

interface ITestConfig {
  baseUrl: string;
  timeout: number;
}
```

- Type names should:
  - Use PascalCase
  - Be nouns or noun phrases

```typescript
type UserRole = "admin" | "user" | "guest";
type ValidationResult = {
  isValid: boolean;
  errors: string[];
};
```

### Methods

- Use camelCase for method names
- Action methods should:
  - Start with a verb
  - Clearly describe the action being performed

```typescript
async navigateToHome(): Promise<void>
async submitForm(): Promise<void>
async validateInput(): Promise<boolean>
```

- Test methods should:
  - Use descriptive names that explain the scenario
  - Follow the pattern: should_expectedBehavior_when_condition

```typescript
async should_DisplayError_When_PasswordIsInvalid(): Promise<void>
async should_RedirectToDashboard_When_LoginSuccessful(): Promise<void>
```

- Assertion methods should:
  - Start with assert or expect
  - Clearly describe the expected outcome

```typescript
async assertPageTitle(expectedTitle: string): Promise<void>
async expectElementToBeVisible(selector: string): Promise<void>
```

- Helper methods should:
  - Be descriptive of their utility
  - Use common prefixes like get, set, compute, calculate, validate

```typescript
async getFormattedDate(date: Date): Promise<string>
async setDefaultConfig(): Promise<void>
async computeTotalPrice(items: CartItem[]): Promise<number>
```

### Classes

- Use PascalCase for class names
- Follow specific suffixes based on class responsibility:

1. Page Objects:

```typescript
class LoginPage {}
class UserProfilePage {}
class DashboardPage {}
```

2. Components:

```typescript
class DatePickerComponent {}
class NavigationMenuComponent {}
class SearchBarComponent {}
```

3. Helpers:

```typescript
class AuthenticationHelper {}
class DateFormatHelper {}
class ValidationHelper {}
```

4. Services:

```typescript
class ApiService {}
class DatabaseService {}
class LoggingService {}
```

5. Test Classes:

```typescript
class UserAuthenticationTests {}
class ShoppingCartTests {}
class CheckoutFlowTests {}
```

6. Data Models:

```typescript
class UserModel {}
class ProductModel {}
class OrderModel {}
```

### Constants

- Use UPPER_SNAKE_CASE for constant names
- Group related constants in enum or const objects

```typescript
enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
  GUEST = "GUEST",
}

const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
} as const;

const TEST_TIMEOUT = {
  SHORT: 5000,
  MEDIUM: 15000,
  LONG: 30000,
} as const;
```

### Selectors

- Use descriptive names that indicate the element's purpose
- Follow a consistent pattern: element-type-purpose

```typescript
private readonly emailInput = '[data-test="input-email"]';
private readonly submitButton = '[data-test="button-submit"]';
private readonly errorMessage = '[data-test="text-error"]';
```

### File Names

- Use kebab-case for all file names
- Follow specific suffixes based on file content:

1. Test Files:

```
user-authentication.spec.ts
shopping-cart.spec.ts
checkout-flow.spec.ts
```

2. Page Objects:

```
login.page.ts
user-profile.page.ts
dashboard.page.ts
```

3. Components:

```
date-picker.component.ts
navigation-menu.component.ts
search-bar.component.ts
```

4. Helpers:

```
authentication.helper.ts
date-format.helper.ts
validation.helper.ts
```

5. Types and Interfaces:

```
user.types.ts
api-response.types.ts
test-config.types.ts
```

6. Configuration Files:

```
playwright.config.ts
test-environment.config.ts
api-endpoints.config.ts
```

### Naming Anti-patterns to Avoid

- Generic names (e.g., data, info, thing)
- Single-letter variables (except for loop counters)
- Abbreviations (unless widely accepted like URL, ID)
- Misleading names that don't match functionality
- Inconsistent naming across similar elements

Examples of bad vs good naming:

```typescript
// Bad
const d = new Date();
const arr = ["item1", "item2"];
async function proc() {}
const flag = true;

// Good
const currentDate = new Date();
const menuItems = ["item1", "item2"];
async function processUserData() {}
const isUserActive = true;
```

### When adding a new case, please remember to add test case ID for it

- Please read manual cases and add test case ID for automation cases

### Plead DO NOT use dynamic selectors

- If you are new to automation, please read more about xPath and CSS selectors, some useful links as below:
  `https://www.browserstack.com/guide/xpath-locators-cheat-sheet`
  `https://www.w3schools.com/xml/xpath_intro.asp`
  `https://bugbug.io/blog/testing-frameworks/the-ultimate-xpath-cheat-sheet/`
  `https://www.w3schools.com/cssref/css_selectors.php`
  `https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors`

- Try to avoid dynamic selectors as much as possible, it will make your automation code more robust and maintainable. Dynamic selectors are hard to maintain and debug, example as below:
  `this.playListTitle = page.locator(".playlist_title__UVZ2K ");`

- There are some Chrome extensions that can help you to find the right selector, example as below:
  `https://chromewebstore.google.com/detail/selectorshub-xpath-helper/ndgimibanhlabgdgjcpbbndiehljcpfh?hl=en`
