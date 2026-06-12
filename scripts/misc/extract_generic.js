const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

let genericOptions = new Set();

for (const setKey in quizSets) {
  quizSets[setKey].questions.forEach((q) => {
    if (q.wrongExplanations) {
      q.wrongExplanations.forEach((we, idx) => {
        if (we && (we.includes('không mang đặc điểm hoặc chức năng phù hợp') || we.includes('không phải là mục tiêu chính xác'))) {
          genericOptions.add(q.options[idx]);
        }
      });
    }
  });
}

const arr = Array.from(genericOptions);
fs.writeFileSync('generic_options_left.json', JSON.stringify(arr, null, 2), 'utf-8');
console.log(`Found ${arr.length} remaining generic options.`);
