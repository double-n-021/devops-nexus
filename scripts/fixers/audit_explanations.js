// Script to audit all quiz questions for missing wrong explanations
const fs = require('fs');
const path = require('path');

// Read data.js and make quizSets available
const dataContent = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf-8');
// Replace const with var so eval works in this scope
const modifiedContent = dataContent.replace('const quizSets', 'var quizSets');
eval(modifiedContent);

let totalIssues = 0;

for (const [setKey, setData] of Object.entries(quizSets)) {
  const issues = [];
  
  setData.questions.forEach((q, qIdx) => {
    const wrongExps = q.wrongExplanations || [];
    const correct = q.correct;
    
    for (let i = 0; i < q.options.length; i++) {
      if (i === correct) continue; // Skip correct answer
      
      const exp = wrongExps[i] || '';
      // Check for empty, very short (< 10 chars), or generic explanations
      if (!exp || exp.trim().length < 10) {
        issues.push({
          questionNum: qIdx + 1,
          optionLetter: String.fromCharCode(65 + i),
          optionText: q.options[i].substring(0, 50),
          currentExp: exp || '(TRỐNG)',
          question: q.question.substring(0, 60)
        });
      }
    }
  });
  
  if (issues.length > 0) {
    console.log(`\n=== ${setData.title} (${setKey}) - ${issues.length} vấn đề ===`);
    issues.forEach(issue => {
      console.log(`  Câu ${issue.questionNum}: "${issue.question}..."`);
      console.log(`    ${issue.optionLetter}. ${issue.optionText}... => ${issue.currentExp}`);
    });
    totalIssues += issues.length;
  }
}

console.log(`\n\n========== TỔNG KẾT ==========`);
console.log(`Tổng số đáp án sai thiếu giải thích: ${totalIssues}`);
