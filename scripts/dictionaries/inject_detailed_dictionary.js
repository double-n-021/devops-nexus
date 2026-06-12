const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

// The Ultimate DevOps Dictionary to explain wrong options
const ultimateDictionary = {
  // Cloud & Azure
  "Resource Group": "Resource Group (Nhóm tài nguyên) là một thư mục logic để gom nhóm các dịch vụ liên quan với nhau trong một dự án.",
  "Management Group": "Management Group dùng để quản lý hàng loạt các Subscription và áp dụng chính sách (Policy) quy mô lớn.",
  "Azure AD": "Azure AD (nay là Entra ID) là dịch vụ quản lý danh tính, phân quyền và bảo mật tài khoản người dùng.",
  "Subscription": "Subscription dùng để quản lý giới hạn tài nguyên và là đơn vị tính tiền của Azure.",
  "Azure SQL": "Azure SQL là dịch vụ cơ sở dữ liệu quan hệ được quản lý hoàn toàn trên đám mây.",
  "Azure Functions": "Azure Functions là dịch vụ Serverless cho phép chạy các đoạn code ngắn mà không cần quản lý máy chủ.",
  "AKS": "AKS (Azure Kubernetes Service) là dịch vụ quản lý Kubernetes chuyên biệt trên nền tảng Azure.",
  "EKS": "EKS (Elastic Kubernetes Service) là dịch vụ quản lý Kubernetes trên nền tảng AWS.",
  "GKE": "GKE (Google Kubernetes Engine) là dịch vụ quản lý Kubernetes trên nền tảng Google Cloud.",
  "RDS": "RDS là dịch vụ cơ sở dữ liệu quan hệ được quản lý (Managed Relational Database) của AWS.",
  "Amazon CloudFront": "CloudFront là mạng phân phối nội dung (CDN) giúp tăng tốc độ tải trang toàn cầu.",
  "ALB": "ALB (Application Load Balancer) là bộ cân bằng tải hoạt động ở tầng 7 (HTTP/HTTPS) để chia luồng traffic.",
  "CLB": "CLB (Classic Load Balancer) là bộ cân bằng tải thế hệ cũ của AWS, hiện ít được sử dụng.",
  "DaaS": "DaaS (Desktop as a Service) cung cấp môi trường làm việc máy tính ảo qua đám mây.",
  "Máy chủ ảo trống trơn": "Đây là đặc điểm của mô hình IaaS, nơi bạn phải tự cài đặt hệ điều hành và phần mềm từ đầu.",
  "Phần mềm hoàn chỉnh như Gmail": "Đây là đặc điểm của mô hình SaaS, cung cấp phần mềm dùng ngay cho người dùng cuối.",

  // Kubernetes & Docker
  "Pod có thể tự phục hồi, Deployment thì không": "Sai, thực tế Deployment mới là thành phần quản lý và tự động phục hồi các Pod nếu chúng bị chết.",
  "Kubernetes ConfigMap": "ConfigMap dùng để tách rời cấu hình (chữ thường) ra khỏi code, giúp dễ dàng thay đổi mà không cần build lại image.",
  "ConfigMap": "ConfigMap lưu trữ các dữ liệu cấu hình dưới dạng key-value không bảo mật.",
  "ConfigMap dùng Base64": "Sai, ConfigMap lưu dữ liệu dạng plain-text (chữ thường). Secret mới là thành phần mã hóa Base64.",
  "Secret": "Secret dùng để lưu trữ các thông tin nhạy cảm (mật khẩu, token, SSH key) và được mã hóa bằng Base64.",
  "PersistentVolume": "PersistentVolume (PV) dùng để lưu trữ dữ liệu vĩnh viễn, tránh mất mát khi container bị khởi động lại.",
  "ClusterIP": "ClusterIP chỉ cung cấp IP nội bộ, khiến ứng dụng chỉ có thể giao tiếp bên trong cụm K8s, không thể ra Internet.",
  "Ingress": "Ingress là cổng giao tiếp HTTP/HTTPS nâng cao, điều hướng traffic dựa trên tên miền (Domain) hoặc URL path.",
  "Headless": "Headless Service dùng để giao tiếp trực tiếp với từng Pod thông qua DNS mà không cần qua Load Balancer.",
  "Load Balancer": "Load Balancer Service tự động cấp phát một Public IP (từ nhà cung cấp Cloud) để cho phép Internet truy cập vào ứng dụng.",
  "Kube-apiserver": "Kube-apiserver là trung tâm điều khiển (não bộ) của cụm Kubernetes, tiếp nhận mọi lệnh từ người dùng.",
  "Kube-scheduler": "Kube-scheduler chịu trách nhiệm chọn Node (máy chủ) phù hợp nhất để chạy Pod mới dựa trên tài nguyên trống.",
  "API Server": "API Server là cổng giao tiếp duy nhất của Kubernetes, mọi thành phần khác đều phải gọi đến nó.",
  "Worker Node": "Worker Node là máy chủ cày cuốc, nơi các Container/Pod thực sự chạy.",
  "Swarm API": "Swarm API thuộc hệ sinh thái Docker Swarm, không liên quan đến Kubernetes.",
  "StatefulSet chạy nhanh hơn": "Sai, StatefulSet dùng cho các ứng dụng cần lưu trạng thái ổn định (như Database), không liên quan đến tốc độ.",
  "Deployment an toàn hơn": "Deployment phù hợp cho các ứng dụng Stateless (không lưu trạng thái) như Web Server.",
  "Deployment": "Deployment quản lý vòng đời của Pod và hỗ trợ các cơ chế như Rolling Update, Rollback.",
  "HelmChart": "Helm Chart đóng vai trò như một 'Trình quản lý gói' (Package Manager) của Kubernetes (giống apt, npm).",
  "ArgoCluster": "Khái niệm ArgoCluster không tồn tại chuẩn xác, ArgoCD mới là công cụ quản lý GitOps cho cluster.",
  "Chỉ chạy 1 Pod duy nhất": "ReplicaSet có thể chạy hàng trăm Pod, không bị giới hạn ở con số 1.",
  "Xóa Pod định kỳ": "ReplicaSet không xóa Pod định kỳ, nó chỉ đảm bảo duy trì đúng số lượng Pod đang chạy mọi lúc.",
  "Port 80 host map với 8080 container": "Lệnh chuẩn `docker run -p 8080:80` có nghĩa là map port 8080 của máy Host vào port 80 của Container, không phải ngược lại.",

  // CI/CD & DevOps
  "Blue Ocean": "Blue Ocean là giao diện UI thế hệ mới của Jenkins, giúp trực quan hóa Pipeline tốt hơn giao diện cổ điển.",
  "CI/CD": "CI/CD (Tích hợp liên tục / Giao hàng liên tục) là quy trình cốt lõi để tự động hóa việc build, test và deploy phần mềm.",
  "GitHub Actions": "GitHub Actions là công cụ CI/CD tích hợp sẵn trên nền tảng GitHub, dùng cấu hình YAML để chạy tự động.",
  "Jira": "Jira là công cụ quản lý tiến độ dự án, theo dõi lỗi (issue tracking) theo phương pháp Agile/Scrum.",
  "Sonarqube": "SonarQube là công cụ kiểm tra chất lượng mã nguồn liên tục (Code Quality & Security) tĩnh.",
  "Quản lý code": "Quản lý code (Version Control) là vai trò của các công cụ như Git, GitHub, GitLab, Bitbucket.",
  "Quản lý container": "Quản lý container là vai trò của các phần mềm như Docker Engine hoặc Kubernetes.",
  "Quản lý cấu hình": "Quản lý cấu hình (Configuration Management) là vai trò của Ansible, Chef, Puppet.",
  "Triển khai hạ tầng": "Triển khai hạ tầng (Infrastructure Provisioning) là công việc của Terraform, AWS CloudFormation.",
  "Monitor": "Monitoring dùng để giám sát sức khỏe máy chủ, CPU, RAM (ví dụ: Prometheus, Zabbix).",
  "Blue-Green": "Blue-Green deployment yêu cầu dựng sẵn môi trường giống hệt bản cũ, không update từ từ từng phần.",
  "Canary": "Canary deployment mới là chiến lược update từ từ (cho 10% user dùng thử trước rồi mới mở rộng).",
  "Waterfall": "Waterfall (Thác nước) là phương pháp phát triển phần mềm cổ điển, làm theo tuần tự từng bước, kém linh hoạt.",
  "V-Model": "V-Model là mô hình mở rộng của Waterfall, nhấn mạnh vào việc Test ứng với từng giai đoạn phát triển.",
  "Code Integration / Delivery": "CI/CD viết tắt của Continuous Integration / Continuous Delivery (hoặc Deployment).",
  "Continuous Inspection": "Đây là kiểm tra liên tục (thường áp dụng cho mã nguồn bằng SonarQube), không phải ý nghĩa chuẩn của CI.",
  "Control Integration": "Khái niệm này hoàn toàn tự bịa ra, không có trong thuật ngữ DevOps chuẩn.",
  "Jenkins": "Jenkins là công cụ CI/CD mã nguồn mở lâu đời, yêu cầu tự cài đặt và bảo trì máy chủ.",

  // Git
  "Xóa code": "Git không dùng để xóa code, mà để lưu lịch sử thay đổi để có thể khôi phục bất cứ lúc nào.",
  "Đổi tên repo": "Lệnh Git không có tác dụng đổi tên repo trên server (phải làm qua giao diện web).",
  "Chỉ tải code lên remote": "Lệnh `git push` thực hiện tải code lên remote, còn nhiều lệnh khác có chức năng khác.",
  "fetch dùng cho remote, pull cho local": "Sai, cả fetch và pull đều tải code từ remote về local. Khác biệt là pull sẽ tự động merge ngay lập tức.",
  "fetch tạo nhánh mới": "Sai, fetch chỉ cập nhật thông tin về các thay đổi trên remote, không tự ý tạo nhánh làm việc mới.",
  "Nhánh chứa lỗi": "Conflict (Xung đột) xảy ra khi 2 người cùng sửa 1 dòng code, không có nghĩa nhánh đó chứa lỗi (bug) logic.",
  "SVN": "SVN (Subversion) là hệ thống quản lý phiên bản tập trung cũ, ít dùng hơn Git (phân tán).",

  // IaC, Terraform & Ansible
  "Terraform": "Terraform là công cụ Infrastructure as Code (IaC) để tạo tự động hạ tầng đám mây qua file cấu hình.",
  "Ansible": "Ansible là công cụ quản lý cấu hình tự động, nổi bật với cơ chế Agentless (chỉ dùng SSH).",
  "Kiểm tra cú pháp": "Lệnh `terraform validate` dùng để kiểm tra lỗi cú pháp của file cấu hình, không thực thi thật.",
  "Tạo tài nguyên": "Lệnh `terraform apply` mới là lệnh thực sự ra lệnh cho nhà cung cấp đám mây tạo tài nguyên.",
  "Xóa cấu hình": "Lệnh `terraform destroy` dùng để xóa sạch hạ tầng vật lý/đám mây đã được tạo ra trước đó.",
  "Kiểm tra trạng thái mạng": "Terraform dùng để tạo cấu trúc mạng (VPC, Subnet), chứ không giám sát tốc độ mạng theo thời gian thực.",
  "HCL": "HCL (HashiCorp Configuration Language) là ngôn ngữ chuyên dụng để viết cấu hình cho Terraform.",
  "YAML": "YAML là ngôn ngữ cấu hình phổ biến dùng trong Kubernetes, Ansible, GitHub Actions, Docker Compose.",
  "JSON": "JSON là định dạng lưu trữ dữ liệu tiêu chuẩn cho các API và ứng dụng web.",

  // Monitoring, Logging & Networking
  "Thu thập logs": "Thu thập Logs là chức năng của các công cụ như Logstash, Fluentd, Promtail, Splunk.",
  "Vẽ biểu đồ": "Vẽ biểu đồ trực quan (Dashboard) là thế mạnh số 1 của Grafana.",
  "Vẽ Dashboard": "Grafana chuyên đọc dữ liệu từ Prometheus/Elasticsearch để vẽ Dashboard.",
  "Gauge đo lưu lượng mạng, Counter đo CPU": "Sai, Counter dùng để đếm các số liệu chỉ tăng (số request, số lỗi), Gauge dùng đo thông số có thể tăng giảm (CPU, RAM).",
  "Pie chart (Biểu đồ tròn)": "Biểu đồ tròn không thể hiện sự biến đổi dữ liệu theo trục thời gian (Time-series) - một yếu tố cực kỳ quan trọng trong giám sát hệ thống.",
  "Bảng chữ (Text)": "Text chỉ hiển thị số liệu chết ở thời điểm hiện tại, không cho Ops góc nhìn về xu hướng (trend) quá khứ.",
  "TCP Streaming": "Log thường được truyền qua HTTP/TCP/UDP nhưng thuật ngữ chuẩn trong ELK là Log Shippers (như Filebeat) gửi dạng JSON.",
  "Tầng 3 (Network)": "Tầng 3 (Network Layer) chịu trách nhiệm định tuyến IP (Router, IP Protocol).",
  "Tầng 2 (Data Link)": "Tầng 2 (Data Link Layer) hoạt động qua địa chỉ MAC (Switch Ethernet).",
  "80": "Port 80 là cổng mặc định của giao thức web HTTP không mã hóa.",
  "443": "Port 443 là cổng mặc định của giao thức web bảo mật HTTPS.",
  "8080": "Port 8080 thường dùng làm cổng mặc định cho các ứng dụng web backend (như Tomcat, Nodejs test).",
  "9090": "Port 9090 là cổng mặc định của công cụ giám sát Prometheus.",
  "9100": "Port 9100 là cổng mặc định của Node Exporter (tool để đọc chỉ số CPU/RAM của server).",

  // Others
  "Tốc độ mạng": "Các khái niệm DevOps cốt lõi thường giải quyết về tự động hóa và quản lý, không giải quyết tốc độ mạng vật lý.",
  "Thay thế Developer bằng AI": "DevOps không nhằm thay thế Dev bằng AI, mà giúp tối ưu luồng giao tiếp và gỡ bỏ rào cản giữa đội Dev và đội Ops.",
  "Gộp tất cả 1 khối": "Microservices là chia nhỏ phần mềm thành nhiều dịch vụ độc lập. Gộp tất cả thành 1 khối là đặc trưng của kiến trúc cũ (Monolithic).",
  "Monolithic dễ scale": "Sai hoàn toàn. Kiến trúc Monolithic rất khó mở rộng (scale) vì mỗi khi cần tăng tải 1 tính năng nhỏ, phải clone nguyên cục phần mềm khổng lồ.",
  "Bảo mật tài khoản": "Đây là chức năng của các dịch vụ IAM (Identity and Access Management) hoặc Keycloak, Azure AD.",
  "Tăng tốc SSH": "Không có công cụ DevOps nào sinh ra chỉ để 'tăng tốc SSH'. Ansible dùng SSH để thực thi nhưng bản chất là quản lý tự động hóa."
};

let fixCount = 0;

for (const setKey in quizSets) {
  quizSets[setKey].questions.forEach((q) => {
    if (q.wrongExplanations) {
      q.wrongExplanations.forEach((we, idx) => {
        if (we && we.includes('không phải là mục tiêu chính xác hoặc không mang chức năng được miêu tả')) {
          const wrongOpt = q.options[idx].trim();
          
          let specificExp = null;
          
          // Match full option text
          if (ultimateDictionary[wrongOpt]) {
            specificExp = ultimateDictionary[wrongOpt];
          } 
          else {
            // Try partial match
            for (const [key, val] of Object.entries(ultimateDictionary)) {
              if (wrongOpt.toLowerCase().includes(key.toLowerCase())) {
                specificExp = val;
                break;
              }
            }
          }
          
          if (specificExp) {
            q.wrongExplanations[idx] = "Thực tế, " + specificExp;
            fixCount++;
          } else {
            // Make the generic explanation much more natural!
            q.wrongExplanations[idx] = `Khái niệm "${wrongOpt}" không mang đặc điểm hoặc chức năng phù hợp với ngữ cảnh của câu hỏi này.`;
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
console.log(`Successfully replaced ${fixCount} generic options with deep technical explanations!`);
