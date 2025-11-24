const fs = require('fs');
const path = require('path');

// Function to convert px to rem (1rem = 16px)
function pxToRem(px) {
  const value = parseFloat(px);
  if (value === 0) return '0';
  const rem = value / 16;
  // Keep reasonable precision
  return rem % 1 === 0 ? `${rem}rem` : `${rem.toFixed(4).replace(/\.?0+$/, '')}rem`;
}

// Function to process file content
function convertPxToRem(content) {
  // Convert px values in various contexts
  return content
    // Convert arbitrary values in Tailwind classes like w-[200px], h-[100px], etc.
    .replace(/\[([-]?\d+(?:\.\d+)?)px\]/g, (match, px) => `[${pxToRem(px)}]`)
    // Convert px in style objects and inline styles like '100px', width: '50px'
    .replace(/['"](\d+(?:\.\d+)?)px['"]/g, (match, px) => `'${pxToRem(px)}'`)
    // Convert px in CSS-like strings like blur(36px)
    .replace(/blur\((\d+(?:\.\d+)?)px\)/g, (match, px) => `blur(${pxToRem(px)})`)
    // Convert shadow values
    .replace(/(\d+)px\s+(\d+)px\s+(\d+)px/g, (match, p1, p2, p3) => 
      `${pxToRem(p1)} ${pxToRem(p2)} ${pxToRem(p3)}`)
    // Convert tracking/letter-spacing values like tracking-[-0.36px]
    .replace(/tracking-\[([-]?\d+(?:\.\d+)?)px\]/g, (match, px) => `tracking-[${pxToRem(px)}]`)
    // Convert leading/line-height values like leading-[14.4px]
    .replace(/leading-\[(\d+(?:\.\d+)?)px\]/g, (match, px) => `leading-[${pxToRem(px)}]`)
    // Convert height values in comments like // 600 / 4 = height for each step
    .replace(/height: '(\d+)px'/g, (match, px) => `height: '${pxToRem(px)}'`)
    // Convert top, left, bottom, right values
    .replace(/\b(top|left|bottom|right|width|height|padding|margin): '([-]?\d+(?:\.\d+)?)px'/g, 
      (match, prop, px) => `${prop}: '${pxToRem(px)}'`)
    // Convert boxShadow values
    .replace(/boxShadow: '(.*?)'/g, (match, shadow) => {
      const converted = shadow.replace(/(\d+)px/g, (m, px) => pxToRem(px));
      return `boxShadow: '${converted}'`;
    })
    // Convert filter blur
    .replace(/filter: 'blur\((\d+)px\)'/g, (match, px) => `filter: 'blur(${pxToRem(px)})'`)
    // Convert dimensional values like w-[300px]
    .replace(/\b(w|h|min-w|min-h|max-w|max-h)-\[(\d+(?:\.\d+)?)px\]/g, 
      (match, prop, px) => `${prop}-[${pxToRem(px)}]`)
    // Convert position values like top-[100px]
    .replace(/\b(top|left|bottom|right|inset-x|inset-y)-\[([-]?\d+(?:\.\d+)?)px\]/g, 
      (match, prop, px) => `${prop}-[${pxToRem(px)}]`)
    // Convert gap values like gap-[60px]
    .replace(/gap-\[(\d+(?:\.\d+)?)px\]/g, (match, px) => `gap-[${pxToRem(px)}]`)
    // Convert p/m values like p-[46px_41px]
    .replace(/p-\[(\d+)px_(\d+)px\]/g, (match, p1, p2) => `p-[${pxToRem(p1)}_${pxToRem(p2)}]`)
    // Convert rounded values like rounded-[24px]
    .replace(/rounded-\[(\d+(?:\.\d+)?)px\]/g, (match, px) => `rounded-[${pxToRem(px)}]`)
    // Convert pt/pb/pl/pr values
    .replace(/\b(pt|pb|pl|pr|px|py)-\[(\d+(?:\.\d+)?)px\]/g, 
      (match, prop, px) => `${prop}-[${pxToRem(px)}]`)
    // Convert border-width values
    .replace(/border-\[(\d+(?:\.\d+)?)px\]/g, (match, px) => `border-[${pxToRem(px)}]`)
    // Convert text size values like text-[48px]
    .replace(/text-\[(\d+(?:\.\d+)?)px\]/g, (match, px) => `text-[${pxToRem(px)}]`);
}

// Function to process a file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const converted = convertPxToRem(content);
    
    if (content !== converted) {
      fs.writeFileSync(filePath, converted, 'utf8');
      console.log(`✓ Converted: ${filePath}`);
      return true;
    } else {
      console.log(`  No changes: ${filePath}`);
      return false;
    }
  } catch (error) {
    console.error(`✗ Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to recursively find and process files
function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  let convertedCount = 0;
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      convertedCount += processDirectory(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      if (processFile(filePath)) {
        convertedCount++;
      }
    }
  }
  
  return convertedCount;
}

// Main execution
const componentsDir = path.join(__dirname, 'src', 'components');
console.log('Starting px to rem conversion...\n');
const totalConverted = processDirectory(componentsDir);
console.log(`\n✅ Conversion complete! ${totalConverted} files updated.`);
