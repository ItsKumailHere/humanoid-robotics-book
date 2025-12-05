#!/usr/bin/env node

/**
 * Content validation script for textbook chapters
 * Checks that each chapter contains required sections
 */

const fs = require('fs');
const path = require('path');

// Define required sections that must be present in each chapter
const REQUIRED_SECTIONS = [
  'Learning Objectives',
  'Summary',
  'References' // or 'Citations'
];

// Patterns to identify section headers in MDX files
const SECTION_PATTERNS = [
  /^###\s+Learning Objectives/i,
  /^###\s+Summary/i,
  /^###\s+References/i,
  /^###\s+Citations/i,
  /^##\s+Learning Objectives/i,
  /^##\s+Summary/i,
  /^##\s+References/i,
  /^##\s+Citations/i,
];

function validateChapter(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  const foundSections = [];
  
  for (const line of lines) {
    for (const pattern of SECTION_PATTERNS) {
      if (pattern.test(line)) {
        // Extract the section name to match against required sections
        const match = line.match(/^(#+\s+)(.*?)(\s*{.*})?$/);
        if (match) {
          const sectionName = match[2].trim();
          foundSections.push(sectionName);
        }
      }
    }
  }
  
  // Check if all required sections are present
  const missingSections = REQUIRED_SECTIONS.filter(
    required => !foundSections.some(found => 
      found.toLowerCase().includes(required.toLowerCase())
    )
  );
  
  return {
    filePath,
    foundSections,
    missingSections,
    isValid: missingSections.length === 0
  };
}

// Validate all MDX files in the chapters directory
function validateAllChapters() {
  const chaptersDir = path.join(__dirname, '..', 'docs', 'chapters');
  const files = fs.readdirSync(chaptersDir);
  const mdxFiles = files.filter(file => file.endsWith('.mdx'));
  
  let allValid = true;
  const results = [];
  
  for (const file of mdxFiles) {
    const filePath = path.join(chaptersDir, file);
    const result = validateChapter(filePath);
    results.push(result);
    
    if (!result.isValid) {
      allValid = false;
      console.log(`❌ Validation failed for ${file}:`);
      console.log(`   Missing sections: ${result.missingSections.join(', ')}`);
      console.log('');
    } else {
      console.log(`✅ Validation passed for ${file}`);
    }
  }
  
  if (!allValid) {
    console.log('\nSome chapters are missing required sections!');
    process.exit(1); // Exit with error code
  } else {
    console.log('\n✅ All chapters passed validation!');
  }
  
  return results;
}

// Run validation
validateAllChapters();