const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/dark:[^\s"'}]+/g, '');

// cleanup double spaces
content = content.replace(/  +/g, ' ');

fs.writeFileSync('src/App.tsx', content);
