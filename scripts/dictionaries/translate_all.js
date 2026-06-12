const fs = require('fs');
const path = require('path');

const dir = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));

const dictionary = {
  // Docker
  "Virtual machines": "Máy ảo (Virtual machines)",
  "Virtual machine": "Máy ảo (Virtual machine)",
  "Container orchestration": "Điều phối vùng chứa (Container orchestration)",
  "Load balancer": "Bộ cân bằng tải (Load balancer)",
  "Load Balancer": "Bộ cân bằng tải (Load Balancer)",
  
  // K8s
  "High Availability": "Độ sẵn sàng cao (High Availability)",
  "Self-healing": "Tự phục hồi (Self-healing)",
  "Horizontal scaling": "Mở rộng theo chiều ngang (Horizontal scaling)",
  "Service discovery": "Khám phá dịch vụ (Service discovery)",
  "Storage orchestration": "Điều phối lưu trữ (Storage orchestration)",
  "Cluster": "Cụm (Cluster)",
  "Rolling updates": "Cập nhật cuốn chiếu (Rolling updates)",
  
  // Jenkins / CI-CD
  "Continuous Integration": "Tích hợp liên tục (Continuous Integration)",
  "Continuous Delivery": "Phân phối liên tục (Continuous Delivery)",
  "Continuous Deployment": "Triển khai liên tục (Continuous Deployment)",
  "Version Control": "Kiểm soát phiên bản (Version Control)",
  "Source Code": "Mã nguồn (Source Code)",
  
  // Cloud
  "On-demand delivery": "Cung cấp theo yêu cầu (On-demand delivery)",
  "large up-front investments": "các khoản đầu tư lớn trả trước (large up-front investments)",
  "access servers": "truy cập máy chủ (access servers)",
  "Variable vs Capital Expense": "Chi phí biến đổi vs Chi phí vốn (Variable vs Capital Expense)",
  "Economies of Scale": "Lợi thế nhờ quy mô (Economies of Scale)",
  "Stop Guessing Capacity": "Ngừng dự đoán công suất (Stop Guessing Capacity)",
  "Increase Speed & Agility": "Tăng tốc độ & Sự linh hoạt (Increase Speed & Agility)",
  "Focus on Business": "Tập trung vào kinh doanh (Focus on Business)",
  "Go Global in Minutes": "Mở rộng toàn cầu trong vài phút (Go Global in Minutes)",
  "Pay only when you consume": "Chỉ trả tiền khi bạn sử dụng (Pay only when you consume)",
  
  // IaC
  "Infrastructure as Code": "Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code)",
  "Declarative configuration": "Cấu hình khai báo (Declarative configuration)",
  "Execution plans": "Kế hoạch thực thi (Execution plans)",
  "State management": "Quản lý trạng thái (State management)",
  "Human-readable": "Dễ đọc đối với con người (Human-readable)",
  "Machine-friendly": "Dễ xử lý đối với máy tính (Machine-friendly)"
};

let totalReplacements = 0;

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  let fileReplacements = 0;
  
  Object.keys(dictionary).forEach(enPhrase => {
    // Regex matches the exact string if it's not already inside parenthesis or part of our translation
    const viPhrase = dictionary[enPhrase];
    // Simple global replace
    const regex = new RegExp(enPhrase, 'g');
    const matches = content.match(regex);
    if (matches) {
      if (!content.includes(viPhrase)) {
        content = content.replace(regex, viPhrase);
        fileReplacements += matches.length;
      }
    }
  });

  if (fileReplacements > 0) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Translated ${fileReplacements} phrases in ${file}.`);
    totalReplacements += fileReplacements;
  }
});

console.log(`Total replacements across all files: ${totalReplacements}`);
