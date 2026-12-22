#!/usr/bin/env node

// Check for TODO_ placeholders in built site
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '../dist');

function findTodoFiles(dir) {
  const files = [];
  
  function scan(directory) {
    const entries = fs.readdirSync(directory, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(directory, entry.name);
      
      if (entry.isDirectory()) {
        scan(fullPath);
      } else if (entry.name.endsWith('.html')) {
        const content = fs.readFileSync(fullPath, 'utf-8');
        if (content.includes('TODO_')) {
          files.push(path.relative(distDir, fullPath));
        }
      }
    }
  }
  
  scan(dir);
  return files;
}

const todoFiles = findTodoFiles(distDir);

if (todoFiles.length > 0) {
  console.error('❌ Build check failed: Found TODO_ placeholders in:');
  todoFiles.forEach(file => console.error(`  - ${file}`));
  console.error('\nAll translations must be complete before deploying.');
  process.exit(1);
} else {
  console.log('✓ Build check passed: No TODO_ placeholders found');
  process.exit(0);
}