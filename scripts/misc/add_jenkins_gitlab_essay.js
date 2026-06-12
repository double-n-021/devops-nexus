const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

essaySets.essay_mock_exam_2.questions.push(
  {
    question: "Tình huống: Nhược điểm lớn của Jenkins là giao diện (UI) khá lỗi thời và việc cấu hình yêu cầu cài đặt, bảo trì server riêng. Nếu công ty muốn chuyển đổi sang một công cụ CI/CD hiện đại hơn, giao diện trực quan và không phải tự quản lý hạ tầng máy chủ, bạn nên đề xuất dùng công cụ nào? Phân tích ưu điểm của công cụ đó so với Jenkins.",
    answer: "<p><strong>Đề xuất:</strong> Nên chuyển đổi sang các nền tảng CI/CD hiện đại được cung cấp dưới dạng dịch vụ đám mây (Managed Service) như <strong>GitHub Actions</strong> hoặc <strong>GitLab CI/CD</strong>.</p><p><strong>Ưu điểm vượt trội so với Jenkins:</strong></p><p><strong>1. Không cần quản lý hạ tầng (No Server Maintenance):</strong> Jenkins yêu cầu phải tự cài đặt trên một máy chủ riêng (như máy ảo EC2), tự cập nhật hệ điều hành, cài plugin, và tự lo bảo mật. Với GitHub Actions/GitLab CI, mọi thứ chạy trên máy chủ của nền tảng, bạn chỉ cần tập trung viết file cấu hình pipeline (bằng YAML).</p><p><strong>2. Giao diện (UI/UX) hiện đại:</strong> Jenkins có giao diện cũ kỹ từ nhiều năm trước. Các công cụ mới có giao diện rất trực quan, dễ dàng theo dõi trực tiếp luồng chạy của từng Job và xem log cập nhật theo thời gian thực rất mượt mà.</p><p><strong>3. Tích hợp sâu tự nhiên:</strong> Được gắn sẵn ngay bên trong nền tảng lưu trữ mã nguồn (GitHub/GitLab), giúp tự động kích hoạt tiến trình Build/Test ngay khi có code mới mà không cần phải thiết lập Webhook phức tạp như Jenkins.</p>"
  },
  {
    question: "Tình huống: Khi quyết định chọn công cụ CI/CD hiện đại cho dự án mới, giám đốc công nghệ phân vân giữa GitLab CI và GitHub Actions. Dưới góc độ một DevOps Engineer, bạn hãy phân tích khi nào nên xài GitLab CI và khi nào nên xài GitHub Actions?",
    answer: "<p>Việc lựa chọn phụ thuộc lớn vào nhu cầu thực tế và quy mô kiểm soát của tổ chức:</p><p><strong>1. Khi nào nên dùng GitHub Actions?</strong></p><p>• <strong>Hệ sinh thái có sẵn trên GitHub:</strong> Khi công ty, dự án của bạn (đặc biệt là các dự án mã nguồn mở) đã và đang lưu trữ source code trên GitHub. Việc dùng GitHub Actions là lựa chọn tự nhiên và liền mạch nhất.</p><p>• <strong>Sử dụng Cộng đồng (Marketplace) khổng lồ:</strong> Khi bạn muốn tiết kiệm thời gian viết script bằng cách sử dụng lại hàng nghìn đoạn cấu hình 'Actions' đã được cộng đồng viết sẵn (ví dụ: action tự động deploy lên AWS, action tự động quét lỗi bảo mật SonarQube).</p><p><strong>2. Khi nào nên dùng GitLab CI?</strong></p><p>• <strong>Cần một giải pháp Toàn Diện (All-in-One):</strong> GitLab nổi tiếng vì cung cấp một hệ sinh thái DevOps từ A đến Z trong cùng một phần mềm duy nhất (từ quản lý code, bảng theo dõi tiến độ Jira, CI/CD, đến cả Container Registry lưu Docker Image), không cần cài thêm hàng tá công cụ phụ trợ khác.</p><p>• <strong>Yêu cầu bảo mật tối đa (Self-managed / On-Premises):</strong> Khi làm việc cho các ngân hàng, chính phủ yêu cầu bảo mật tuyệt đối. GitLab cho phép bạn tải mã nguồn của chính nó về và tự cài đặt toàn bộ nền tảng GitLab (cả tính năng CI/CD) trên cụm máy chủ nội bộ riêng của công ty, hoàn toàn cách ly với Internet bên ngoài.</p>"
  }
);

// Re-stringify and write back
const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);

const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';
fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Added 2 new Jenkins/GitLab questions to essay_mock_exam_2!');
