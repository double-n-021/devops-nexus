const fs = require('fs');
const path = require('path');

const dir = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi';
const filesToTranslate = [
  '10_Terraform_CloudFormation.md',
  '11_Prometheus_Grafana.md',
  '12_Cloud_AWS_Azure.md'
];

const dictionary = {
  // Cloud basics
  "On-demand delivery": "Cung cấp theo yêu cầu (On-demand delivery)",
  "large up-front investments": "các khoản đầu tư lớn trả trước (large up-front investments)",
  "access servers": "truy cập máy chủ (access servers)",
  "Variable vs Capital Expense": "Chi phí biến đổi vs Chi phí vốn (Variable vs Capital Expense)",
  "Economies of Scale": "Lợi thế nhờ quy mô (Economies of Scale)",
  "Stop Guessing Capacity": "Ngừng dự đoán công suất (Stop Guessing Capacity)",
  "Increase Speed & Agility": "Tăng tốc độ & Sự linh hoạt (Increase Speed & Agility)",
  "Focus on Business": "Tập trung vào kinh doanh (Focus on Business)",
  "Go Global in Minutes": "Mở rộng toàn cầu trong vài phút (Go Global in Minutes)",
  
  // Cloud models
  "Pay only when you consume": "Chỉ trả tiền khi bạn sử dụng (Pay only when you consume)",
  "chỉ trả khi dùng": "chỉ trả khi sử dụng (pay-per-use)",
  "Scale up/down trong vài phút": "Mở rộng/thu hẹp quy mô (Scale up/down) trong vài phút",
  "Resources sẵn sàng chỉ 1 click": "Tài nguyên (Resources) sẵn sàng chỉ với 1 cú click",
  "Không lo maintain data center": "Không phải lo bảo trì trung tâm dữ liệu (maintain data center)",
  "Deploy nhiều locations với vài click": "Triển khai (Deploy) ở nhiều vị trí địa lý với vài cú click",
  
  // General IT
  "Virtual machines (instances)": "Máy ảo (Virtual machines/instances)",
  "Serverless compute": "Điện toán không máy chủ (Serverless compute)",
  "Load Balancer": "Bộ cân bằng tải (Load Balancer)",
  "Object storage": "Lưu trữ đối tượng (Object storage)",
  "Relational Database": "Cơ sở dữ liệu quan hệ (Relational Database)",
  "Identity & Access Management": "Quản lý Danh tính & Truy cập (Identity & Access Management)",
  "General purpose": "Mục đích sử dụng chung (General purpose)",
  "Infrequent access": "Truy cập không thường xuyên (Infrequent access)",
  "Long-term archive storage": "Lưu trữ dữ liệu dài hạn (Long-term archive)",
  "Long-term archive (3-5 hours retrieval)": "Lưu trữ dài hạn (thời gian truy xuất 3-5 giờ)",
  
  // Monitoring
  "Time-Series Database": "Cơ sở dữ liệu chuỗi thời gian (Time-Series Database)",
  "Multi-dimensional data model": "Mô hình dữ liệu đa chiều (Multi-dimensional data model)",
  "Service discovery": "Khám phá dịch vụ (Service discovery)",
  "Query language": "Ngôn ngữ truy vấn (Query language)",
  "Dashboard": "Bảng điều khiển (Dashboard)",
  "Alerting": "Cảnh báo (Alerting)",
  
  // IaC
  "Infrastructure as Code": "Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code)",
  "Declarative configuration": "Cấu hình khai báo (Declarative configuration)",
  "Execution plans": "Kế hoạch thực thi (Execution plans)",
  "Resource Graph": "Đồ thị tài nguyên (Resource Graph)",
  "State management": "Quản lý trạng thái (State management)",
  "Human-readable": "Dễ đọc đối với con người (Human-readable)",
  "Machine-friendly": "Dễ xử lý đối với máy tính (Machine-friendly)"
};

let totalReplacements = 0;

filesToTranslate.forEach(file => {
  const filePath = path.join(dir, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let fileReplacements = 0;
    
    Object.keys(dictionary).forEach(enPhrase => {
      // Create a global regex that ignores case slightly, or just literal replacement
      const regex = new RegExp(enPhrase, 'g');
      const matches = content.match(regex);
      if (matches) {
        // Prevent double replacement if script is run multiple times
        // By checking if the translated phrase is already there
        const viPhrase = dictionary[enPhrase];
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
    } else {
      console.log(`No new translations needed in ${file}.`);
    }
  } else {
    console.log(`File not found: ${filePath}`);
  }
});

console.log(`Total replacements: ${totalReplacements}`);
