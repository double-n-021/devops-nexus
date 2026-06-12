const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

const essayContent = `
export const essaySets = {
  essay_1: {
    title: "Tự Luận - Tổng Hợp Cơ Bản",
    description: "Bộ đề tự luận gồm các câu hỏi hay gặp trong đề thi các năm trước.",
    questions: [
      {
        question: "Phân tích vòng đời phát triển phần mềm (SDLC) theo phương pháp Waterfall và Agile. Tại sao DevOps được xem là sự tiếp nối tất yếu của Agile?",
        answer: "<p>• <strong>Waterfall</strong>: Tuyến tính, tuần tự, giai đoạn này xong mới tới giai đoạn kia. Nhược điểm: Phản hồi chậm, khó thay đổi yêu cầu.</p><p>• <strong>Agile</strong>: Lặp vòng (Iterative), phát triển từng phần nhỏ (Sprint), phản hồi nhanh, linh hoạt.</p><p>• <strong>DevOps tiếp nối Agile</strong>: Agile tập trung vào Dev (viết code nhanh, linh hoạt), nhưng khi Dev code xong thì Ops không thể theo kịp tốc độ triển khai. DevOps phá vỡ bức tường giữa Dev và Ops bằng tự động hóa (CI/CD), giúp phần mềm không chỉ code nhanh mà còn được release nhanh và an toàn.</p>"
      },
      {
        question: "Trình bày sự khác biệt giữa Continuous Delivery và Continuous Deployment.",
        answer: "<p>• <strong>Continuous Delivery (CD)</strong>: Mã nguồn sau khi build và test tự động sẽ luôn ở trạng thái sẵn sàng để đẩy lên Production. Nhưng bước đẩy (deploy) lên Production cuối cùng <strong>yêu cầu sự phê duyệt thủ công (Manual Approval)</strong>.</p><p>• <strong>Continuous Deployment</strong>: Tự động hóa hoàn toàn 100%. Nếu code pass mọi bài test, nó sẽ <strong>tự động chạy thẳng lên Production</strong> mà không cần con người can thiệp.</p>"
      },
      {
        question: "Giải thích cơ chế hoạt động của Docker. Tại sao Docker nhẹ và khởi động nhanh hơn máy ảo (Virtual Machine)?",
        answer: "<p>Cơ chế của Docker dựa trên Containerization ở mức Hệ điều hành (OS-level virtualization).</p><p>• Khác với VM phải ảo hóa toàn bộ phần cứng và cần một Guest OS riêng cồng kềnh.</p><p>• Docker sử dụng chung nhân (Kernel) của Host OS. Các container chỉ chứa ứng dụng và các thư viện/dependencies cần thiết, chạy như một tiến trình (process) cách ly thông qua namespace và cgroups của Linux.</p><p>• Nhờ không phải khởi động lại OS, container siêu nhẹ (vài MB) và khởi động tính bằng giây hoặc mili-giây.</p>"
      },
      {
        question: "Kubernetes là gì? Tại sao hệ thống microservices quy mô lớn lại bắt buộc phải dùng Kubernetes thay vì chỉ dùng Docker thuần?",
        answer: "<p>Kubernetes (K8s) là hệ thống điều phối container (Container Orchestration) mã nguồn mở.</p><p>Khi hệ thống lớn có hàng trăm/ngàn container, Docker thuần không thể quản lý nổi. K8s giải quyết các vấn đề:</p><p><strong>1. Tự động phục hồi (Self-healing)</strong>: Pod chết tự khởi động lại.</p><p><strong>2. Auto-scaling</strong>: Tự động tăng giảm số lượng container khi lượng truy cập thay đổi.</p><p><strong>3. Load Balancing & Service Discovery</strong>: Tự động cân bằng tải traffic.</p><p><strong>4. Zero-downtime Deployment</strong>: Cập nhật phiên bản mới không làm gián đoạn hệ thống (Rolling update).</p>"
      },
      {
        question: "Infrastructure as Code (IaC) mang lại những lợi ích gì? Kể tên một công cụ IaC phổ biến.",
        answer: "<p>IaC là quản lý và cung cấp cơ sở hạ tầng (server, network, db) thông qua các file code định dạng (như YAML, HCL, JSON) thay vì cấu hình thủ công bằng giao diện.</p><p><strong>Lợi ích:</strong></p><p><strong>1. Tự động hóa</strong>: Cài đặt hàng trăm server trong vài phút.</p><p><strong>2. Nhất quán (Consistency)</strong>: Tránh lỗi cấu hình sai do con người (Human error).</p><p><strong>3. Lưu trữ lịch sử (Version Control)</strong>: Code được đẩy lên Git, dễ dàng rollback nếu có lỗi.</p><p><strong>Công cụ phổ biến</strong>: Terraform, Ansible, AWS CloudFormation.</p>"
      }
    ]
  }
};
`;

let content = fs.readFileSync(dataPath, 'utf-8');
content += '\n' + essayContent;
fs.writeFileSync(dataPath, content, 'utf-8');
console.log("Appended essaySets successfully.");
