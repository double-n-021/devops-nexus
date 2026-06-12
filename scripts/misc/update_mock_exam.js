const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
// Fix data to make it evaluatable
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

// Modify the title and description
essaySets.essay_mock_exam_2.title = "Tự Luận - Bộ Câu Hỏi Tổng Hợp (Tình Huống Thực Tế)";
essaySets.essay_mock_exam_2.description = "Bộ câu hỏi tổng hợp các tình huống thực tế thường gặp trong DevOps, bao phủ toàn diện 12 chủ đề từ Git, Docker, K8s, CI/CD đến Cloud và Monitoring.";

// Add the new questions
essaySets.essay_mock_exam_2.questions.push(
  {
    question: "Tình huống: Hai lập trình viên cùng sửa đổi một file code và thực hiện lệnh `git push` lên repository. Lập trình viên thứ hai gặp lỗi 'Merge conflict' và hệ thống từ chối cho push. Bạn hãy giải thích tại sao lỗi này xảy ra và mô tả các bước cụ thể bằng lệnh Git để giải quyết xung đột (conflict) này.",
    answer: "<p><strong>Nguyên nhân:</strong> Lỗi 'Merge conflict' xảy ra khi hai người cùng sửa trên cùng một dòng của một file hoặc một người sửa file trong khi người kia đã xóa nó. Hệ thống Git không thể tự động quyết định nên giữ lại phần code của ai nên yêu cầu can thiệp thủ công.</p><p><strong>Cách giải quyết:</strong></p><p><strong>Bước 1:</strong> Chạy lệnh <code>git pull</code> để kéo code mới nhất từ remote về máy (để lấy phần code đang bị xung đột).</p><p><strong>Bước 2:</strong> Mở file bị lỗi (Git sẽ đánh dấu bằng các ký hiệu <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>). Lập trình viên tự quyết định xóa, sửa và giữ lại đoạn code đúng.</p><p><strong>Bước 3:</strong> Lưu file, sau đó chạy lệnh <code>git add &lt;tên_file&gt;</code> để đánh dấu đã xử lý xong conflict.</p><p><strong>Bước 4:</strong> Chạy <code>git commit -m \"Resolve merge conflict\"</code> và cuối cùng là <code>git push</code> lên server.</p>"
  },
  {
    question: "Tình huống: Đội dự án muốn chuyển đổi từ mô hình Push-based (dùng Jenkins đẩy thẳng code lên server) sang mô hình Pull-based (GitOps) sử dụng ArgoCD cho hệ thống Kubernetes. Hãy giải thích cơ chế hoạt động của ArgoCD và nêu 2 lợi ích vượt trội của mô hình Pull-based so với Push-based truyền thống.",
    answer: "<p><strong>Cơ chế hoạt động của ArgoCD:</strong> ArgoCD hoạt động như một agent chạy liên tục bên trong cluster Kubernetes. Nó liên tục 'lắng nghe' (pull) sự thay đổi cấu hình từ một Git repository. Nếu phát hiện cấu hình thực tế trên K8s đang lệch (Out of sync) so với cấu hình mong muốn trên Git, ArgoCD sẽ tự động đồng bộ (sync) để K8s khớp hoàn toàn với Git.</p><p><strong>Lợi ích vượt trội của Pull-based (GitOps):</strong></p><p><strong>1. Tăng cường bảo mật:</strong> Không cần cấp quyền cho công cụ CI (như Jenkins) truy cập trực tiếp vào Production Cluster. Chỉ ArgoCD nằm bên trong cluster mới có quyền pull từ Git.</p><p><strong>2. Phục hồi thảm họa cực nhanh (Disaster Recovery):</strong> Vì 'Git is the Single Source of Truth', nếu toàn bộ hệ thống bị sập, chỉ cần tạo cluster mới và trỏ ArgoCD về Git repo, toàn bộ hệ thống sẽ được phục hồi lại trạng thái cũ trong vài phút.</p>"
  },
  {
    question: "Tình huống: Một ứng dụng microservices bị chậm đi đột ngột lúc nửa đêm. Đội vận hành (Ops) rất vất vả đăng nhập vào từng container để đọc log và tìm nguyên nhân. Theo tiêu chuẩn của DevOps, quy trình này không tối ưu. Bạn hãy đề xuất một kiến trúc giám sát và quản lý log tập trung (sử dụng Prometheus, Grafana, và ELK Stack) để khắc phục tình trạng này.",
    answer: "<p><strong>Giải pháp đề xuất:</strong> Thay vì SSH thủ công vào từng container để kiểm tra rải rác, cần xây dựng một hệ thống Observability (Khả năng quan sát) tập trung gồm 2 nhánh: Giám sát (Monitoring) và Quản lý Log (Log Management).</p><p><strong>1. Giám sát bằng Prometheus & Grafana:</strong></p><p>• <strong>Prometheus:</strong> Sẽ thu thập (pull) các thông số (metrics) của server và container (như % CPU, RAM, số lượng request/giây, độ trễ API).</p><p>• <strong>Grafana:</strong> Kết nối với Prometheus để vẽ biểu đồ trực quan và thiết lập cảnh báo (Alert). Nếu CPU quá 90%, Grafana tự động gửi thông báo qua Slack/Email cho Ops.</p><p><strong>2. Quản lý Log tập trung bằng ELK Stack (Elasticsearch, Logstash, Kibana):</strong></p><p>Các container sẽ đẩy toàn bộ log về Logstash để xử lý, sau đó lưu trữ tại Elasticsearch. Ops chỉ cần mở giao diện Kibana, gõ từ khóa tìm kiếm (như 'Error 500') là sẽ thấy ngay log của tất cả các dịch vụ tập trung tại một nơi, tiết kiệm tối đa thời gian gỡ lỗi.</p>"
  },
  {
    question: "Tình huống: Công ty cần cài đặt bản vá bảo mật khẩn cấp cho 500 máy chủ Linux (Web server). Nếu làm thủ công sẽ mất nhiều ngày và dễ thiếu sót. Hãy giải thích tại sao công cụ Ansible là lựa chọn tối ưu trong trường hợp này, và chỉ ra ưu điểm lớn nhất của nó so với các công cụ quản lý cấu hình khác (như Chef, Puppet).",
    answer: "<p><strong>Tại sao Ansible là lựa chọn tối ưu?</strong> Ansible là công cụ quản lý cấu hình tự động. Chỉ cần viết một file hướng dẫn (Playbook) bằng ngôn ngữ YAML đơn giản (ví dụ: yêu cầu cập nhật package 'openssl'), sau đó chạy lệnh, Ansible sẽ tự động kết nối và chạy bản vá trên cả 500 máy chủ cùng lúc chỉ trong vài phút.</p><p><strong>Ưu điểm lớn nhất (Agentless):</strong> Khác với Chef hay Puppet yêu cầu phải cài đặt một phần mềm 'Agent' (máy khách) chạy ngầm trên toàn bộ 500 máy chủ, Ansible hoạt động hoàn toàn <strong>Agentless</strong>. Nó chỉ sử dụng giao thức SSH có sẵn của hệ điều hành để kết nối và thực thi lệnh. Điều này giúp giảm thiểu rủi ro bảo mật, không tốn tài nguyên chạy ngầm và không cần bảo trì Agent.</p>"
  },
  {
    question: "Tình huống: Một ứng dụng được triển khai trên máy chủ ảo (EC2 của AWS). Lập trình viên chạy ứng dụng ở port 8080. Khi truy cập từ bên trong máy chủ bằng lệnh `curl http://localhost:8080` thì thành công, nhưng khi người dùng truy cập bằng Public IP từ Internet thì bị trình duyệt báo 'Connection Timed Out'. Nêu 2 nguyên nhân phổ biến nhất gây ra lỗi này trên nền tảng AWS và Linux.",
    answer: "<p><strong>Nguyên nhân 1: Chưa mở Security Group trên AWS (Firewall Cloud):</strong> Mặc định AWS chặn tất cả các kết nối từ Internet (Inbound traffic). Để cho phép truy cập, cần phải cấu hình Security Group gắn với EC2, thêm rule mở cổng (Port) 8080 cho phép dải IP 0.0.0.0/0 (bất kỳ ai) truy cập.</p><p><strong>Nguyên nhân 2: Bị chặn bởi Firewall của hệ điều hành Linux (iptables / ufw / firewalld):</strong> Ngay cả khi AWS Security Group đã mở, tường lửa bên trong bản thân hệ điều hành Linux (như UFW trên Ubuntu) vẫn có thể đang block cổng 8080. Cần sử dụng lệnh như <code>sudo ufw allow 8080</code> để cho phép kết nối xuyên qua hệ điều hành vào ứng dụng.</p>"
  }
);

// Re-stringify and write back
const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);

const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';
fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Successfully updated essay_mock_exam_2!');
