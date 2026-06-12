const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.js');
const dataContent = fs.readFileSync(dataPath, 'utf-8');
const modifiedContent = dataContent.replace('const quizSets', 'var quizSets');
eval(modifiedContent);

const docsDir = path.join(__dirname, '..');
const docsCache = {};

function getDocContent(filename) {
  if (!filename) return '';
  if (docsCache[filename]) return docsCache[filename];
  const fp = path.join(docsDir, filename);
  if (fs.existsSync(fp)) {
    docsCache[filename] = fs.readFileSync(fp, 'utf-8');
    return docsCache[filename];
  }
  return '';
}

function extractSentence(text, query) {
  if (!text || !query || query.length < 3) return null;
  // split text into sentences
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9*`_])/);
  
  // Clean query for matching
  const qClean = query.toLowerCase().replace(/[`*_]/g, '').trim();
  
  // Score sentences
  let bestSentence = null;
  let bestScore = 0;
  
  for (let s of sentences) {
    let sClean = s.toLowerCase().replace(/[`*_]/g, '');
    let score = 0;
    
    if (sClean.includes(qClean)) {
      score += 10;
    } else {
      // word matching
      const words = qClean.split(/\s+/).filter(w => w.length > 3);
      if (words.length > 0) {
        let matchCount = words.filter(w => sClean.includes(w)).length;
        if (matchCount / words.length > 0.6) {
          score += matchCount;
        }
      }
    }
    
    if (score > bestScore) {
      bestScore = score;
      bestSentence = s.trim().replace(/^[-*|>]\s*/, '').replace(/\[!.*?\]/g, '').trim();
    }
  }
  
  return bestSentence;
}

let c = 0;
for (const [k, v] of Object.entries(quizSets)) {
  v.questions.forEach(q => {
    const docText = getDocContent(q.referenceFile);
    q.wrongExplanations.forEach((expl, i) => {
      if (i !== q.correct && (!expl || expl.trim().length < 15 || expl.includes('Sai') || expl.includes('Đúng') || expl.includes('Không hợp lệ'))) {
        const wrongOpt = q.options[i];
        let sentence = extractSentence(docText, wrongOpt);
        
        if (sentence && sentence.length < 200) {
          console.log(`[Q] ${q.question}`);
          console.log(`[Opt] ${wrongOpt}`);
          console.log(`[Extracted] ${sentence}\n`);
          c++;
        }
      }
    });
  });
}
console.log('Found:', c);
