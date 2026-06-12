// Smart script to generate contextual, educational wrong answer explanations
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.js');
const dataContent = fs.readFileSync(dataPath, 'utf-8');
const modifiedContent = dataContent.replace('const quizSets', 'var quizSets');
eval(modifiedContent);

let fixCount = 0;

for (const [setKey, setData] of Object.entries(quizSets)) {
  setData.questions.forEach((q, qIdx) => {
    const wrongExps = q.wrongExplanations || [];
    const correct = q.correct;
    const correctOption = q.options[correct];
    const correctExp = q.explanation;
    
    for (let i = 0; i < q.options.length; i++) {
      if (i === correct) {
        if (!wrongExps[i]) wrongExps[i] = '';
        continue;
      }
      
      const exp = wrongExps[i] || '';
      const wrongOpt = q.options[i];
      
      // Fix all explanations that are generic templates or too short
      if (needsFix(exp, wrongOpt)) {
        wrongExps[i] = smartExplanation(q.question, wrongOpt, correctOption, correctExp, exp, q.options, correct);
        fixCount++;
      }
    }
    q.wrongExplanations = wrongExps;
  });
}

function needsFix(exp, wrongOpt) {
  if (!exp || exp.trim().length < 15) return true;
  // Detect generic templates from the previous bad script
  if (exp.includes('không chính xác vì:')) return true;
  if (exp.includes('không chính xác. Đáp án đúng là')) return true;
  if (exp.includes('có chức năng khác hoàn toàn. Đáp án đúng là')) return true;
  if (exp.includes('là đáp án không chính xác. Trong ngữ cảnh')) return true;
  if (exp.includes('hãy xem lại phần giải thích')) return true;
  if (exp.includes('không phải chức năng chính trong ngữ cảnh')) return true;
  if (exp.includes('không phải đáp án chính xác.')) return true;
  if (exp.includes('Khái niệm này thuộc về')) return true;
  if (exp.includes('là dịch vụ/khái niệm khác')) return true;
  if (exp.includes('là thành phần K8s có vai trò khác')) return true;
  if (exp.includes('liên quan đến Docker nhưng có chức năng khác')) return true;
  if (exp.includes('không đúng trong ngữ cảnh câu hỏi này')) return true;
  if (exp.includes('mô tả một khái niệm khác')) return true;
  return false;
}

function smartExplanation(question, wrongOpt, correctOpt, correctExp, oldHint, allOptions, correctIdx) {
  const q = question.toLowerCase();
  const w = wrongOpt.toLowerCase();
  
  // Extract the old hint (the original short text before my bad script ran)
  let hint = extractOldHint(oldHint);
  
  // ========== QUESTION TYPE DETECTION ==========
  
  // --- "KHÔNG" questions (negation) ---
  if (q.includes('không đúng') || q.includes('không được') || q.includes('không phải') || q.includes('không nằm')) {
    if (hint) {
      return `Sai vì "${wrongOpt}" thực chất ${hint.toLowerCase().startsWith('đ') ? '' : 'là '}${hint}. Câu hỏi yêu cầu tìm đáp án KHÔNG đúng/KHÔNG được áp dụng, nhưng "${wrongOpt}" lại phù hợp nên không phải đáp án cần chọn.`;
    }
    return `"${wrongOpt}" thực tế là đúng/hợp lệ trong ngữ cảnh này. Câu hỏi yêu cầu chọn phương án KHÔNG đúng, nên đáp án cần chọn là "${correctOpt}".`;
  }
  
  // --- Command questions ---
  if (q.includes('lệnh') || q.includes('command') || q.includes('cú pháp')) {
    if (hint) {
      return `Sai. Lệnh "${wrongOpt}" ${hint.includes('không') ? hint : 'thực chất dùng để ' + hint}. Lệnh đúng cho yêu cầu đề bài là "${correctOpt}".`;
    }
    if (w.includes('git ') || w.includes('docker ') || w.includes('kubectl ') || w.includes('terraform ') || w.includes('ansible ') || w.includes('aws ')) {
      return `Sai. "${wrongOpt}" không phải lệnh hợp lệ hoặc có chức năng hoàn toàn khác. Lệnh đúng là "${correctOpt}" — ${correctExp}`;
    }
    return `Sai. Lệnh/cú pháp này không đúng cho thao tác được hỏi. ${correctExp}`;
  }
  
  // --- "là gì" / definition questions ---
  if (q.includes('là gì') || q.includes('nghĩa là') || q.includes('khái niệm') || q.includes('viết tắt')) {
    if (hint) {
      return `Sai. "${wrongOpt}" thực chất mô tả ${hint}. Đây không phải định nghĩa đúng — ${correctExp}`;
    }
    return `Sai. "${wrongOpt}" là khái niệm hoàn toàn khác. ${correctExp}`;
  }
  
  // --- "dùng để" / purpose questions ---
  if (q.includes('dùng để') || q.includes('mục đích') || q.includes('vai trò') || q.includes('chức năng') || q.includes('tác dụng') || q.includes('có ý nghĩa')) {
    if (hint) {
      return `Sai. "${wrongOpt}" ${hint.includes('là') || hint.includes('dùng') ? hint : 'thực chất dùng cho ' + hint}, không phải chức năng được hỏi trong câu này.`;
    }
    return `Sai. Đây không phải chức năng/mục đích chính trong câu hỏi. ${correctExp}`;
  }
  
  // --- "khi nào" / timing questions ---
  if (q.includes('khi nào') || q.includes('xảy ra khi') || q.includes('trường hợp nào')) {
    if (hint) {
      return `Sai. "${wrongOpt}" mô tả tình huống khác: ${hint}. ${correctExp}`;
    }
    return `Sai. Đây không phải tình huống đúng. ${correctExp}`;
  }
  
  // --- Comparison questions ---
  if (q.includes('khác') || q.includes('so sánh') || q.includes('phân biệt')) {
    if (hint) {
      return `Sai. "${wrongOpt}" — ${hint}. Điểm khác biệt chính xác là: ${correctExp}`;
    }
    return `Sai. Đây không phải điểm khác biệt chính. ${correctExp}`;
  }
  
  // --- "nào" / which one questions ---
  if (q.includes('nào') || q.includes('loại') || q.includes('thuộc')) {
    if (hint) {
      return `Sai. "${wrongOpt}" — ${hint}. Đáp án đúng là "${correctOpt}" vì ${correctExp.toLowerCase()}`;
    }
    return `Sai. "${wrongOpt}" không phải lựa chọn phù hợp. ${correctExp}`;
  }
  
  // --- "tại sao" / why questions ---  
  if (q.includes('tại sao') || q.includes('lý do') || q.includes('lợi ích') || q.includes('ưu việt')) {
    if (hint) {
      return `Sai. "${wrongOpt}" — ${hint}. Lý do chính xác: ${correctExp}`;
    }
    return `Sai. Đây không phải lý do chính. ${correctExp}`;
  }
  
  // --- DEFAULT: Generic but still educational ---
  if (hint) {
    return `Sai. "${wrongOpt}" — ${hint}. Đáp án đúng: "${correctOpt}" — ${correctExp}`;
  }
  return `Sai. "${wrongOpt}" không phải đáp án đúng. ${correctExp}`;
}

function extractOldHint(exp) {
  if (!exp || exp.trim().length === 0) return '';
  
  // If it's a clean short hint (from the original data), return as-is
  if (exp.length < 50 && !exp.includes('không chính xác')) return exp.trim();
  
  // Extract from "không chính xác vì: X. Đáp án đúng là..."
  let match = exp.match(/không chính xác vì:\s*(.+?)\.\s*Đáp án/);
  if (match) return match[1].trim();
  
  // Extract from '"X" — Y. Đáp án đúng:'
  match = exp.match(/—\s*(.+?)\.\s*Đáp án/);
  if (match) return match[1].trim();
  
  // If it contains generic template markers, return empty
  if (exp.includes('hãy xem lại phần giải thích') || 
      exp.includes('là đáp án không chính xác') ||
      exp.includes('Khái niệm này thuộc về') ||
      exp.includes('có chức năng khác hoàn toàn')) return '';
  
  return exp.trim();
}

// Write back
const jsonStr = JSON.stringify(quizSets, null, 2);
let jsContent = 'const quizSets = ' + jsonStr + ';\n';
fs.writeFileSync(dataPath, jsContent, 'utf-8');

console.log(`Đã cải thiện ${fixCount} giải thích đáp án sai với nội dung chuyên sâu.`);
