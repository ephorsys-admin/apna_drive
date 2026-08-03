const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git') {
        replaceInDir(fullPath);
      }
    } else if (stat.isFile() && /\.(js|jsx|css|json)$/.test(file)) {
      let content = fs.readFileSync(fullPath, 'utf8');
      const regex = /#eccb2b|#eccb2b/g;
      if (regex.test(content)) {
        console.log('Replacing in:', fullPath);
        content = content.replace(regex, '#eccb2b');
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

replaceInDir(path.join(__dirname, 'src'));
console.log('Color replacement completed!');
