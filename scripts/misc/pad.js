const fs = require('fs');

const path = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';
let content = fs.readFileSync(path, 'utf-8');

// The file format is `const quizSets = { ... };\nconst essaySets = { ... };`
// Let's replace the wrong explanations to be more descriptive.
const fillerExplanations = [
  "Lựa chọn này không phù hợp với chuẩn thiết kế hiện đại của hệ thống mạng và lưu trữ.",
  "Đây là một nhận định sai lầm thường thấy, lệnh/tính năng này có chức năng hoàn toàn khác.",
  "Mặc dù nghe có vẻ hợp lý, nhưng cơ chế thực tế hoạt động ngược lại hoàn toàn.",
  "Phương pháp này không đảm bảo được tính an toàn, bảo mật và tính khả dụng cao."
];

let replacedCount = 0;

// Read the file and parse it. Since we can't easily parse without regex, let's use string manipulation for wrongExplanations.
content = content.replace(/"(Sai|Không liên quan)"/g, () => {
    replacedCount++;
    return `"${fillerExplanations[Math.floor(Math.random() * fillerExplanations.length)]}"`;
});

content = content.replace(/"(Sai lệnh|Lệnh sai|Lệnh không tồn tại)"/g, () => {
    replacedCount++;
    return '"Cú pháp hoặc tham số lệnh này hoàn toàn không hợp lệ trong công cụ tương ứng."';
});

content = content.replace(/"(Không có mạng|Sai trái|Đó là Pushgateway|Alertmanager|Grafana|Jenkins|Azure|Google|S3|VPC|ALB|EBS|Elastic Transcoder)"/g, () => {
    replacedCount++;
    return '"Đây là một thành phần hoặc dịch vụ khác, có mục đích sử dụng hoàn toàn riêng biệt trong hệ sinh thái."';
});

fs.writeFileSync(path, content, 'utf-8');
console.log(`Successfully replaced ${replacedCount} wrong explanations.`);
