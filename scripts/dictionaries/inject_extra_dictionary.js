const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const extraDict = {
  "default": "Trong Terraform, 'default' là từ khóa dùng để thiết lập giá trị mặc định cho biến, không phải kiểu dữ liệu.",
  "description": "Trong Terraform, 'description' dùng để ghi chú giải thích cho biến.",
  "type": "Trong Terraform, 'type' khai báo kiểu dữ liệu cho biến (như string, number).",
  "list": "Kiểu list (danh sách) lưu trữ mảng các giá trị theo thứ tự, ví dụ: [\"a\", \"b\"].",
  "map": "Kiểu map lưu trữ dữ liệu dưới dạng cặp key-value, ví dụ: { env = \"dev\" }.",
  "object": "Kiểu object trong Terraform cho phép nhóm nhiều kiểu dữ liệu khác nhau vào cùng một cấu trúc phức tạp.",
  "Ruby": "Ruby là một ngôn ngữ lập trình, nó không liên quan trực tiếp đến công cụ trong câu hỏi.",
  "Go": "Go (Golang) là ngôn ngữ lập trình được dùng để viết ra Docker và Kubernetes, nhưng nó không phải đáp án cần tìm.",
  "Java": "Java là ngôn ngữ lập trình phổ biến để viết ứng dụng doanh nghiệp, không phải khái niệm DevOps được hỏi.",
  "Giao diện web": "Đây chỉ là giao diện tương tác (UI), không mang ý nghĩa của một khái niệm hay công cụ hệ thống.",
  "Dịch vụ Cloud": "Khái niệm này quá rộng, đám mây có hàng trăm dịch vụ khác nhau chứ không chỉ định rõ ràng chức năng này.",
  "Cơ sở dữ liệu": "Cơ sở dữ liệu (Database) dùng để lưu trữ thông tin có cấu trúc, không giải quyết vấn đề tự động hóa DevOps.",
  "Hệ điều hành": "Hệ điều hành (OS) như Linux hay Windows cung cấp môi trường nền tảng, không phải công cụ hoặc quy trình DevOps.",
  "Mạng": "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
  "Ổ cứng": "Ổ cứng (Storage) chỉ là nơi lưu trữ vật lý."
};

let fixCount = 0;

for (const setKey in quizSets) {
  quizSets[setKey].questions.forEach((q) => {
    if (q.wrongExplanations) {
      q.wrongExplanations.forEach((we, idx) => {
        if (we && we.includes('không mang đặc điểm hoặc chức năng phù hợp')) {
          const wrongOpt = q.options[idx].trim();
          
          let specificExp = null;
          if (extraDict[wrongOpt]) {
            specificExp = extraDict[wrongOpt];
          } else {
            for (const [key, val] of Object.entries(extraDict)) {
              if (wrongOpt.toLowerCase().includes(key.toLowerCase())) {
                specificExp = val;
                break;
              }
            }
          }
          
          if (specificExp) {
            q.wrongExplanations[idx] = "Thực tế, " + specificExp;
            fixCount++;
          }
        }
      });
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log(`Replaced another ${fixCount} options!`);
