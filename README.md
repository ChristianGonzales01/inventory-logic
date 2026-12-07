# Inventory Logic - Automated Testing Assignment

## 1. Project Description

This project focuses on automating inventory validation and shopping cart state management using WebdriverIO.

**Application under test:** https://www.saucedemo.com/

The project covers two main use cases:

- **UC-1:** Inventory Sorting Validation.
- **UC-2:** Shopping Cart State Management.

## 2. Task Requirements

### UC-1: Sorting Validation

1. Navigate to SauceDemo.
2. Log in using the `standard_user` account.
3. Select Price (low to high) from the inventory sorting dropdown.
4. Extract the prices of all products displayed on the inventory page.
5. Store the prices in an array.
6. Convert the prices into numeric values.
7. Verify that the array is sorted in ascending order.

The validation compares each element with the next one:

`prices[i] <= prices[i + 1]`

### UC-2: Cart State Logic

1. Log in using `standard_user`.
2. Add two different products to the shopping cart.
3. Verify that the shopping cart badge displays 2.
4. Navigate to the shopping cart.
5. Verify that the selected products are displayed correctly.
6. Remove one product using its Remove button.
7. Verify that the shopping cart badge updates to 1.
8. Verify that only the expected product remains.

The tests use different product combinations through data parametrization.

## 3. Technical Requirements

| Requirement | Description |
|---|---|
| Automation Tool | WebdriverIO |
| Programming Language | JavaScript |
| Test Framework | Mocha |
| Assertion Library | Expect |
| Browsers | Firefox and Microsoft Edge |
| Execution | Parallel execution |
| Design Pattern | Page Object Model (POM) |
| Locators | XPath and CSS selectors |
| Parametrization | Data Provider |
| Documentation | README.md |

## 4. Project Architecture

The project follows the Page Object Model pattern to separate page interactions, test data, and test logic.

```text
inventory-logic/
│
├── test/
│   ├── data/
│   │   └── products.data.js
│   │
│   ├── pageobjects/
│   │   ├── login.page.js
│   │   ├── inventory.page.js
│   │   └── cart.page.js
│   │
│   └── specs/
│       └── inventory.e2e.js
│
├── package.json
├── package-lock.json
├── wdio.conf.js
└── README.md
```

### Page Objects

- **login.page.js:** Handles user authentication.
- **inventory.page.js:** Handles inventory interactions, product sorting, price extraction, and adding or removing products.
- **cart.page.js:** Handles shopping cart validation and product removal.

### Test Data

`products.data.js` centralizes the product names and test combinations used by the automated tests.

## 5. Test Coverage

### Inventory Sorting

- Successful login.
- Selection of ascending price sorting.
- Extraction of product prices.
- Conversion of prices into numeric values.
- Verification of ascending order.

### Shopping Cart

- Adding two different products.
- Cart badge verification: 2.
- Verification of product names.
- Removing one product.
- Cart badge verification: 1.
- Verification of remaining products.
- Cart cleanup between test cases.

### Cross-Browser Testing

All test scenarios execute in:

- Firefox.
- Microsoft Edge.

Both browsers run in parallel using WebdriverIO.

## 6. Installation

Clone the repository and install the project dependencies:

```bash
npm install
```

Make sure the required browser drivers and browser installations are available.

## 7. Execution

Run the automated test suite using:

```bash
npx wdio run wdio.conf.js
```

The test suite executes the scenarios in Firefox and Microsoft Edge.

## 8. Test Results

**Latest execution: December 7, 2026**

| Browser | Passed | Failed |
|---|---:|---:|
| Microsoft Edge | 3 | 0 |
| Firefox | 3 | 0 |
| **Total** | **6** | **0** |

All automated test cases passed successfully in both browsers.

## 9. Test Application

https://www.saucedemo.com/

**Test credentials:**

- Username: `standard_user`
- Password: `secret_sauce`