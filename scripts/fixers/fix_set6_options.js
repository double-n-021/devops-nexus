const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const shortenMap = {
  "Infrastructure Provisioning (IaC)": "Quản lý và Khởi tạo Hạ tầng",
  "Jenkins Controller (Master)": "Jenkins Controller",
  "Tự động gửi thông báo từ Git (GitHub/GitLab) đến Jenkins khi có commit/push mới": "Gửi sự kiện từ Git đến Jenkins khi có code mới",
  "Deploy to Production (Triển khai thực tế)": "Triển khai lên Production",
  "Build (Biên dịch mã nguồn)": "Biên dịch mã nguồn",
  "Test (Chạy Unit Test)": "Chạy Unit Test",
  "Code Analysis (Kiểm tra chất lượng code)": "Kiểm tra chất lượng mã",
  "Lưu trữ đối tượng (Object Storage)": "Cung cấp Lưu trữ đối tượng",
  "Máy chủ ảo (Virtual Server)": "Cung cấp Máy chủ ảo",
  "Quản lý cơ sở dữ liệu quan hệ": "Quản lý Cơ sở dữ liệu",
  "EBS (Elastic Block Store)": "Amazon EBS",
  "EFS (Elastic File System)": "Amazon EFS",
  "S3 (Simple Storage Service)": "Amazon S3",
  "RDS (Relational Database Service)": "Amazon RDS",
  "Một thùng chứa logic để gom nhóm và quản lý các tài nguyên liên quan": "Vùng chứa logic gom nhóm các tài nguyên",
  "Azure Virtual Machines (VM)": "Azure Virtual Machines",
  "Khai báo trạng thái mong muốn của ứng dụng (số lượng replica, image, port) để chạy trên cluster": "Khai báo trạng thái ứng dụng chạy trên cluster",
  "Cho phép truy cập dịch vụ thông qua bất kỳ Node nào trong cluster, kể cả Node không chạy container đó": "Truy cập dịch vụ qua bất kỳ Node nào trong cụm",
  "kube-apiserver, etcd, kube-scheduler, kube-controller-manager": "API Server, etcd, Scheduler, Controller",
  "kubelet, kube-proxy, Container Runtime": "Kubelet, Proxy, Container Runtime",
  "Cô lập không gian tên ảo để phân chia cụm (cluster) lớn thành nhiều cụm nhỏ logic": "Phân chia cụm lớn thành nhiều cụm nhỏ logic",
  "Một mô hình vận hành trong đó Git được dùng làm nguồn chân lý duy nhất (Single Source of Truth) cho cơ sở hạ tầng và ứng dụng": "Mô hình dùng Git làm nguồn chân lý duy nhất",
  "Continuous Integration (CI)": "Continuous Integration",
  "Continuous Deployment (CD) theo mô hình Push": "Continuous Deployment (Push)",
  "Continuous Deployment (CD) theo mô hình Pull": "Continuous Deployment (Pull)",
  "Trạng thái hiện tại trong Kubernetes cluster KHÔNG khớp với cấu hình được lưu trong Git": "Trạng thái cluster không khớp với cấu hình Git",
  "Tự động ghi đè mọi thay đổi thủ công trên K8s cluster để trả hệ thống về đúng trạng thái khai báo trên Git": "Tự động hoàn tác mọi thay đổi thủ công",
  "Automation (Tự động hóa)": "Automation",
  "Agile (Linh hoạt)": "Agile",
  "Application (Ứng dụng)": "Application",
  "Architecture (Kiến trúc)": "Architecture",
  "Tự động hóa cấu hình và quản lý hạ tầng một cách nhất quán, tránh sai sót thủ công": "Tự động hóa và quản lý hạ tầng nhất quán",
  "VM ảo hóa ở tầng phần cứng (có Guest OS riêng), Container ảo hóa ở tầng OS (dùng chung Kernel với Host)": "VM ảo hóa phần cứng, Container ảo hóa OS",
  "Tích hợp các bước kiểm tra bảo mật (Security) vào các giai đoạn sớm nhất có thể trong vòng đời phát triển phần mềm": "Tích hợp kiểm tra bảo mật vào giai đoạn sớm nhất",
  "Đưa quá trình kiểm tra bảo mật xuống giai đoạn cuối cùng trước khi Deploy": "Đưa kiểm tra bảo mật xuống giai đoạn cuối cùng"
};

if (quizSets['on_tap_6']) {
  quizSets['on_tap_6'].questions.forEach(q => {
    q.options.forEach((opt, idx) => {
      if (shortenMap[opt]) {
        q.options[idx] = shortenMap[opt];
      }
    });
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Fixed Set 06 options length and parentheses.');
