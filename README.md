# ITPM Assignment 1 – Option 2

## Description
Automated testing of Thanglish to Tamil transliteration using Playwright.

This project tests the transliteration functionality of the Tamil Changathi website (https://tamil.changathi.com/) which converts Thanglish (Tamil written in English script) to Tamil script.

## Author
**Student Name**: [Your Name]  
**Registration Number**: [Your Registration Number]  
**Assignment**: ITPM Assignment 1 - Option 2

## Test Coverage
- **24 Positive Functional Tests**: Various sentence types, tenses, contexts
- **10 Negative Functional Tests**: Edge cases and robustness testing
- **1 UI Test**: Real-time conversion validation

**Total: 35 Test Cases**

## Technologies Used
- **Testing Framework**: Playwright
- **Language**: JavaScript (Node.js)
- **Browser**: Chromium

## Project Structure
```
Playwrite/
│
├── tests/
│   ├── positive-functional.spec.js  (24 tests)
│   ├── negative-functional.spec.js  (10 tests)
│   └── ui.spec.js                   (1 test)
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── TestCases.csv                     (Excel format test cases)
├── README.md
└── .gitignore
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone this repository or download the project
2. Navigate to the project directory:
   ```bash
   cd Playwrite
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Run Tests

### Quick Commands

```powershell
# Run all 35 tests
npm test

# Run with browser visible
npm run test:headed

# Run specific test suites
npm run test:positive    # 24 positive tests
npm run test:negative    # 10 negative tests  
npm run test:ui          # 1 UI test

# View HTML report after tests
npm run test:report
```

### Traditional Playwright Commands

```bash
# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/positive-functional.spec.js
npx playwright test tests/negative-functional.spec.js
npx playwright test tests/ui.spec.js

# Run tests in headed mode (see browser)
npx playwright test --headed

# View test report
npx playwright show-report
```

## Test Results

**When you run the tests, you'll see:**

### Console Output
The test results appear directly in your terminal showing:
- ✓ Test name and status (PASS/FAIL)
- Input text that was tested
- Output (Tamil conversion result)
- Console messages for each test

**Example output:**
```
✓ Website loaded successfully (attempt 1)
Input: "naan veetukku pogiren" → Output: "நான் வீட்டுக்கு போகிறேன்"
✓ 1 passed (10.2s)
```

### HTML Report
After tests complete, run `npm run test:report` to see:
- Full test results with pass/fail status
- Screenshots of failures
- Videos of test execution
- Detailed error messages
- Input/Output for each test

### Test Output Summary

| Category | Tests | Expected Pass | Description |
|----------|-------|---------------|-------------|
| Positive Functional | 24 | ~20-24 | Tamil conversion tests |
| Negative Functional | 10 | 3-5 | Edge case robustness |
| UI Tests | 1 | 1 | Real-time conversion |
| **Total** | **35** | **24-30** | **Complete test suite** |

**Note**: Some tests may fail due to network issues or website response time. This is normal for live website testing.

## Test Case Details

### Positive Functional Tests (24)
These tests verify successful transliteration across various scenarios:
- Simple, compound, and complex sentences
- Different tenses (past, present, future)
- Polite and informal language
- Questions, commands, and exclamations
- Mixed English words (office, technology contexts)
- Numbers, dates, and time expressions
- Family, food, weather, education vocabulary

### Negative Functional Tests (10)
These tests verify system robustness with edge cases:
- Joined words without spaces
- Very long paragraphs
- Excessive slang
- Special characters only
- Random gibberish
- Numbers only
- Mixed script confusion
- Empty input
- Repeated characters
- Unsupported language mix

### UI Test (1)
- Real-time conversion verification

## Test Results
All test results are documented in `TestCases.csv` following the Appendix 2 format with columns:
- TC ID
- Test Case Description
- Input Type
- Grammar Type
- Input Length
- Input Data
- Expected Output
- Quality Metric
- Status
- Actual Output
- Comments

## Key Features
- Automated test execution
- Tamil Unicode validation (U+0B80 to U+0BFF)
- Real-time typing simulation
- Comprehensive test coverage
- Detailed test documentation

## Notes
- Tests use `type()` method with delay to simulate real user typing
- Tamil script validation uses Unicode range checking
- Negative tests verify expected failure scenarios
- All tests are independent and can run in any order

## Submission Files
1. Complete Playwright project folder
2. TestCases.csv (Excel compatible)
3. README.md (this file)
4. GitHub repository link

## License
This project is created for academic purposes as part of ITPM Assignment 1.

---
**Date**: January 27, 2026
