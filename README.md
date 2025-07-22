# web-autoexercise-selenium-js
Automated test using Selenium WebDriver (JavaScript) for user registration and login on automationexercise.com. Covers form filling, assertions, and wait handling. Part of QA automation project using Node.js and Selenium.

## Project Structure
web-autoexercise-selenium-js/
│
├── element/
│   └── selectors.js              # Element locators/selectors
│
├── test/
│   └── register_login_test.js    # Main test file for registration & login
│
├── .gitignore                    # Auto-generated during setup (Node)
├── package.json                  # NPM metadata (dependencies, scripts, etc.)
├── package-lock.json             # Auto-generated, records exact dependency versions
├── README.md                     # Description, installation instructions, and usage guide


## Getting Started
1. npm init -y
2. npm install selenium-webdriver
3. npm install @faker-js/faker

## When the you clone my project
1. npm install

## How to running
1. cd web-autoexercise-selenium-js
2. node test/register-login-test.js