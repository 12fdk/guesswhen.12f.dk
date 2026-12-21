#!/usr/bin/env node

// Script to generate proper placeholder translations for remaining languages
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const translationsDir = path.join(__dirname, '../src/i18n/translations');

// Languages that need translations
const languagesToGenerate = [
  'bn', 'ru', 'ja', 'pa', 'jv', 'wu', 'nv', 'mr', 'te', 'tr',
  'ta', 'vi', 'tl', 'ko', 'ur', 'th', 'gu', 'pl', 'uk', 'nl',
  'ha', 'ro', 'sv', 'hu', 'cs', 'el', 'he', 'da', 'fi', 'no'
];

const englishTemplate = fs.readFileSync(
  path.join(translationsDir, 'en.ts'),
  'utf-8'
);

languagesToGenerate.forEach(lang => {
  const filePath = path.join(translationsDir, `${lang}.ts`);
  
  if (!fs.existsSync(filePath)) {
    // Create a placeholder translation by replacing string values with their language code
    const placeholder = englishTemplate.replace(/:\s*'([^']+)'/g, `: 'TODO_${lang}: $1'`);
    
    fs.writeFileSync(filePath, `// TODO: Translate to ${lang}\n${placeholder}`);
    console.log(`Created placeholder for ${lang}`);
  }
});

console.log('Placeholder translations generated!');