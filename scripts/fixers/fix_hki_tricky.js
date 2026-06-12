const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const trickyReplacements = {
  "Tham số bắt buộc khi khai báo biến Terraform?": {
    options: [
      "Bắt buộc khai báo tham số type",
      "Bắt buộc khai báo tham số default",
      "Bắt buộc khai báo tham số description",
      "Không có tham số nào là bắt buộc"
    ],
    correct: 3,
    wrongExplanations: [
      "Sai ở `type`. Không khai báo type thì Terraform tự gán là kiểu `any`.",
      "Sai ở `default`. Không có default thì biến sẽ yêu cầu nhập thủ công khi chạy.",
      "Sai ở `description`. Đây chỉ là tham số chú thích bổ sung.",
      ""
    ]
  },
  "Câu nào KHÔNG đúng về GitHub Actions?": {
    options: [
      "Định nghĩa pipelines bằng ngôn ngữ YAML",
      "Một workflow có thể chứa nhiều jobs",
      "Các jobs mặc định chạy tuần tự với nhau",
      "Action có thể chạy trên runner tự quản lý"
    ],
    correct: 2,
    wrongExplanations: [
      "Đúng. Mọi workflow của Github Actions đều dùng YAML.",
      "Đúng. Một file YAML có thể chứa nhiều khối job độc lập.",
      "",
      "Đúng. Github cung cấp Self-hosted runner để chạy trên server riêng."
    ]
  },
  "Mối quan tâm chính khi dùng Community Actions?": {
    options: [
      "Rủi ro liên quan đến hiệu suất thực thi chậm",
      "Rủi ro liên quan đến bảo mật và mã độc",
      "Rủi ro liên quan đến xung đột phiên bản",
      "Rủi ro liên quan đến chi phí bản quyền"
    ],
    correct: 1,
    wrongExplanations: [
      "Sai. Hiệu suất phụ thuộc vào hệ thống Runner, không phải nội dung Action.",
      "",
      "Sai. Ta có thể chỉ định rõ tag version để tránh xung đột.",
      "Sai. Community Actions đa số đều là mã nguồn mở miễn phí."
    ]
  },
  "Từ chối quyền truy cập IP cụ thể trong AWS?": {
    options: [
      "Thiết lập Security Group với Deny Rule",
      "Thiết lập Network ACL với Deny Rule",
      "Thiết lập IAM Policy với Deny Rule",
      "Thiết lập Route Table với Deny Rule"
    ],
    correct: 1,
    wrongExplanations: [
      "Sai ở `Security Group`. SG chỉ hỗ trợ các luật cho phép (Allow), không hỗ trợ cấm (Deny).",
      "",
      "Sai ở `IAM`. IAM quản lý quyền User/Role tương tác với API của AWS, không lọc gói tin mạng IP.",
      "Sai ở `Route Table`. Bảng định tuyến dùng để chỉ đường đi, không dùng để cấm IP cụ thể."
    ]
  },
  "Mục đích của Docker Registry?": {
    options: [
      "Khởi tạo và thực thi các Docker Container",
      "Cấu hình và quản lý các Docker Network",
      "Lưu trữ và phân phối các Docker Images",
      "Biên dịch và tối ưu các file Dockerfile"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai. Nhiệm vụ này là của Docker Engine (Daemon).",
      "Sai. Đây là nhiệm vụ của thành phần mạng nội bộ Docker.",
      "",
      "Sai. Nhiệm vụ build image là của lệnh `docker build`, không phải Registry."
    ]
  },
  "Cách dùng Multi-stage build?": {
    options: [
      "Sử dụng nhiều file Dockerfile trong một project",
      "Sử dụng nhiều lệnh FROM trong 1 Dockerfile",
      "Sử dụng nhiều file docker-compose.yml",
      "Sử dụng lệnh docker squash để nén image"
    ],
    correct: 1,
    wrongExplanations: [
      "Sai. Multi-stage tích hợp mọi thứ vào DUY NHẤT một file Dockerfile.",
      "",
      "Sai. Docker compose dùng để cấu hình chạy container, không liên quan đến quá trình build.",
      "Sai. Squash là kĩ thuật nén layer cũ, không phải là Multi-stage."
    ]
  },
  "Điều gì xảy ra khi chưa cài CNI Plugin K8s?": {
    options: [
      "Các Pod sẽ ở trạng thái Pending / NotReady",
      "Các Pod sẽ ở trạng thái CrashLoopBackOff",
      "Các Pod sẽ ở trạng thái ImagePullBackOff",
      "Các Pod sẽ ở trạng thái Terminating / Failed"
    ],
    correct: 0,
    wrongExplanations: [
      "",
      "Sai. CrashLoopBackOff xảy ra khi container lỗi code bên trong.",
      "Sai. ImagePullBackOff xảy ra khi sai tên image hoặc không có quyền kéo.",
      "Sai. Terminating là trạng thái khi bị xóa."
    ]
  },
  "Nguyên tắc cốt lõi GitOps?": {
    options: [
      "Jenkins là Single Source of Truth duy nhất",
      "Docker là Single Source of Truth duy nhất",
      "Git là Single Source of Truth duy nhất",
      "Ansible là Single Source of Truth duy nhất"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai. Jenkins quản lý pipeline CI, không lưu cấu hình trạng thái.",
      "Sai. Docker chỉ đóng gói image ứng dụng.",
      "",
      "Sai. Ansible là công cụ vận hành, không phải kho lưu trữ chân lý."
    ]
  },
  "Declarative Configuration là gì?": {
    options: [
      "Mô tả chi tiết từng bước thủ công để hệ thống thực thi",
      "Mô tả trạng thái cuối cùng mong muốn để hệ thống thực thi",
      "Mô tả các tập lệnh bash phức tạp để hệ thống thực thi",
      "Mô tả các tệp tin cấu hình bảo mật để hệ thống thực thi"
    ],
    correct: 1,
    wrongExplanations: [
      "Sai. Đây là mô hình Imperative (Mệnh lệnh).",
      "",
      "Sai. Declarative dùng YAML tĩnh (cấu trúc dữ liệu), không dùng lệnh script.",
      "Sai. Khái niệm này bao trùm toàn bộ hạ tầng (Server, Network...), không chỉ riêng bảo mật."
    ]
  },
  "Ansible dùng để làm gì?": {
    options: [
      "Quản lý hạ tầng mạng ảo và giám sát hệ thống",
      "Quản lý mã nguồn dự án và CI/CD Pipeline",
      "Quản lý cấu hình máy chủ và tự động hóa",
      "Quản lý lưu trữ dữ liệu và xây Docker Image"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai. Giám sát hệ thống là nhiệm vụ của Prometheus/Grafana.",
      "Sai. CI/CD quản lý mã nguồn là nhiệm vụ của Git/Jenkins.",
      "",
      "Sai. Build image là việc của Docker."
    ]
  },
  "Playbook trong Ansible?": {
    options: [
      "File văn bản chứa danh sách các máy chủ IP",
      "File YAML định nghĩa cấu hình và các tasks",
      "File thực thi nhị phân chứa các Ansible plugin",
      "File HTML hiển thị giao diện Web quản trị UI"
    ],
    correct: 1,
    wrongExplanations: [
      "Sai. File chứa IP gọi là Inventory file.",
      "",
      "Sai. Plugin của Ansible thường viết bằng Python.",
      "Sai. Ansible không cung cấp giao diện Web mặc định qua file Playbook (Cái đó là Ansible Tower)."
    ]
  },
  "Khái niệm Prometheus?": {
    options: [
      "Hệ thống giám sát (monitoring) hoạt động theo Push model",
      "Hệ thống giám sát (monitoring) hoạt động theo Pull model",
      "Hệ thống giám sát (monitoring) hoạt động theo Event model",
      "Hệ thống giám sát (monitoring) hoạt động theo Stream model"
    ],
    correct: 1,
    wrongExplanations: [
      "Sai ở `Push`. Prometheus chủ động đi kéo dữ liệu về, không đứng chờ nhận dữ liệu.",
      "",
      "Sai. Event model thiên về các hệ thống như ElasticSearch/Logstash.",
      "Sai. Stream model không phải là đặc tính gốc của Prometheus."
    ]
  },
  "Tại sao cần Exporter trong Prometheus?": {
    options: [
      "Chuyển đổi dữ liệu mã hóa sang chuẩn Prometheus format",
      "Chuyển đổi dữ liệu nhật ký logs sang chuẩn Prometheus format",
      "Chuyển đổi dữ liệu số liệu metrics sang chuẩn Prometheus format",
      "Chuyển đổi dữ liệu cảnh báo alerts sang chuẩn Prometheus format"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai ở `mã hóa`. Exporter không làm việc với mã hóa.",
      "Sai ở `nhật ký logs`. Prometheus không thu thập logs (việc đó là của Loki/ELK).",
      "",
      "Sai ở `cảnh báo alerts`. Alert do Prometheus xử lý độc lập qua AlertManager."
    ]
  }
};

let modifiedCount = 0;
if (quizSets['hki_2025_2026']) {
  quizSets['hki_2025_2026'].questions.forEach((q) => {
    if (trickyReplacements[q.question]) {
      const repl = trickyReplacements[q.question];
      q.options = repl.options;
      q.correct = repl.correct;
      q.wrongExplanations = repl.wrongExplanations;
      modifiedCount++;
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Fixed ' + modifiedCount + ' tricky options for hki_2025_2026.');
