const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Running all tests and generating results...\n');

// Run tests with JSON reporter
exec('npx playwright test --reporter=json', (error, stdout, stderr) => {
  let results;
  
  try {
    // Parse the JSON output from stderr (Playwright outputs to stderr)
    const jsonMatch = stderr.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      results = JSON.parse(jsonMatch[0]);
    } else {
      console.error('Could not find JSON output');
      return;
    }
  } catch (err) {
    console.error('Error parsing test results:', err);
    return;
  }

  // Generate results section
  let resultsMarkdown = '\n## 🧪 Test Results\n\n';
  resultsMarkdown += `**Last Updated**: ${new Date().toLocaleString()}\n\n`;
  
  const stats = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0
  };

  // Count stats
  if (results.suites) {
    results.suites.forEach(suite => {
      if (suite.specs) {
        suite.specs.forEach(spec => {
          stats.total++;
          if (spec.ok) {
            stats.passed++;
          } else {
            stats.failed++;
          }
        });
      }
    });
  }

  resultsMarkdown += `### Summary\n`;
  resultsMarkdown += `- ✅ **Passed**: ${stats.passed}/${stats.total}\n`;
  resultsMarkdown += `- ❌ **Failed**: ${stats.failed}/${stats.total}\n`;
  resultsMarkdown += `- 📊 **Pass Rate**: ${((stats.passed/stats.total)*100).toFixed(1)}%\n\n`;

  resultsMarkdown += `### Test Case Details\n\n`;
  resultsMarkdown += `| Test ID | Description | Status | Input | Output | Expected |\n`;
  resultsMarkdown += `|---------|-------------|--------|-------|--------|----------|\n`;

  // Add test details
  if (results.suites) {
    results.suites.forEach(suite => {
      if (suite.specs) {
        suite.specs.forEach(spec => {
          const testName = spec.title;
          const status = spec.ok ? '✅ PASS' : '❌ FAIL';
          const testId = testName.match(/^(\w+_\w+_\d+)/)?.[1] || 'N/A';
          const description = testName.replace(/^(\w+_\w+_\d+)\s*-\s*/, '');
          
          // Extract info from test output if available
          let input = 'See test file';
          let output = 'See test results';
          let expected = 'See test file';
          
          if (spec.tests && spec.tests[0] && spec.tests[0].results) {
            const result = spec.tests[0].results[0];
            if (result.stdout) {
              const inputMatch = result.stdout.match(/Input: "([^"]+)"/);
              const outputMatch = result.stdout.match(/Output: "([^"]+)"/);
              if (inputMatch) input = inputMatch[1];
              if (outputMatch) output = outputMatch[1].substring(0, 50) + '...';
            }
          }
          
          if (testId.startsWith('Pos_Fun')) {
            expected = 'Tamil Unicode output';
          } else if (testId.startsWith('Neg_Fun')) {
            expected = 'Edge case behavior';
          } else if (testId.startsWith('Pos_UI')) {
            expected = 'Real-time conversion';
          }
          
          resultsMarkdown += `| ${testId} | ${description} | ${status} | ${input} | ${output} | ${expected} |\n`;
        });
      }
    });
  }

  resultsMarkdown += `\n---\n`;

  // Read existing README
  const readmePath = path.join(__dirname, 'README.md');
  let readmeContent = fs.readFileSync(readmePath, 'utf-8');

  // Remove old test results section if exists
  const resultsStartMarker = '## 🧪 Test Results';
  const nextSectionMarker = '\n## ';
  
  const startIdx = readmeContent.indexOf(resultsStartMarker);
  if (startIdx !== -1) {
    const afterStart = readmeContent.substring(startIdx);
    const endIdx = afterStart.indexOf(nextSectionMarker, resultsStartMarker.length);
    if (endIdx !== -1) {
      // Remove old results section
      readmeContent = readmeContent.substring(0, startIdx) + readmeContent.substring(startIdx + endIdx);
    } else {
      // Results section is at the end
      readmeContent = readmeContent.substring(0, startIdx);
    }
  }

  // Add new results before "License" or "Notes" section or at the end
  const licenseIdx = readmeContent.indexOf('## License');
  const notesIdx = readmeContent.indexOf('## Notes');
  const insertIdx = licenseIdx !== -1 ? licenseIdx : (notesIdx !== -1 ? notesIdx : readmeContent.length);

  const updatedReadme = readmeContent.substring(0, insertIdx) + resultsMarkdown + '\n' + readmeContent.substring(insertIdx);

  // Write updated README
  fs.writeFileSync(readmePath, updatedReadme);

  console.log('\n✅ README.md updated with test results!');
  console.log(`\nTest Summary:`);
  console.log(`  Total: ${stats.total}`);
  console.log(`  Passed: ${stats.passed}`);
  console.log(`  Failed: ${stats.failed}`);
  console.log(`  Pass Rate: ${((stats.passed/stats.total)*100).toFixed(1)}%`);
});
