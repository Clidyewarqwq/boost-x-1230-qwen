import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

/**
 * Main script for make.fun boost-x entry
 * Copies POSTS.json from source location to /output/POSTS.json
 * 
 * This script:
 * 1. Creates the /output directory if it doesn't exist
 * 2. Attempts to locate POSTS.json relative to this script's location
 * 3. Falls back to current working directory if not found in script location
 * 4. Reads the POSTS.json file and writes it to /output/POSTS.json
 * 5. Includes robust error handling for all operations
 */

// Create /output directory if it doesn't exist
const outputPath = '/output';
try {
  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(outputPath, { recursive: true });
    console.log(`Created output directory: ${outputPath}`);
  }
} catch (error) {
  console.error(`Failed to create output directory ${outputPath}:`, error);
  process.exit(1);
}

// Get the directory of the current module
const __filename = fileURLToPath(import.meta.url);
const mainTsDir = path.dirname(__filename);
const postsJsonPath = path.join(mainTsDir, 'POSTS.json');

// Attempt to locate POSTS.json file
let sourcePath: string;
if (fs.existsSync(postsJsonPath)) {
  sourcePath = postsJsonPath;
  console.log(`Found POSTS.json at: ${postsJsonPath}`);
} else {
  // Fall back to current working directory
  sourcePath = 'POSTS.json';
  console.log(`POSTS.json not found at ${postsJsonPath}, trying current working directory: ${sourcePath}`);
  
  // Verify POSTS.json exists in current working directory
  if (!fs.existsSync(sourcePath)) {
    console.error(`ERROR: POSTS.json not found in current working directory either.`);
    console.error(`Please ensure POSTS.json exists in the same directory as this script or in the current working directory.`);
    process.exit(1);
  }
}

// Read POSTS.json and write to /output/POSTS.json
try {
  const content = fs.readFileSync(sourcePath, 'utf8');
  
  // Validate that content is not empty
  if (content.trim() === '') {
    console.error(`ERROR: POSTS.json is empty or contains only whitespace.`);
    process.exit(1);
  }
  
  fs.writeFileSync('/output/POSTS.json', content);
  console.log(`Successfully copied ${sourcePath} to /output/POSTS.json`);
} catch (error) {
  console.error(`Error copying POSTS.json from ${sourcePath}:`, error);
  process.exit(1);
}