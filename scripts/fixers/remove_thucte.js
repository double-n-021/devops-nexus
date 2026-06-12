const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

let fixCount = 0;

for (const setKey in quizSets) {
  quizSets[setKey].questions.forEach((q) => {
    if (q.wrongExplanations) {
      q.wrongExplanations.forEach((we, idx) => {
        if (!we) return;
        
        // Remove "Thực tế, " or "Thực tế,"
        if (we.startsWith("Thực tế, ")) {
            let newStr = we.replace("Thực tế, ", "");
            // Capitalize first letter
            newStr = newStr.charAt(0).toUpperCase() + newStr.slice(1);
            q.wrongExplanations[idx] = newStr;
            fixCount++;
        } else if (we.startsWith("Thực tế,")) {
            let newStr = we.replace("Thực tế,", "").trim();
            newStr = newStr.charAt(0).toUpperCase() + newStr.slice(1);
            q.wrongExplanations[idx] = newStr;
            fixCount++;
        }
      });
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log(`Removed "Thực tế" from ${fixCount} explanations!`);
