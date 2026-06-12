const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';
let content = fs.readFileSync(dataPath, 'utf-8');

// Find the old duplicate data that starts after the new clean essaySets closing
const marker = "};\n\n    description:";
const idx = content.indexOf(marker);
if (idx > -1) {
  content = content.substring(0, idx + 3) + '\n'; // Keep };\n
  fs.writeFileSync(dataPath, content, 'utf-8');
  console.log('Cleaned successfully. New length:', content.length);
} else {
  console.log('Marker not found, trying alternative...');
  // Try another approach - find the second "const essaySets" or orphaned description
  const orphan = '    description: "Đề ôn tập chính thức kỳ trước gồm 2 câu tự luận';
  const idx2 = content.indexOf(orphan);
  if (idx2 > -1) {
    content = content.substring(0, idx2).trimEnd() + '\n';
    fs.writeFileSync(dataPath, content, 'utf-8');
    console.log('Cleaned via alternative. New length:', content.length);
  } else {
    console.log('No orphan found');
  }
}
