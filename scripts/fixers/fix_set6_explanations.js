const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

if (quizSets['on_tap_6']) {
  quizSets['on_tap_6'].questions.forEach(q => {
    if (q.wrongExplanations && q.wrongExplanations.length === 3) {
      // Insert empty string at the correct answer index
      q.wrongExplanations.splice(q.correct, 0, "");
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Fixed wrongExplanations for Set 06.');
