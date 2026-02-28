import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const langDir = path.join(__dirname, '../org/lang');
const outputDir = path.join(__dirname, '../src/i18n');

function needsQuotes(key) {
    // 如果键名包含非ASCII字符（如中文），或者包含特殊字符，需要加引号
    return /[^a-zA-Z0-9_$]/.test(key) || /^\d/.test(key);
}

function formatKey(key) {
    if (needsQuotes(key)) {
        return `"${key.replace(/"/g, '\\"')}"`;
    }
    return key;
}

function convertLangFile(inputFile, outputFile, langName) {
    const content = fs.readFileSync(inputFile, 'utf-8');
    
    const match = content.match(new RegExp(`window\\.${langName}\\s*=\\s*([\\s\\S]*)`));
    if (!match) {
        console.error(`Cannot parse ${inputFile}`);
        return;
    }
    
    let jsonStr = match[1].trim();
    if (jsonStr.endsWith(';')) {
        jsonStr = jsonStr.slice(0, -1);
    }
    
    let langObj;
    try {
        langObj = eval(`(${jsonStr})`);
    } catch (e) {
        console.error(`Failed to parse JSON from ${inputFile}:`, e.message);
        return;
    }
    
    function convertToExport(obj, indent = '  ') {
        let result = '';
        
        for (const key in obj) {
            const value = obj[key];
            const formattedKey = formatKey(key);
            
            if (typeof value === 'object' && value !== null) {
                result += `${indent}${formattedKey}: {\n`;
                result += convertToExport(value, indent + '  ');
                result += `${indent}},\n`;
            } else {
                const escapedValue = String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
                result += `${indent}${formattedKey}: "${escapedValue}",\n`;
            }
        }
        
        return result;
    }
    
    const output = `export default {\n${convertToExport(langObj)}};\n`;
    
    fs.writeFileSync(outputFile, output, 'utf-8');
    console.log(`Converted ${inputFile} -> ${outputFile}`);
    console.log(`Total keys: ${Object.keys(langObj).length}`);
}

convertLangFile(
    path.join(langDir, 'zh.js'),
    path.join(outputDir, 'zh.js'),
    'zh'
);

convertLangFile(
    path.join(langDir, 'en.js'),
    path.join(outputDir, 'en.js'),
    'en'
);

console.log('Language files converted successfully!');
