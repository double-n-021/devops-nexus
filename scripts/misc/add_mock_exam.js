const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

const mockExamSet = {
  essay_mock_exam_2: {
    title: "Tự Luận - Đề Thi Thử (Chuẩn Form Ra Thi)",
    description: "Bộ đề tự luận 3 câu tình huống bám sát hoàn toàn với cách ra đề thi học kỳ trước, rèn luyện tư duy giải quyết vấn đề thực tế.",
    questions: [
      {
        question: "Tình huống: Đội dự án của bạn thường xuyên gặp cảnh code đưa lên production bị lỗi dù đã test kỹ ở local. Quá trình triển khai tốn nhiều giờ đồng hồ thao tác thủ công.\nDựa trên triết lý DevOps, hãy đề xuất một quy trình CI/CD hoàn chỉnh để giải quyết vấn đề này. Liệt kê các công cụ bạn sẽ sử dụng ở từng bước.",
        answer: "<p><strong>Quy trình CI/CD đề xuất:</strong></p><p><strong>1. Continuous Integration (CI):</strong> Khi developer push code lên nhánh chính, hệ thống tự động kích hoạt quá trình Build và chạy Unit Test. Điều này giúp phát hiện lỗi sớm ngay khi code vừa gộp. <em>Công cụ: Git (GitHub/GitLab), Jenkins hoặc GitHub Actions.</em></p><p><strong>2. Continuous Delivery (CD):</strong> Sau khi Build thành công, tạo Docker image và đẩy lên Container Registry. Tự động deploy code lên môi trường Staging giống hệt Prod để QA kiểm tra. <em>Công cụ: Docker, Docker Hub, ArgoCD.</em></p><p><strong>3. Continuous Deployment (Tùy chọn):</strong> Tự động deploy thẳng lên Production nếu pass mọi quy trình tự động. <em>Công cụ: Kubernetes, Terraform.</em></p><p><strong>Lợi ích:</strong> Loại bỏ yếu tố con người (human error) khi triển khai, phát hiện lỗi sớm ở môi trường giống Prod, giảm thời gian deploy từ hàng giờ xuống vài phút.</p>"
      },
      {
        question: "Tình huống: Công ty triển khai một ứng dụng e-commerce bằng Docker Compose trên một máy chủ duy nhất. Vào ngày siêu sale, lượng truy cập tăng đột biến gấp 10 lần khiến máy chủ quá tải và sập.\nHãy giải thích tại sao kiến trúc hiện tại thất bại và đề xuất một giải pháp sử dụng Kubernetes (K8s) để khắc phục triệt để.",
        answer: "<p><strong>Nguyên nhân thất bại:</strong> Kiến trúc Docker Compose trên một máy chủ vật lý không có khả năng tự động mở rộng theo chiều ngang (Auto-scaling). Toàn bộ hệ thống tạo ra một điểm nghẽn duy nhất (Single Point of Failure - SPOF).</p><p><strong>Giải pháp với Kubernetes:</strong></p><p>• <strong>Horizontal Pod Autoscaler (HPA):</strong> K8s sẽ tự động theo dõi và tăng số lượng bản sao (replica) của ứng dụng khi CPU/Memory vượt ngưỡng (ví dụ: >80%) để đáp ứng traffic tăng vọt.</p><p>• <strong>Load Balancer & Service:</strong> K8s tự động phân bổ đều lượng truy cập đến các Pod mới được sinh ra, tránh tình trạng 1 Pod gánh toàn bộ tải.</p><p>• <strong>Tính sẵn sàng cao (High Availability):</strong> Các Pod sẽ được K8s phân bổ trên nhiều Node (máy chủ) khác nhau. Nếu một Node phần cứng bị hỏng, K8s sẽ lập tức dời Pod sang Node khác mà không gây gián đoạn hệ thống (Self-healing).</p>"
      },
      {
        question: "Tình huống: Khi cấu hình môi trường cho Dev, Staging và Production trên AWS, người quản trị hệ thống thường tạo máy chủ và mạng bằng thao tác click chuột thủ công trên giao diện web. Việc này dẫn đến môi trường Dev chạy được nhưng Prod lại báo lỗi do lệch cấu hình.\nKhái niệm 'Infrastructure as Code' (IaC) giải quyết vấn đề này như thế nào? Nêu 3 lợi ích cụ thể.",
        answer: "<p><strong>Cách giải quyết:</strong> IaC thay thế việc thao tác thủ công dễ xảy ra lỗi bằng cách định nghĩa toàn bộ hạ tầng (Server, Network, Database) dưới dạng mã nguồn (Code) và thực thi tự động thông qua phần mềm. <em>Công cụ tiêu biểu: Terraform, Ansible.</em></p><p><strong>3 lợi ích cụ thể:</strong></p><p><strong>1. Tính nhất quán (Consistency):</strong> Cùng một đoạn mã nguồn sẽ tạo ra môi trường Dev, Staging và Prod giống hệt nhau 100%, loại bỏ hoàn toàn rủi ro sai sót do con người thao tác lệch.</p><p><strong>2. Quản lý phiên bản (Version Control):</strong> Code hạ tầng được lưu trữ trên Git. Đội ngũ có thể review code trước khi apply, theo dõi ai đã thay đổi gì, khi nào, và cực kỳ dễ dàng rollback (khôi phục) về bản hạ tầng cũ nếu cấu hình mới gây sập web.</p><p><strong>3. Tự động hóa và Tốc độ:</strong> Có thể tạo, phá hủy hoặc nâng cấp hàng trăm tài nguyên điện toán đám mây cùng lúc chỉ trong vài phút thay vì click chuột hàng giờ đồng hồ.</p>"
      }
    ]
  }
};

let d = fs.readFileSync(dataPath, 'utf-8');
const searchString = 'const essaySets = {';
d = d.replace(searchString, searchString + '\n  "essay_mock_exam_2": ' + JSON.stringify(mockExamSet.essay_mock_exam_2, null, 2) + ',');
fs.writeFileSync(dataPath, d, 'utf-8');
console.log('Added essay_mock_exam_2');
