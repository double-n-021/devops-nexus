const quizSets = {
  hki_2025_2026: {
    title: "Đề HKI 2025 - 2026",
    description: "Đề thi chính thức của học kỳ trước. Gồm 35 câu hỏi trắc nghiệm.",
    questions: [
      { question: "Lệnh nào dùng để khởi tạo một Git repository trong thư mục hiện tại?", options: ["git create", "git init", "git new", "git start"], correct: 1, explanation: "`git init` khởi tạo một Git repository mới.", wrongExplanations: ["Không hợp lệ", "", "Không hợp lệ", "Không hợp lệ"], referenceFile: "02_Git_GitHub.md", referenceSection: "Lệnh cơ bản", referenceSectionId: "lệnh-cơ-bản-essential-commands" },
      { question: "Lệnh nào dùng để push repository hiện tại lên remote `origin`?", options: ["git send origin master", "git upload origin main", "git push origin main", "git commit origin main"], correct: 2, explanation: "`git push <remote> <branch>`", wrongExplanations: ["Sai lệnh", "Sai lệnh", "", "Commit chỉ lưu local"], referenceFile: "02_Git_GitHub.md", referenceSection: "⭐ Các lệnh Remote quan trọng", referenceSectionId: "các-lệnh-remote-quan-trọng" },
      { question: "Tham số bắt buộc khi khai báo biến Terraform?", options: ["default", "type", "description", "Không có tham số nào bắt buộc"], correct: 3, explanation: "Chỉ cần tên biến, các thuộc tính kia là tuỳ chọn.", wrongExplanations: ["Tùy chọn", "Tùy chọn", "Tùy chọn", ""], referenceFile: "10_Terraform.md" },
      { question: "Lệnh xem trước tài nguyên sẽ được tạo trong Terraform?", options: ["terraform apply", "terraform plan", "terraform validate", "terraform show"], correct: 1, explanation: "`terraform plan` tạo execution plan.", wrongExplanations: ["Apply thực thi ngay", "", "Validate kiểm tra cú pháp", "Show in ra state hiện tại"], referenceFile: "10_Terraform.md" },
      { question: "Kiểu Primitive Type trong Terraform?", options: ["list", "map", "string", "object"], correct: 2, explanation: "string là Primitive. Các cái kia là Complex.", wrongExplanations: ["Complex type", "Complex type", "", "Complex type"], referenceFile: "10_Terraform.md" },
      { question: "Thành phần KHÔNG được xử lý khi chạy `terraform refresh`?", options: ["State file", "Output values", "Resource attributes", "Provider configuration"], correct: 3, explanation: "Provider config là tĩnh, không được cập nhật bởi lệnh refresh.", wrongExplanations: ["Được cập nhật", "Được cập nhật", "Được cập nhật", ""], referenceFile: "10_Terraform.md" },
      { question: "Câu nào KHÔNG đúng về GitHub Actions?", options: ["Định nghĩa bằng YAML", "Chứa nhiều jobs", "Jobs mặc định chạy tuần tự", "Chạy trên runner riêng"], correct: 2, explanation: "Mặc định chạy song song. Dùng needs để chạy tuần tự.", wrongExplanations: ["Đúng", "Đúng", "", "Đúng"], referenceFile: "06_GitHub_Actions.md" },
      { question: "Hệ điều hành KHÔNG được GitHub hỗ trợ cho hosted runner?", options: ["Ubuntu Linux", "Windows Server", "macOS", "CentOS"], correct: 3, explanation: "CentOS không nằm trong danh sách runner được cung cấp sẵn.", wrongExplanations: ["Được hỗ trợ", "Được hỗ trợ", "Được hỗ trợ", ""], referenceFile: "06_GitHub_Actions.md" },
      { question: "Mối quan tâm chính khi dùng Community Actions?", options: ["Chạy chậm", "Rủi ro bảo mật mã độc", "Không tương thích", "Phải trả phí"], correct: 1, explanation: "Code từ bên thứ 3 có thể chứa mã độc.", wrongExplanations: ["Không chậm", "", "Hoàn toàn tương thích", "Thường miễn phí"], referenceFile: "06_GitHub_Actions.md" },
      { question: "Công việc đơn lẻ trong Jenkins gọi là gì?", options: ["Pipeline", "Stage", "Job", "Node"], correct: 2, explanation: "Job là đơn vị cơ bản đại diện cho một tác vụ.", wrongExplanations: ["Pipeline chứa nhiều stages", "Stage chứa steps", "", "Node là môi trường chạy"], referenceFile: "05_Jenkins_CICD.md" },
      { question: "Pipeline có cách viết giống Freestyle Job?", options: ["Declarative Pipeline", "Scripted Pipeline", "Multibranch Pipeline", "Blue Ocean"], correct: 0, explanation: "Declarative Pipeline có cấu trúc rõ ràng dạng block.", wrongExplanations: ["", "Dùng code Groovy tự do", "Dành cho quét nhánh", "Là UI"], referenceFile: "05_Jenkins_CICD.md" },
      { question: "Loại Job có sẵn trong Jenkins?", options: ["Freestyle project", "Docker Pipeline", "Kubernetes Job", "Terraform Job"], correct: 0, explanation: "Freestyle là mặc định. Các cái kia cần plugin.", wrongExplanations: ["", "Cần plugin", "Cần plugin", "Cần plugin"], referenceFile: "05_Jenkins_CICD.md" },
      { question: "EC2 tính phí theo giờ không cam kết?", options: ["Reserved Instances", "On-Demand Instances", "Dedicated Hosts", "Savings Plans"], correct: 1, explanation: "On-Demand tính phí theo giờ, linh hoạt.", wrongExplanations: ["Cần cam kết 1-3 năm", "", "Thuê trọn server vật lý", "Cần cam kết"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Dịch vụ AWS triển khai CSDL quan hệ?", options: ["Amazon S3", "Amazon RDS", "Amazon CloudFront", "Amazon SQS"], correct: 1, explanation: "RDS quản lý DB quan hệ.", wrongExplanations: ["Lưu trữ object", "", "Mạng CDN", "Hàng đợi Message"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Từ chối quyền truy cập IP cụ thể trong AWS?", options: ["Security Group với Deny Rule", "Network ACL với Deny Rule", "IAM Policy", "Route Table"], correct: 1, explanation: "NACL hỗ trợ Deny rule, SG chỉ có Allow.", wrongExplanations: ["SG không có Deny", "", "Quản lý quyền API", "Quản lý định tuyến"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Lệnh tải đối tượng lên S3?", options: ["aws s3 cp file.txt s3://my-bucket/", "aws ec2 upload", "aws rds put", "aws s3 mount"], correct: 0, explanation: "aws s3 cp dùng để copy file lên bucket.", wrongExplanations: ["", "Lệnh sai", "Lệnh sai", "Lệnh sai"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Cloud hỗ trợ AWS kết hợp data center tại chỗ?", options: ["Public Cloud", "Private Cloud", "Hybrid Cloud", "Community Cloud"], correct: 2, explanation: "Hybrid kết hợp On-prem và Public Cloud.", wrongExplanations: ["Thuần túy cloud", "Thuần túy nội bộ", "", "Dành cho cộng đồng"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Load Balancer Layer 4 trên AWS?", options: ["ALB", "NLB", "CLB", "GWLB"], correct: 1, explanation: "NLB hoạt động Layer 4 TCP/UDP.", wrongExplanations: ["ALB là Layer 7", "", "Classic cũ", "Gateway LB định tuyến bảo mật"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Liên kết tài khoản thanh toán và tài nguyên Azure?", options: ["Resource Group", "Subscription", "Management Group", "Azure AD"], correct: 1, explanation: "Subscription chứa thông tin thanh toán.", wrongExplanations: ["Thư mục ảo", "", "Nhóm các Sub", "Quản lý user"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Mục đích của Docker Registry?", options: ["Chạy container", "Lưu trữ và phân phối Docker Images", "Quản lý mạng", "Tạo Dockerfile"], correct: 1, explanation: "Nơi lưu trữ Docker Images như DockerHub.", wrongExplanations: ["Docker engine chạy container", "", "Docker network", "Lập trình viên viết"], referenceFile: "03_Docker_Swarm.md" },
      { question: "Cách dùng Multi-stage build?", options: ["Nhiều file Dockerfile", "Nhiều lệnh FROM trong 1 Dockerfile", "docker-compose", "docker squash"], correct: 1, explanation: "Nhiều FROM giúp build image sạch sẽ nhẹ nhàng.", wrongExplanations: ["Rườm rà script", "", "Chạy nhiều container", "Nén layer"], referenceFile: "03_Docker_Swarm.md" },
      { question: "Lệnh xác định vị trí volume trên host?", options: ["docker volume ls", "docker volume inspect <volume_name>", "docker volume find", "docker volume path"], correct: 1, explanation: "inspect trả JSON chứa thuộc tính Mountpoint.", wrongExplanations: ["Chỉ liệt kê", "", "Lệnh sai", "Lệnh sai"], referenceFile: "03_Docker_Swarm.md" },
      { question: "Service cho phép Pod nội bộ truy cập Pod khác?", options: ["NodePort", "LoadBalancer", "ClusterIP", "ExternalName"], correct: 2, explanation: "ClusterIP chỉ có thể truy cập nội bộ trong cluster.", wrongExplanations: ["Mở port ra node", "Tạo LB của cloud", "", "Map ra ngoài DNS"], referenceFile: "04_Kubernetes.md" },
      { question: "Service mở port trên mỗi Node cho truy cập từ bên ngoài?", options: ["ClusterIP", "NodePort", "Ingress", "Headless"], correct: 1, explanation: "NodePort mở 1 port vật lý trên tất cả nodes.", wrongExplanations: ["Chỉ nội bộ", "", "Object L7 HTTP", "Không cấp IP"], referenceFile: "04_Kubernetes.md" },
      { question: "Điều gì xảy ra khi chưa cài CNI Plugin K8s?", options: ["Bình thường", "Pod trạng thái Pending/NotReady", "Chỉ ảnh hưởng Worker", "Tự cài"], correct: 1, explanation: "Không có CNI Pod sẽ không có stack mạng và NotReady.", wrongExplanations: ["Sẽ lỗi", "", "Ảnh hưởng toàn bộ", "Admin phải cài"], referenceFile: "04_Kubernetes.md" },
      { question: "Đối tượng K8s quản lý giao tiếp giữa Pods?", options: ["ConfigMap", "Service", "PersistentVolume", "Secret"], correct: 1, explanation: "Service cung cấp điểm truy cập mạng tĩnh cho Pod.", wrongExplanations: ["Chứa cấu hình", "", "Chứa dữ liệu", "Chứa bảo mật"], referenceFile: "04_Kubernetes.md" },
      { question: "Nguyên tắc cốt lõi GitOps?", options: ["Sửa trực tiếp server", "Git là single source of truth", "Chỉ dùng cho container", "Phải dùng Jenkins"], correct: 1, explanation: "Git chứa cấu hình chuẩn xác duy nhất của hệ thống.", wrongExplanations: ["Chống chỉ định", "", "Dùng cho cả VMs, infra", "Không phụ thuộc công cụ CI"], referenceFile: "09_ArgoCD_GitOps.md" },
      { question: "Thành phần ArgoCD monitor Git repo?", options: ["Application Controller", "API Server", "Repo Server", "Redis Cache"], correct: 0, explanation: "Application Controller so sánh state cluster và git.", wrongExplanations: ["", "Nhận request", "Clone và build git", "Cache"], referenceFile: "09_ArgoCD_GitOps.md" },
      { question: "Declarative Configuration là gì?", options: ["Mô tả từng bước", "Mô tả trạng thái mong muốn", "Bảo mật", "Áp dụng 1 lần"], correct: 1, explanation: "Khai báo WHAT, thay vì HOW.", wrongExplanations: ["Imperative", "", "Không liên quan", "Áp dụng liên tục"], referenceFile: "10_Terraform.md" },
      { question: "Ansible dùng để làm gì?", options: ["Monitoring", "Quản lý cấu hình, automation", "Xây Docker Image", "Quản lý code"], correct: 1, explanation: "Configuration management & Automation.", wrongExplanations: ["Prometheus", "", "Dockerfile", "Git"], referenceFile: "08_Ansible.md" },
      { question: "Ansible viết bằng ngôn ngữ nào?", options: ["Ruby", "Go", "Python", "Java"], correct: 2, explanation: "Viết và chạy bằng Python.", wrongExplanations: ["Chef", "Terraform", "", "Jenkins"], referenceFile: "08_Ansible.md" },
      { question: "Playbook trong Ansible?", options: ["Danh sách máy", "File YAML định nghĩa tasks", "Plugin", "Web UI"], correct: 1, explanation: "Playbook định nghĩa các hành động (tasks) bằng YAML.", wrongExplanations: ["Inventory", "", "Module", "AWX"], referenceFile: "08_Ansible.md" },
      { question: "Lệnh kiểm tra phiên bản Ansible?", options: ["ansible -v", "ansible --version", "ansible version", "ansible check"], correct: 1, explanation: "`ansible --version` in thông tin bản cài đặt.", wrongExplanations: ["Lệnh chạy verbose", "", "Lỗi", "Lỗi"], referenceFile: "08_Ansible.md" },
      { question: "Khái niệm Prometheus?", options: ["Quản lý container", "Hệ thống monitoring Pull model", "CI/CD", "Quản lý cấu hình"], correct: 1, explanation: "Hệ thống giám sát lấy dữ liệu chủ động (pull metrics).", wrongExplanations: ["K8s", "", "Jenkins", "Ansible"], referenceFile: "11_Monitoring_Prometheus_Grafana.md" },
      { question: "Tại sao cần Exporter trong Prometheus?", options: ["Mã hóa", "Chuyển format metrics sang Prometheus format", "Gửi email", "Lưu trữ"], correct: 1, explanation: "Nó dịch dữ liệu ứng dụng sang định dạng Prometheus đọc được.", wrongExplanations: ["TLS", "", "AlertManager", "Thanos"], referenceFile: "11_Monitoring_Prometheus_Grafana.md" }
    ]
  },
  
  on_tap_1: {
    title: "Đề Ôn Tập 1 (Chuyên Sâu)",
    description: "Bộ đề ôn tập 35 câu hỏi thực tế với kiến thức chuyên sâu.",
    questions: [
      { question: "Mô hình văn hóa CAMS trong DevOps?", options: ["Culture, Automation, Measurement, Sharing", "Continuous, Agile, Monitoring, Security", "Collaboration, Automation, Monitoring, Scalability", "Coding, Automation, Management, Support"], correct: 0, explanation: "CAMS là 4 trụ cột văn hóa của DevOps.", wrongExplanations: ["Sai", "", "Sai", "Sai"], referenceFile: "01_DevOps_Introduction.md" },
      { question: "Trạng thái 'Detached HEAD' trong Git xảy ra khi nào?", options: ["Khi xóa nhánh master", "Khi checkout trực tiếp vào một commit thay vì một nhánh", "Khi push bị lỗi conflict", "Khi clone repo trống"], correct: 1, explanation: "Checkout 1 mã commit hash sẽ tách bạn khỏi đỉnh nhánh.", wrongExplanations: ["Sẽ lỗi nhánh", "", "Ra merge conflict", "Không có commit"], referenceFile: "02_Git_GitHub.md" },
      { question: "Lệnh tạo và chuyển sang nhánh mới trong Git?", options: ["git switch new-branch", "git branch new-branch", "git checkout -b new-branch", "git move new-branch"], correct: 2, explanation: "`checkout -b` tạo và nhảy sang nhánh mới ngay lập tức.", wrongExplanations: ["Lệnh switch thiếu cờ -c", "Chỉ tạo không chuyển", "", "Lệnh sai"], referenceFile: "02_Git_GitHub.md" },
      { question: "Tùy chọn -v trong lệnh 'docker run -v /host:/container' có tác dụng?", options: ["Hiển thị log verbose", "Mount thư mục host vào container (Volume)", "Khai báo version image", "Xác thực mạng ảo (VLAN)"], correct: 1, explanation: "Tùy chọn -v dùng để bind mount volume.", wrongExplanations: ["Không phải verbose", "", "Dùng :tag trên image", "Mạng dùng -network"], referenceFile: "03_Docker_Swarm.md" },
      { question: "Lệnh 'docker rmi' dùng để làm gì?", options: ["Xóa container đang chạy", "Xóa toàn bộ mạng Docker", "Xóa Image", "Khởi động lại Docker daemon"], correct: 2, explanation: "Remove Image (rmi) dùng để xóa file ảnh.", wrongExplanations: ["Lệnh rm", "Lệnh network rm", "", "systemctl restart docker"], referenceFile: "03_Docker_Swarm.md" },
      { question: "Trong K8s, Ingress controller hoạt động ở tầng nào của mô hình OSI?", options: ["Tầng 3 (Network)", "Tầng 4 (Transport)", "Tầng 7 (Application)", "Tầng 2 (Data Link)"], correct: 2, explanation: "Ingress xử lý HTTP/HTTPS routing, thuộc Layer 7.", wrongExplanations: ["Routing IP", "TCP/UDP như NodePort", "", "Switch/MAC"], referenceFile: "04_Kubernetes.md" },
      { question: "Lệnh 'kubectl get pods -n kube-system' có ý nghĩa gì?", options: ["Xóa tất cả pods ở hệ thống", "Lấy danh sách pods trong namespace kube-system", "Tạo namespace mới", "Xem log của hệ thống"], correct: 1, explanation: "Cờ -n chỉ định namespace cụ thể để thao tác.", wrongExplanations: ["get là đọc, không xóa", "", "Lệnh là create ns", "Lệnh là logs"], referenceFile: "04_Kubernetes.md" },
      { question: "K8s Deployment khác K8s Pod ở điểm chính nào?", options: ["Pod có thể tự phục hồi, Deployment thì không", "Deployment quản lý Replicas và Rollout update cho Pods", "Deployment chỉ chạy được 1 container", "Pod là mạng, Deployment là tính toán"], correct: 1, explanation: "Deployment cung cấp cơ chế quản lý vòng đời, scale và update cho các Pods.", wrongExplanations: ["Ngược lại", "", "Pod chạy được nhiều container", "Cả 2 là compute resource"], referenceFile: "04_Kubernetes.md" },
      { question: "Jenkins 'Master' Node chịu trách nhiệm chính gì?", options: ["Chạy tất cả các build job", "Lưu source code của lập trình viên", "Phân phối công việc và quản lý UI", "Biên dịch mã C++"], correct: 2, explanation: "Master chỉ nên điều phối và giữ trạng thái, Agents mới là người chạy job.", wrongExplanations: ["Nên giao cho Agent", "Đó là Git Server", "", "Do agent chạy trình biên dịch"], referenceFile: "05_Jenkins_CICD.md" },
      { question: "Plugin nào bắt buộc phải có để sử dụng Declarative Pipeline?", options: ["Docker Pipeline", "Git Plugin", "Pipeline Plugin", "Blue Ocean"], correct: 2, explanation: "Pipeline plugin là lõi hỗ trợ chức năng as code trong Jenkins.", wrongExplanations: ["Tùy chọn", "Tùy chọn", "", "UI tùy chọn"], referenceFile: "05_Jenkins_CICD.md" },
      { question: "Trong Jenkinsfile, khối lệnh 'post' dùng làm gì?", options: ["Chạy cấu hình trước khi build", "Thực thi hành động sau khi pipeline/stage kết thúc (như gửi mail)", "Xóa node", "Đẩy code lên Production"], correct: 1, explanation: "Post block cho phép chạy dọn dẹp hoặc thông báo khi success/failure.", wrongExplanations: ["Pre-build", "", "Không quản lý node", "Deploy phải code riêng"], referenceFile: "05_Jenkins_CICD.md" },
      { question: "File cấu hình Workflow của GitHub Actions có đuôi là gì?", options: [".yaml hoặc .yml", ".json", ".xml", ".groovy"], correct: 0, explanation: "Sử dụng định dạng YAML cho cấu hình workflow.", wrongExplanations: ["", "Cú pháp cũ", "Cú pháp Java cũ", "Dành cho Jenkins"], referenceFile: "06_GitHub_Actions.md" },
      { question: "Sự kiện (trigger) 'schedule' trong GitHub Actions dùng cú pháp gì?", options: ["RegEx", "Cron syntax", "XML Time", "Bash alias"], correct: 1, explanation: "Dùng chuẩn Cron của POSIX để thiết lập hẹn giờ (VD: `0 0 * * *`).", wrongExplanations: ["So khớp chuỗi", "", "Không có chuẩn này", "Lệnh shell"], referenceFile: "06_GitHub_Actions.md" },
      { question: "GitHub 'Secrets' dùng để làm gì?", options: ["Chứa mã nguồn bí mật", "Ẩn repository khỏi công chúng", "Lưu trữ các biến nhạy cảm (API Keys, Passwords) an toàn", "Mã hóa toàn bộ máy chủ"], correct: 2, explanation: "Tránh lộ key lên source code, action sẽ inject secret khi chạy.", wrongExplanations: ["Private repo", "Private repo", "", "Không liên quan"], referenceFile: "06_GitHub_Actions.md" },
      { question: "Amazon S3 thuộc loại dịch vụ lưu trữ nào?", options: ["Block Storage", "File Storage", "Object Storage", "Database Storage"], correct: 2, explanation: "S3 là Object Storage (lưu trữ theo dạng object với metadata/key).", wrongExplanations: ["Là EBS", "Là EFS", "", "Là RDS/DynamoDB"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Dịch vụ cấp quyền truy cập an toàn trong AWS?", options: ["AWS WAF", "Amazon VPC", "AWS IAM", "AWS Shield"], correct: 2, explanation: "Identity and Access Management quản lý user, role, policy.", wrongExplanations: ["Chống tấn công web", "Mạng ảo", "", "Chống DDoS"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Azure DevOps: Dịch vụ dùng để test phần mềm tự động/thủ công?", options: ["Azure Boards", "Azure Test Plans", "Azure Artifacts", "Azure Repos"], correct: 1, explanation: "Test Plans tạo kịch bản và theo dõi kết quả kiểm thử.", wrongExplanations: ["Quản lý dự án Agile", "", "Lưu trữ package/thư viện", "Lưu source code"], referenceFile: "07_Azure_DevOps.md" },
      { question: "Terraform sử dụng ngôn ngữ gì để viết cấu hình?", options: ["YAML", "JSON thuần", "HCL (HashiCorp Configuration Language)", "Python"], correct: 2, explanation: "HCL là ngôn ngữ đặc tả riêng do HashiCorp thiết kế.", wrongExplanations: ["Dùng cho Ansible/K8s", "HCL có thể dịch ra JSON nhưng viết bằng HCL", "", "Dùng viết script logic"], referenceFile: "10_Terraform.md" },
      { question: "Lệnh 'terraform destroy' có rủi ro gì?", options: ["Xóa file terraform.tfstate khỏi máy tính", "Xóa hoàn toàn các tài nguyên vật lý/ảo đã tạo trên Cloud", "Gỡ cài đặt Terraform", "Đóng băng tài khoản AWS"], correct: 1, explanation: "Lệnh phá hủy hạ tầng dựa vào trạng thái đang có. Rất nguy hiểm trên Prod.", wrongExplanations: ["State được cập nhật rỗng", "", "Lệnh vô hại", "Không can thiệp billing account"], referenceFile: "10_Terraform.md" },
      { question: "Đâu là một module Terraform hợp lệ?", options: ["Một folder chứa ít nhất 1 file .tf", "Một đoạn Bash script", "Một container Docker", "Một plugin provider"], correct: 0, explanation: "Trong Terraform, mọi thư mục chứa file .tf đều có thể coi là 1 module.", wrongExplanations: ["", "Không liên quan", "Không liên quan", "Plugin là mã nhị phân Go"], referenceFile: "10_Terraform.md" },
      { question: "Ansible hoạt động theo cơ chế Push hay Pull model?", options: ["Pull model", "Push model", "Không có model", "Cả hai tùy chọn bằng nhau"], correct: 1, explanation: "Máy điều khiển (Control node) chủ động 'đẩy' cấu hình qua SSH tới các node con (Push).", wrongExplanations: ["Giống Chef/Puppet", "", "Bắt buộc có model", "Push là mặc định gốc"], referenceFile: "08_Ansible.md" },
      { question: "Khi chạy Playbook nhiều lần, trạng thái hạ tầng không đổi thêm gọi là đặc tính gì?", options: ["Immutable", "Idempotency", "Declarative", "Stateless"], correct: 1, explanation: "Idempotent (Tính lũy đẳng) đảm bảo chạy n lần cũng giống kết quả 1 lần nếu đã đạt state.", wrongExplanations: ["Không thể sửa đổi", "", "Khai báo mục tiêu", "Không lưu trạng thái"], referenceFile: "08_Ansible.md" },
      { question: "Thư mục nào trong Ansible Role chứa các khai báo biến mặc định?", options: ["tasks/", "handlers/", "defaults/", "vars/"], correct: 2, explanation: "defaults/ chứa các biến có mức ưu tiên thấp nhất, dễ bị override.", wrongExplanations: ["Chứa lệnh thực thi", "Chứa lệnh phản hồi", "", "Chứa biến ưu tiên cao"], referenceFile: "08_Ansible.md" },
      { question: "GitOps ưu việt hơn CI/CD truyền thống ở điểm nào?", options: ["Tốc độ build mã nguồn nhanh hơn 50%", "Sử dụng Git làm Single Source of Truth cho Infra và tự động đồng bộ chống drift", "Không cần viết code test", "Miễn phí công cụ"], correct: 1, explanation: "Mọi thay đổi hạ tầng đều phải qua Git, và cluster tự fetch về đồng bộ.", wrongExplanations: ["Không liên quan thời gian compile", "", "Vẫn phải có CI test code", "Công cụ có thể tính phí"], referenceFile: "09_ArgoCD_GitOps.md" },
      { question: "ArgoCD thuộc loại công cụ nào?", options: ["Continuous Integration (CI)", "Continuous Delivery (CD) Agent cho K8s", "Môi trường lập trình (IDE)", "Cơ sở dữ liệu NoSQL"], correct: 1, explanation: "ArgoCD chuyên để release (CD) các cấu hình yaml vào K8s cluster theo GitOps.", wrongExplanations: ["Không nhận build code", "", "Không phải Editor", "Lưu state tạm thời bằng Redis"], referenceFile: "09_ArgoCD_GitOps.md" },
      { question: "Loại Database mà Prometheus sử dụng gọi là gì?", options: ["RDBMS", "DocumentDB", "Time-Series Database (TSDB)", "Graph Database"], correct: 2, explanation: "Chuỗi thời gian (TSDB) tối ưu cho việc lưu các metric đi kèm timestamp.", wrongExplanations: ["MySQL/Postgres", "MongoDB", "", "Neo4j"], referenceFile: "11_Monitoring_Prometheus_Grafana.md" },
      { question: "Metric Type 'Gauge' khác 'Counter' như thế nào?", options: ["Gauge đo lưu lượng mạng, Counter đo CPU", "Gauge có thể tăng hoặc giảm, Counter chỉ có thể tăng", "Gauge chỉ dùng cho Linux, Counter dùng cho Windows", "Cả 2 là một"], correct: 1, explanation: "Ví dụ RAM, CPU usage lên xuống liên tục dùng Gauge. Đếm số request dùng Counter.", wrongExplanations: ["Sai chức năng", "", "Dùng chéo nền tảng", "Khác biệt rõ rệt"], referenceFile: "11_Monitoring_Prometheus_Grafana.md" },
      { question: "Công cụ chính để hiển thị biểu đồ đẹp mắt từ dữ liệu Prometheus là gì?", options: ["Kibana", "Grafana", "Zabbix", "Tableau"], correct: 1, explanation: "Grafana là công cụ Visualization mạnh nhất kết hợp cực tốt với Prometheus.", wrongExplanations: ["Dùng với Elasticsearch", "", "Hệ thống độc lập cũ", "BI tool doanh nghiệp"], referenceFile: "11_Monitoring_Prometheus_Grafana.md" },
      { question: "Nguyên lý 'Infrastructure as Code' (IaC) mang lại lợi ích gì?", options: ["Thay thế Developer bằng AI", "Giảm thiểu lỗi thao tác tay (human error) và tái sử dụng môi trường dễ dàng", "Không cần máy chủ vật lý nữa", "Loại bỏ hoàn toàn chi phí Cloud"], correct: 1, explanation: "Dùng code để tạo server giúp loại trừ lỗi do thao tác chuột và dễ version control.", wrongExplanations: ["Sai", "", "Vẫn cần server nền", "Vẫn trả tiền cloud"], referenceFile: "10_Terraform.md" },
      { question: "Thành phần 'Node' trong Kubernetes đại diện cho điều gì?", options: ["Một container đang chạy", "Một máy chủ (ảo hoặc vật lý) đóng vai trò Worker hoặc Master", "Mạng lưu trữ chung", "Một file cấu hình YAML"], correct: 1, explanation: "Node là tài nguyên phần cứng (server) cung cấp CPU và RAM cho Cluster.", wrongExplanations: ["Đó là Pod", "", "Đó là Volume/SAN", "Đó là Manifest"], referenceFile: "04_Kubernetes.md" },
      { question: "Quá trình CI (Continuous Integration) đòi hỏi Developer làm gì thường xuyên?", options: ["Triển khai ứng dụng lên Production 10 lần/ngày", "Commit và push code thay đổi lên branch chung nhiều lần trong ngày", "Tự viết Database mới", "Thiết lập tường lửa"], correct: 1, explanation: "Tích hợp liên tục đòi hỏi việc ghép code thường xuyên để phát hiện conflict và lỗi sớm.", wrongExplanations: ["Đó là CD", "", "Code logic thôi", "Việc của SysAdmin"], referenceFile: "05_Jenkins_CICD.md" },
      { question: "Khi dùng AWS S3, tên Bucket phải tuân thủ quy tắc nào quan trọng nhất?", options: ["Không quá 5 ký tự", "Độc nhất trên toàn cầu (Globally Unique)", "Chứa ký tự hoa", "Bắt buộc có tiền tố 'aws-'"], correct: 1, explanation: "Tên S3 Bucket chia sẻ chung một namespace toàn cầu cho tất cả mọi người dùng AWS.", wrongExplanations: ["Tối đa 63", "", "Chỉ chữ thường/số/-", "Không có quy tắc này"], referenceFile: "12_Cloud_AWS_Azure.md" },
      { question: "Trong Terraform file, block 'resource' dùng để làm gì?", options: ["Khai báo biến môi trường", "Khai báo Cloud Provider (AWS, GCP...)", "Khởi tạo một tài nguyên cụ thể (VD: 1 máy chủ EC2, 1 Bucket)", "Lưu trữ state"], correct: 2, explanation: "Block resource định nghĩa thành phần hạ tầng thực thể sẽ được tạo ra.", wrongExplanations: ["Block variable", "Block provider", "", "File .tfstate"], referenceFile: "10_Terraform.md" },
      { question: "Docker Compose được sử dụng tối ưu nhất trong trường hợp nào?", options: ["Chạy K8s Production", "Khởi chạy cục bộ một dự án gồm nhiều container (VD: Web + DB) chỉ bằng 1 lệnh", "Thay thế hoàn toàn Jenkins", "Quét lỗ hổng bảo mật image"], correct: 1, explanation: "Compose rất mạnh mẽ ở môi trường Dev/Test khi cần dựng stack đa service.", wrongExplanations: ["Prod nên dùng K8s", "", "Không liên quan CI", "Dùng tool quét riêng (Trivy)"], referenceFile: "03_Docker_Swarm.md" },
      { question: "DevOps là sự kết hợp của 3 yếu tố nào?", options: ["Tiền bạc, Thời gian, Máy móc", "Con người (Culture), Quy trình (Processes) và Công cụ (Tools)", "Code, Test, Deploy", "Windows, Linux, macOS"], correct: 1, explanation: "DevOps không chỉ là tool, mà là văn hóa kết nối giữa người, quy trình làm việc và công cụ.", wrongExplanations: ["Sai", "", "Đó là Pipeline", "Hệ điều hành"], referenceFile: "01_DevOps_Introduction.md" }
    ]
  },

  on_tap_2: {
    title: "Đề Ôn Tập 2 (Mở Rộng)",
    description: "Bộ đề ôn tập số 2 với 35 câu hỏi bao phủ 12 chủ đề DevOps.",
    questions: [
      {
            "question": "CALMS trong DevOps là viết tắt của gì?",
            "options": [
                  "Culture, Automation, Lean, Measurement, Sharing",
                  "Code, Agile, Linux, Monitor, System",
                  "Cloud, API, Logs, Metrics, Security",
                  "Continuous, Local, Master, Slave"
            ],
            "correct": 0,
            "explanation": "Khung đo lường DevOps chuẩn là CALMS.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Mục tiêu chính của Continuous Integration (CI) là gì?",
            "options": [
                  "Tự động deploy lên Prod",
                  "Tích hợp code thường xuyên và tự động test",
                  "Theo dõi logs",
                  "Quản lý server"
            ],
            "correct": 1,
            "explanation": "CI giúp phát hiện lỗi sớm bằng cách build & test tự động.",
            "wrongExplanations": [
                  "Đó là CD",
                  "",
                  "Đó là Monitoring",
                  "Đó là Config Mgmt"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Trong Git, lệnh `git fetch` khác `git pull` ở điểm nào?",
            "options": [
                  "fetch tải về nhưng không merge, pull tải về và merge",
                  "fetch dùng cho remote, pull cho local",
                  "fetch tạo nhánh mới",
                  "Giống hệt nhau"
            ],
            "correct": 0,
            "explanation": "Pull = Fetch + Merge.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Làm thế nào để gộp nhiều commit lại thành 1 commit gọn gàng trong Git?",
            "options": [
                  "git merge",
                  "git rebase -i (Interactive Rebase)",
                  "git cherry-pick",
                  "git revert"
            ],
            "correct": 1,
            "explanation": "Interactive rebase cho phép squash các commit.",
            "wrongExplanations": [
                  "Chỉ gộp nhánh",
                  "",
                  "Chỉ lấy 1 commit",
                  "Tạo commit đảo ngược"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Lệnh `git clone` thực hiện thao tác gì?",
            "options": [
                  "Khởi tạo repo mới",
                  "Tạo bản sao của remote repo xuống máy local",
                  "Xóa repo",
                  "Đổi tên repo"
            ],
            "correct": 1,
            "explanation": "Clone sao chép toàn bộ repo từ server.",
            "wrongExplanations": [
                  "Lệnh init",
                  "",
                  "Không có lệnh xóa",
                  "Không đổi tên"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Tùy chọn `-p 8080:80` trong `docker run` có ý nghĩa gì?",
            "options": [
                  "Port 80 host map với 8080 container",
                  "Port 8080 host map với 80 container",
                  "Gán IP",
                  "Chạy 8080 container"
            ],
            "correct": 1,
            "explanation": "Cú pháp là -p <host_port>:<container_port>.",
            "wrongExplanations": [
                  "Ngược",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Lớp (layer) nào trong Docker image là Read-Write (có thể ghi)?",
            "options": [
                  "Tất cả các lớp",
                  "Không có lớp nào",
                  "Lớp trên cùng (Container layer)",
                  "Lớp Base image"
            ],
            "correct": 2,
            "explanation": "Chỉ có layer trên cùng khi container chạy là R/W.",
            "wrongExplanations": [
                  "Image layers là Read-Only",
                  "Sai",
                  "",
                  "Base là R/O"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Thành phần nào quản lý cluster trong Docker Swarm?",
            "options": [
                  "Worker Node",
                  "Manager Node",
                  "Swarm API",
                  "Docker Hub"
            ],
            "correct": 1,
            "explanation": "Manager node điều phối tasks.",
            "wrongExplanations": [
                  "Chạy task",
                  "",
                  "Giao tiếp",
                  "Lưu trữ ảnh"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Thành phần nào của Kubernetes Master Node lưu trữ trạng thái của toàn bộ cluster?",
            "options": [
                  "Kube-apiserver",
                  "Kube-scheduler",
                  "Kube-controller-manager",
                  "etcd"
            ],
            "correct": 3,
            "explanation": "etcd là Key-Value store lưu cấu hình và state.",
            "wrongExplanations": [
                  "Nhận request",
                  "Lập lịch pod",
                  "Điều khiển state",
                  ""
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Kubelet trong Kubernetes có nhiệm vụ gì?",
            "options": [
                  "Lưu trữ data",
                  "Lập lịch Pod",
                  "Đảm bảo containers trong Pod đang hoạt động trên Node",
                  "Điều khiển load balancer"
            ],
            "correct": 2,
            "explanation": "Kubelet là agent chính trên mỗi node.",
            "wrongExplanations": [
                  "etcd làm",
                  "Scheduler làm",
                  "",
                  "Cloud Controller làm"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "K8s Namespace dùng để làm gì?",
            "options": [
                  "Cách ly mạng hoàn toàn",
                  "Phân chia tài nguyên cluster thành nhiều không gian ảo",
                  "Quản lý DNS",
                  "Cài đặt plugin"
            ],
            "correct": 1,
            "explanation": "Namespace cung cấp scope riêng cho tài nguyên.",
            "wrongExplanations": [
                  "Vẫn có thể thông nhau",
                  "",
                  "CoreDNS",
                  "Sai"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Jenkins Plugin nào giúp quản lý thông tin đăng nhập an toàn?",
            "options": [
                  "Blue Ocean",
                  "Credentials Binding Plugin",
                  "Git Plugin",
                  "Maven Plugin"
            ],
            "correct": 1,
            "explanation": "Credentials plugin quản lý secret, token, password.",
            "wrongExplanations": [
                  "Làm đẹp UI",
                  "",
                  "Kéo code",
                  "Build Java"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Biến môi trường mặc định nào của Jenkins chứa số thứ tự của bản build?",
            "options": [
                  "BUILD_ID",
                  "BUILD_NUMBER",
                  "JENKINS_URL",
                  "JOB_NAME"
            ],
            "correct": 1,
            "explanation": "BUILD_NUMBER cung cấp ID tăng dần của build.",
            "wrongExplanations": [
                  "Timestamp",
                  "",
                  "URL server",
                  "Tên job"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Từ khóa nào trong GitHub Actions dùng để chỉ định OS cho runner?",
            "options": [
                  "runs-on",
                  "os",
                  "machine",
                  "container"
            ],
            "correct": 0,
            "explanation": "runs-on: ubuntu-latest là cú pháp chuẩn.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "GitHub Actions Artifacts dùng để làm gì?",
            "options": [
                  "Lưu cache NPM",
                  "Chia sẻ dữ liệu giữa các jobs hoặc lưu lại sau khi kết thúc",
                  "Chạy Docker",
                  "Xóa repo"
            ],
            "correct": 1,
            "explanation": "Artifacts lưu trữ output của build.",
            "wrongExplanations": [
                  "Dùng cache action",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "Azure Pipelines hỗ trợ CI/CD cho các nền tảng nào?",
            "options": [
                  "Chỉ Windows",
                  "Chỉ Linux",
                  "Chỉ Azure Cloud",
                  "Đa nền tảng (Win, Linux, Mac, AWS, GCP)"
            ],
            "correct": 3,
            "explanation": "Azure Pipelines là dịch vụ agnostic.",
            "wrongExplanations": [
                  "",
                  "",
                  "",
                  "Hỗ trợ rộng"
            ],
            "referenceFile": "07_Azure_DevOps.md"
      },
      {
            "question": "Trong Azure Board, 'Sprint' được sử dụng trong phương pháp quản lý nào?",
            "options": [
                  "Waterfall",
                  "Agile/Scrum",
                  "V-Model",
                  "Kanban nguyên thủy"
            ],
            "correct": 1,
            "explanation": "Sprint là vòng lặp thời gian trong Scrum/Agile.",
            "wrongExplanations": [
                  "Tuần tự",
                  "",
                  "Mô hình V",
                  "Không ép Sprint"
            ],
            "referenceFile": "07_Azure_DevOps.md"
      },
      {
            "question": "Ansible Inventory là gì?",
            "options": [
                  "Nơi chứa plugins",
                  "File định nghĩa danh sách các máy chủ (hosts)",
                  "Giao diện web",
                  "Module mạng"
            ],
            "correct": 1,
            "explanation": "Inventory chứa IP/Domain của target nodes.",
            "wrongExplanations": [
                  "",
                  "",
                  "AWX/Tower",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Ansible 'Facts' là gì?",
            "options": [
                  "Lịch sử chạy",
                  "Thông tin hệ thống của target node (OS, IP, RAM)",
                  "Bản quyền",
                  "Tài liệu"
            ],
            "correct": 1,
            "explanation": "Facts được gather tự động.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "ArgoCD lưu trạng thái mong muốn của ứng dụng ở đâu?",
            "options": [
                  "MongoDB",
                  "Kubernetes ConfigMap",
                  "Trong Git Repository",
                  "S3"
            ],
            "correct": 2,
            "explanation": "Chuẩn GitOps, Git là Single Source of Truth.",
            "wrongExplanations": [
                  "Sai",
                  "K8s là thực tế",
                  "",
                  "Sai"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "Trạng thái 'OutOfSync' trong ArgoCD nghĩa là gì?",
            "options": [
                  "Mất mạng",
                  "Trạng thái thực tế trên K8s khác với cấu hình trong Git",
                  "Git repo xóa",
                  "Lỗi phần mềm"
            ],
            "correct": 1,
            "explanation": "Phát hiện drift giữa Live và Desired state.",
            "wrongExplanations": [
                  "Unknown",
                  "",
                  "Lỗi git",
                  "Degraded"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "Lệnh `terraform init` làm gì?",
            "options": [
                  "Xóa state",
                  "Tải plugins và khởi tạo thư mục làm việc",
                  "Tạo tài nguyên",
                  "Kiểm tra cú pháp"
            ],
            "correct": 1,
            "explanation": "Tải provider plugin như AWS, GCP.",
            "wrongExplanations": [
                  "destroy",
                  "",
                  "apply",
                  "validate"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "State file trong Terraform (`.tfstate`) có vai trò gì?",
            "options": [
                  "Lưu source code",
                  "Ánh xạ cấu hình với tài nguyên thực tế",
                  "Chứa mật khẩu",
                  "Không quan trọng"
            ],
            "correct": 1,
            "explanation": "Giúp Terraform biết tài nguyên nào đã tạo.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Bị lộ",
                  "Quan trọng"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "PromQL là gì?",
            "options": [
                  "Cơ sở dữ liệu",
                  "Ngôn ngữ truy vấn dữ liệu của Prometheus",
                  "Vẽ biểu đồ",
                  "Hệ điều hành"
            ],
            "correct": 1,
            "explanation": "Prometheus Query Language.",
            "wrongExplanations": [
                  "",
                  "",
                  "Grafana",
                  "Sai"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "Alertmanager trong Prometheus dùng để làm gì?",
            "options": [
                  "Thu thập logs",
                  "Xử lý, định tuyến cảnh báo đến Email, Slack",
                  "Vẽ Dashboard",
                  "Quản lý user"
            ],
            "correct": 1,
            "explanation": "Alertmanager nhận alert và gửi đi.",
            "wrongExplanations": [
                  "ELK",
                  "",
                  "Grafana",
                  "Sai"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "Dịch vụ tính toán Serverless của AWS là gì?",
            "options": [
                  "EC2",
                  "AWS Lambda",
                  "RDS",
                  "EKS"
            ],
            "correct": 1,
            "explanation": "Lambda chạy code không cần quản lý server.",
            "wrongExplanations": [
                  "VM",
                  "",
                  "DB",
                  "K8s"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "VPC (Virtual Private Cloud) là gì?",
            "options": [
                  "Mạng lưới CDN",
                  "Môi trường mạng ảo riêng tư",
                  "Bảo mật",
                  "Lưu trữ"
            ],
            "correct": 1,
            "explanation": "VPC cung cấp mạng cô lập trên cloud.",
            "wrongExplanations": [
                  "CloudFront",
                  "",
                  "IAM",
                  "S3"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Shift-Left Security (DevSecOps) có nghĩa là gì?",
            "options": [
                  "Bỏ qua bảo mật",
                  "Kiểm tra bảo mật sớm trong SDLC",
                  "Chỉ test ở Prod",
                  "Giao cho KH"
            ],
            "correct": 1,
            "explanation": "Test sớm hơn trong quy trình.",
            "wrongExplanations": [
                  "Rủi ro",
                  "",
                  "Shift-Right",
                  "Sai"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Lệnh Ansible ping tất cả các host?",
            "options": [
                  "ansible all -m ping",
                  "ansible ping all",
                  "ansible-playbook ping",
                  "ansible host ping"
            ],
            "correct": 0,
            "explanation": "-m chỉ định module.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Playbook",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Lệnh `docker-compose up -d` có tác dụng gì?",
            "options": [
                  "Xóa",
                  "Khởi động các dịch vụ trong nền (detached)",
                  "Build lại",
                  "Tải image"
            ],
            "correct": 1,
            "explanation": "-d chạy ngầm.",
            "wrongExplanations": [
                  "down",
                  "",
                  "build",
                  "pull"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Terraform 'Backend' dùng để làm gì?",
            "options": [
                  "Ngôn ngữ",
                  "Nơi lưu trữ file State (.tfstate), VD: S3",
                  "Giao diện",
                  "Provider"
            ],
            "correct": 1,
            "explanation": "Backend lưu state, giúp team collab.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Kích hoạt workflow khi push code lên main?",
            "options": [
                  "on: push: branches: [ main ]",
                  "trigger: push: main",
                  "event: push",
                  "run: on_push"
            ],
            "correct": 0,
            "explanation": "Cú pháp chuẩn yaml.",
            "wrongExplanations": [
                  "",
                  "Azure",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "Dịch vụ Azure tương đương AWS S3?",
            "options": [
                  "Azure VM",
                  "Azure Blob Storage",
                  "Azure SQL",
                  "Azure Functions"
            ],
            "correct": 1,
            "explanation": "Blob Storage lưu trữ object.",
            "wrongExplanations": [
                  "EC2",
                  "",
                  "RDS",
                  "Lambda"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Công cụ CD chuẩn GitOps?",
            "options": [
                  "Jenkins",
                  "ArgoCD",
                  "Sonarqube",
                  "Jira"
            ],
            "correct": 1,
            "explanation": "ArgoCD chuyên cho K8s CD.",
            "wrongExplanations": [
                  "CI",
                  "",
                  "Code Quality",
                  "Tracking"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "Cổng mặc định của Jenkins?",
            "options": [
                  "80",
                  "443",
                  "8080",
                  "9090"
            ],
            "correct": 2,
            "explanation": "Jenkins chạy ở 8080.",
            "wrongExplanations": [
                  "HTTP",
                  "HTTPS",
                  "",
                  "Prometheus"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      }
]
  },

  on_tap_3: {
    title: "Đề Ôn Tập 3 (Thực Chiến)",
    description: "Bộ đề ôn tập số 3 với 35 câu hỏi thực chiến DevOps nâng cao.",
    questions: [
      {
            "question": "CI/CD Pipeline là viết tắt của gì?",
            "options": [
                  "Continuous Integration / Deployment",
                  "Code Integration / Delivery",
                  "Continuous Inspection",
                  "Control Integration"
            ],
            "correct": 0,
            "explanation": "Quá trình tự động hóa tích hợp và triển khai.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Microservices Architecture khác Monolithic ở điểm nào?",
            "options": [
                  "Gộp tất cả 1 khối",
                  "Chia nhỏ ứng dụng, giao tiếp API",
                  "Monolithic dễ scale",
                  "Không cần DB"
            ],
            "correct": 1,
            "explanation": "Phân tán hệ thống để dễ bảo trì.",
            "wrongExplanations": [
                  "Đó là Monolith",
                  "",
                  "Khó scale",
                  "Cần DB"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Lệnh Git kiểm tra trạng thái file bị thay đổi?",
            "options": [
                  "git log",
                  "git status",
                  "git diff",
                  "git show"
            ],
            "correct": 1,
            "explanation": "status hiển thị untracked, modified.",
            "wrongExplanations": [
                  "Lịch sử",
                  "",
                  "Chi tiết file",
                  "1 commit"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Git Stash dùng làm gì?",
            "options": [
                  "Xóa nhánh",
                  "Lưu tạm thay đổi chưa commit",
                  "Push code",
                  "Hợp nhất"
            ],
            "correct": 1,
            "explanation": "Giấu thay đổi vào ngăn xếp.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Trong Dockerfile, COPY và ADD khác nhau thế nào?",
            "options": [
                  "Giống nhau",
                  "ADD tải URL và giải nén tar, COPY chỉ chép file local",
                  "COPY nhanh hơn",
                  "ADD cho Windows"
            ],
            "correct": 1,
            "explanation": "ADD mạnh hơn.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Giới hạn RAM 512M cho Docker container?",
            "options": [
                  "docker run --memory=\"512m\"",
                  "docker run -ram 512",
                  "docker config ram=512",
                  "Không thể"
            ],
            "correct": 0,
            "explanation": "Dùng --memory hoặc -m.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "K8s ReplicaSet có chức năng gì?",
            "options": [
                  "Tạo mạng",
                  "Đảm bảo đúng số lượng Pod đang chạy",
                  "Lưu trữ",
                  "Load Balancer"
            ],
            "correct": 1,
            "explanation": "Duy trì số lượng replicas.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Volume",
                  "Service"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "ConfigMap và Secret khác nhau thế nào?",
            "options": [
                  "Secret mã hóa AES",
                  "ConfigMap dùng Base64",
                  "Secret dùng lưu dữ liệu nhạy cảm dạng Base64, ConfigMap lưu text",
                  "Giống nhau"
            ],
            "correct": 2,
            "explanation": "Secret mặc định chỉ base64 encode.",
            "wrongExplanations": [
                  "Không tự mã hóa mạnh",
                  "Secret base64",
                  "",
                  "Sai"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Lệnh K8s scale deployment 'web' lên 5 replicas?",
            "options": [
                  "kubectl scale deployment web --replicas=5",
                  "kubectl up web 5",
                  "kubectl deployment scale 5",
                  "kubectl resize 5"
            ],
            "correct": 0,
            "explanation": "Lệnh chuẩn scale.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Thư mục lưu dữ liệu của Jenkins?",
            "options": [
                  "/var/jenkins_home",
                  "/opt/jenkins",
                  "/etc/jenkins",
                  "/usr/jenkins"
            ],
            "correct": 0,
            "explanation": "JENKINS_HOME.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Context `${{ github.event }}` trong Actions cung cấp gì?",
            "options": [
                  "Dữ liệu sự kiện kích hoạt",
                  "Tốc độ mạng",
                  "Thông tin tài khoản",
                  "IP runner"
            ],
            "correct": 0,
            "explanation": "Thông tin payload của webhook.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "ARM Template dùng ngôn ngữ gì?",
            "options": [
                  "XML",
                  "JSON",
                  "YAML",
                  "HCL"
            ],
            "correct": 1,
            "explanation": "ARM viết bằng JSON.",
            "wrongExplanations": [
                  "",
                  "",
                  "Bicep",
                  "Terraform"
            ],
            "referenceFile": "07_Azure_DevOps.md"
      },
      {
            "question": "Ansible Module copy file sang node?",
            "options": [
                  "fetch",
                  "copy",
                  "transfer",
                  "move"
            ],
            "correct": 1,
            "explanation": "copy file đi, fetch file về.",
            "wrongExplanations": [
                  "Lấy về",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Role trong Ansible giúp gì?",
            "options": [
                  "Tăng tốc SSH",
                  "Tổ chức lại playbook dễ tái sử dụng",
                  "Bảo mật",
                  "Log"
            ],
            "correct": 1,
            "explanation": "Module hóa playbook.",
            "wrongExplanations": [
                  "",
                  "",
                  "Vault",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "ArgoCD dùng CRD nào chính?",
            "options": [
                  "Application",
                  "Deployment",
                  "HelmChart",
                  "ArgoCluster"
            ],
            "correct": 0,
            "explanation": "Application CRD kết nối Git và K8s.",
            "wrongExplanations": [
                  "",
                  "Native K8s",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "Terraform Provider là gì?",
            "options": [
                  "Plugin giao tiếp API Cloud",
                  "Người cấp server",
                  "Tài khoản",
                  "Script"
            ],
            "correct": 0,
            "explanation": "Ví dụ aws, google provider.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Lệnh `terraform apply -auto-approve` làm gì?",
            "options": [
                  "Xóa",
                  "Bỏ qua bước xác nhận yes",
                  "In plan",
                  "Khởi động"
            ],
            "correct": 1,
            "explanation": "Dùng cho CI/CD tự động.",
            "wrongExplanations": [
                  "Destroy",
                  "",
                  "Plan",
                  "Sai"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Metric Type 'Histogram' trong Prometheus?",
            "options": [
                  "Đo nhiệt độ",
                  "Đếm request",
                  "Đo phân phối giá trị (latency) vào buckets",
                  "Text"
            ],
            "correct": 2,
            "explanation": "Dùng để đo thời gian phản hồi.",
            "wrongExplanations": [
                  "Gauge",
                  "Counter",
                  "",
                  "Sai"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "Grafana lấy dữ liệu từ đâu?",
            "options": [
                  "Chỉ Prometheus",
                  "Từ nhiều Data Sources (Elastic, MySQL...)",
                  "Tự sinh",
                  "Excel"
            ],
            "correct": 1,
            "explanation": "Đa dạng data sources.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "AWS IAM Role khác IAM User?",
            "options": [
                  "Role không có mật khẩu dài hạn, assume tạm thời",
                  "User an toàn hơn",
                  "Chỉ cho Admin",
                  "Không khác"
            ],
            "correct": 0,
            "explanation": "Temporary credentials.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Azure AD nay đổi tên thành gì?",
            "options": [
                  "Microsoft Identity",
                  "Microsoft Entra ID",
                  "Security Center",
                  "Login"
            ],
            "correct": 1,
            "explanation": "Tên thương hiệu mới.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Công cụ tạo K8s local?",
            "options": [
                  "Minikube / kind",
                  "EKS",
                  "GKE",
                  "AKS"
            ],
            "correct": 0,
            "explanation": "Chạy cluster ảo hóa local.",
            "wrongExplanations": [
                  "",
                  "AWS",
                  "GCP",
                  "Azure"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Docker Image tạo từ đâu?",
            "options": [
                  "ISO",
                  "Dockerfile",
                  "GitHub Actions",
                  "Terraform"
            ],
            "correct": 1,
            "explanation": "Bản vẽ build image.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Blue/Green Deployment là gì?",
            "options": [
                  "Màu sắc",
                  "2 môi trường y hệt, switch traffic không downtime",
                  "Chạy song song",
                  "Update 1 phần"
            ],
            "correct": 1,
            "explanation": "Chuyển router cực nhanh.",
            "wrongExplanations": [
                  "",
                  "",
                  "Downtime",
                  "Canary"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Canary Deployment là gì?",
            "options": [
                  "Cho 100% user",
                  "Đẩy dần cho nhóm nhỏ user test",
                  "Tắt hệ thống",
                  "Đổi màu"
            ],
            "correct": 1,
            "explanation": "Giảm rủi ro lỗi diện rộng.",
            "wrongExplanations": [
                  "Big Bang",
                  "",
                  "Downtime",
                  "Sai"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Cổng mặc định Prometheus?",
            "options": [
                  "8080",
                  "3000",
                  "9090",
                  "9100"
            ],
            "correct": 2,
            "explanation": "9090 cho giao diện Web UI của Prometheus.",
            "wrongExplanations": [
                  "Jenkins",
                  "Grafana",
                  "",
                  "Node Exporter"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "K8s PVC là gì?",
            "options": [
                  "Ổ cứng",
                  "Yêu cầu cấp phát tài nguyên lưu trữ (Volume)",
                  "Mạng",
                  "Bảo mật"
            ],
            "correct": 1,
            "explanation": "Claim resource từ PV.",
            "wrongExplanations": [
                  "PV",
                  "",
                  "Service",
                  "Secret"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Lệnh git quay lại commit và HỦY BỎ hoàn toàn thay đổi?",
            "options": [
                  "git reset --soft",
                  "git reset --mixed",
                  "git reset --hard",
                  "git revert"
            ],
            "correct": 2,
            "explanation": "Xóa sạch code working dir.",
            "wrongExplanations": [
                  "Giữ nguyên",
                  "Unstage",
                  "",
                  "Commit ngược"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Tổ chức quản lý Kubernetes?",
            "options": [
                  "Docker",
                  "CNCF (Cloud Native Computing Foundation)",
                  "Terraform",
                  "Ansible"
            ],
            "correct": 1,
            "explanation": "Quỹ phát triển các dự án cloud native.",
            "wrongExplanations": [
                  "",
                  "",
                  "Hashicorp",
                  "Red Hat"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Công cụ quản lý Secrets trong GitOps?",
            "options": [
                  "Base64 lên Git",
                  "Sealed Secrets / SOPS",
                  "Không mã hóa",
                  "Ghi comment"
            ],
            "correct": 1,
            "explanation": "Mã hóa public key và giải mã private key trong cluster.",
            "wrongExplanations": [
                  "Lộ pass",
                  "",
                  "Nguy hiểm",
                  "Lộ pass"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "AWS EC2 Auto Scaling Group?",
            "options": [
                  "Tự động mở rộng/thu hẹp số lượng server",
                  "Tăng RAM",
                  "Sửa code",
                  "Backup DB"
            ],
            "correct": 0,
            "explanation": "Horizontal scaling tự động.",
            "wrongExplanations": [
                  "",
                  "Scale up",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Thẻ tag `latest` trong Docker?",
            "options": [
                  "Ổn định nhất",
                  "Mới nhất",
                  "Chỉ là tag mặc định nếu không điền",
                  "Cho Windows"
            ],
            "correct": 2,
            "explanation": "Thực tế nó không có ý nghĩa ràng buộc thời gian.",
            "wrongExplanations": [
                  "",
                  "",
                  "",
                  "Sai"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "K8s Helm là gì?",
            "options": [
                  "HĐH",
                  "Package Manager quản lý cấu hình thành Chart",
                  "Vẽ sơ đồ",
                  "Dịch vụ Cloud"
            ],
            "correct": 1,
            "explanation": "Đóng gói ứng dụng K8s.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Lệnh tạo cấu trúc Ansible Role?",
            "options": [
                  "ansible new role",
                  "ansible-galaxy init",
                  "ansible create",
                  "ansible-role start"
            ],
            "correct": 1,
            "explanation": "Tạo template Role.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Mô hình IAAS là gì?",
            "options": [
                  "Cấp phần mềm",
                  "Cấp nền tảng lập trình",
                  "Cấp hạ tầng (Server, Network, Storage ảo)",
                  "Cấp Database"
            ],
            "correct": 2,
            "explanation": "Infrastructure as a Service (VD: EC2).",
            "wrongExplanations": [
                  "SaaS",
                  "PaaS",
                  "",
                  "DBaaS"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      }
]
  },

  on_tap_4: {
    title: "Đề Ôn Tập 4 (Hệ Thống)",
    description: "Bộ đề ôn tập số 4 tập trung vào vận hành hệ thống và CI/CD cơ bản.",
    questions: [
      {
            "question": "Khái niệm 'Silo' trong môi trường IT truyền thống nghĩa là gì?",
            "options": [
                  "Nơi lưu trữ dữ liệu tập trung",
                  "Sự chia rẽ, thiếu giao tiếp giữa các phòng ban (VD: Dev và Ops)",
                  "Một công cụ giám sát",
                  "Một quy trình test tự động"
            ],
            "correct": 1,
            "explanation": "Silo (Bức tường vô hình) ngăn cách các team làm việc với nhau, DevOps sinh ra để phá vỡ Silo.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Mục tiêu của 'Continuous Delivery' (CD) là gì?",
            "options": [
                  "Tự động triển khai thẳng lên môi trường Production mà không cần duyệt",
                  "Đảm bảo mã nguồn luôn ở trạng thái sẵn sàng để có thể triển khai lên Production bất cứ lúc nào (cần người duyệt)",
                  "Kiểm tra mã nguồn thủ công",
                  "Giám sát hệ thống mạng"
            ],
            "correct": 1,
            "explanation": "Delivery cần Manual Approval trước khi lên Prod, Deployment thì tự động hoàn toàn.",
            "wrongExplanations": [
                  "Đó là Continuous Deployment",
                  "",
                  "Sai",
                  "Monitoring"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Lệnh `git push -u origin main` có tác dụng gì?",
            "options": [
                  "Chỉ tải code lên remote",
                  "Tải code lên và thiết lập upstream link để các lần sau chỉ cần gõ `git push`",
                  "Xóa nhánh main trên remote",
                  "Tạo nhánh main ở local"
            ],
            "correct": 1,
            "explanation": "Cờ -u (upstream) giúp track nhánh remote tương ứng.",
            "wrongExplanations": [
                  "Thiếu upstream",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Git Merge Conflict xảy ra khi nào?",
            "options": [
                  "Khi hai người cùng sửa một dòng code ở hai nhánh khác nhau và cố gắng gộp lại",
                  "Khi mất mạng",
                  "Khi file quá lớn",
                  "Khi sai mật khẩu Github"
            ],
            "correct": 0,
            "explanation": "Git không biết phải ưu tiên dòng code của ai nên sẽ báo conflict để người dùng tự chọn.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Docker Volume dùng để giải quyết vấn đề gì?",
            "options": [
                  "Tăng tốc mạng cho container",
                  "Lưu trữ dữ liệu bền vững (Persistent Data) ngay cả khi container bị xóa",
                  "Giảm dung lượng image",
                  "Chạy nhiều container"
            ],
            "correct": 1,
            "explanation": "Container bị xóa sẽ mất dữ liệu bên trong, Volume giúp mount dữ liệu ra host.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Lệnh `docker ps -a` hiển thị những gì?",
            "options": [
                  "Chỉ các container đang chạy",
                  "Toàn bộ container (đang chạy và đã dừng)",
                  "Danh sách image",
                  "Danh sách volume"
            ],
            "correct": 1,
            "explanation": "-a (all) liệt kê tất cả container.",
            "wrongExplanations": [
                  "Bỏ -a mới đúng",
                  "",
                  "docker images",
                  "docker volume ls"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Tệp `docker-compose.yml` thường được viết bằng ngôn ngữ định dạng nào?",
            "options": [
                  "JSON",
                  "XML",
                  "YAML",
                  "HCL"
            ],
            "correct": 2,
            "explanation": "Docker Compose sử dụng cú pháp YAML.",
            "wrongExplanations": [
                  "Sai",
                  "Sai",
                  "",
                  "Dùng cho Terraform"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Kubernetes Service có vai trò gì?",
            "options": [
                  "Lưu trữ log",
                  "Cung cấp một địa chỉ IP ổn định để truy cập đến một nhóm các Pod",
                  "Tạo container",
                  "Khởi động máy chủ ảo"
            ],
            "correct": 1,
            "explanation": "IP của Pod thường xuyên thay đổi, Service đóng vai trò cân bằng tải với IP cố định.",
            "wrongExplanations": [
                  "",
                  "",
                  "Docker",
                  "Sai"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Lệnh kubectl để xem log của một Pod?",
            "options": [
                  "kubectl get logs <pod_name>",
                  "kubectl logs <pod_name>",
                  "kubectl show log <pod_name>",
                  "kubectl inspect <pod_name>"
            ],
            "correct": 1,
            "explanation": "Lệnh chuẩn để xem log stdout/stderr.",
            "wrongExplanations": [
                  "Dư get",
                  "",
                  "Sai",
                  "Dùng cho Docker"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Kubernetes Ingress dùng để làm gì?",
            "options": [
                  "Giám sát hệ thống",
                  "Lưu trữ cấu hình",
                  "Quản lý quyền truy cập external (như HTTP/HTTPS) từ ngoài vào các Service trong cluster",
                  "Tạo mạng ảo riêng"
            ],
            "correct": 2,
            "explanation": "Ingress đóng vai trò như một Reverse Proxy/API Gateway.",
            "wrongExplanations": [
                  "Sai",
                  "ConfigMap",
                  "",
                  "CNI"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Jenkinsfile là gì?",
            "options": [
                  "Một file lưu mật khẩu",
                  "Một tệp text định nghĩa toàn bộ quy trình CI/CD Pipeline (Pipeline as Code)",
                  "File cấu hình mạng của Jenkins",
                  "Một plugin của Jenkins"
            ],
            "correct": 1,
            "explanation": "Lưu pipeline vào code giúp quản lý version dễ dàng.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Trong Jenkins Pipeline, từ khóa `agent any` có ý nghĩa gì?",
            "options": [
                  "Không chạy trên agent nào",
                  "Job có thể chạy trên bất kỳ node/agent nào đang trống",
                  "Chỉ chạy trên master node",
                  "Chạy trên Docker container"
            ],
            "correct": 1,
            "explanation": "Jenkins tự phân bổ job cho agent rảnh rỗi.",
            "wrongExplanations": [
                  "",
                  "",
                  "agent master",
                  "agent { docker }"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Thư mục mặc định chứa các file workflow của GitHub Actions là gì?",
            "options": [
                  "/.github/workflows/",
                  "/.workflows/",
                  "/github-actions/",
                  "/ci/"
            ],
            "correct": 0,
            "explanation": "GitHub sẽ quét thư mục này để tìm các file .yml.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "Trong GitHub Actions, `secrets` (ví dụ: `${{ secrets.DOCKER_PASSWORD }}`) được lưu ở đâu?",
            "options": [
                  "Trong file code",
                  "Cấu hình ở phần Settings > Secrets and variables của Repository",
                  "Trong tệp txt public",
                  "Không thể lưu bí mật"
            ],
            "correct": 1,
            "explanation": "Github mã hóa và giấu giá trị của secret trong log.",
            "wrongExplanations": [
                  "Lộ pass",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "Azure Artifacts có chức năng gì?",
            "options": [
                  "Chạy test tự động",
                  "Lưu trữ mã nguồn",
                  "Quản lý, host và chia sẻ các packages (NuGet, npm, Maven...) cho team",
                  "Lên kế hoạch sprint"
            ],
            "correct": 2,
            "explanation": "Đóng vai trò như một kho chứa thư viện nội bộ.",
            "wrongExplanations": [
                  "Azure Pipelines",
                  "Azure Repos",
                  "",
                  "Azure Boards"
            ],
            "referenceFile": "07_Azure_DevOps.md"
      },
      {
            "question": "Wiki trong Azure DevOps được dùng chủ yếu để làm gì?",
            "options": [
                  "Viết code",
                  "Lưu trữ tài liệu dự án, hướng dẫn thiết lập, kiến trúc hệ thống",
                  "Giám sát hiệu suất",
                  "Chat nhóm"
            ],
            "correct": 1,
            "explanation": "Chia sẻ tri thức nội bộ cho team.",
            "wrongExplanations": [
                  "Repos",
                  "",
                  "Monitor",
                  "Teams/Slack"
            ],
            "referenceFile": "07_Azure_DevOps.md"
      },
      {
            "question": "Đặc điểm nổi bật nhất của Ansible so với Puppet và Chef là gì?",
            "options": [
                  "Cần cài đặt Agent trên mọi máy con",
                  "Không cần cài đặt Agent (Agentless), chỉ cần kết nối qua SSH",
                  "Sử dụng ngôn ngữ C++",
                  "Chỉ chạy trên Windows"
            ],
            "correct": 1,
            "explanation": "Ansible hoàn toàn Agentless, tiết kiệm tài nguyên và setup nhanh.",
            "wrongExplanations": [
                  "Puppet/Chef cần agent",
                  "",
                  "Dùng Python",
                  "Linux-first"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Trong Ansible, 'Idempotence' nghĩa là gì?",
            "options": [
                  "Chạy nhanh hơn bình thường",
                  "Chạy một lệnh nhiều lần vẫn cho ra cùng một kết quả an toàn (không làm hỏng hệ thống)",
                  "Lỗi tự động bỏ qua",
                  "Mã hóa dữ liệu"
            ],
            "correct": 1,
            "explanation": "Tính lũy đẳng đảm bảo hệ thống không bị biến đổi nếu đã đạt trạng thái mong muốn.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Vault"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "ArgoCD thuộc mô hình 'Push' hay 'Pull'?",
            "options": [
                  "Push (đẩy config từ CI tool lên K8s)",
                  "Pull (tự động kéo config từ Git về K8s cluster)",
                  "Cả hai",
                  "Không có khái niệm này"
            ],
            "correct": 1,
            "explanation": "GitOps dùng cơ chế Pull để tăng tính bảo mật (K8s tự gọi ra ngoài, không mở port cho CI tool gọi vào).",
            "wrongExplanations": [
                  "Jenkins là Push",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "Lợi ích lớn nhất của việc dùng GitOps (như ArgoCD)?",
            "options": [
                  "Chạy code nhanh hơn",
                  "Git là Single Source of Truth, dễ dàng Audit (ai sửa gì) và Rollback (hoàn tác)",
                  "Giảm dung lượng Git",
                  "Miễn phí server"
            ],
            "correct": 1,
            "explanation": "Mọi thay đổi hạ tầng đều nằm trong Git commit history.",
            "wrongExplanations": [
                  "",
                  "",
                  "Sai",
                  "Vẫn cần K8s server"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "Terraform `plan` có tác dụng gì?",
            "options": [
                  "Tạo mới tài nguyên",
                  "Hiển thị những thay đổi sẽ được thực hiện trước khi thực sự áp dụng (apply)",
                  "Xóa cấu hình",
                  "Kiểm tra syntax"
            ],
            "correct": 1,
            "explanation": "Dùng để review trước khi nhấn nút apply (Dry-run).",
            "wrongExplanations": [
                  "apply",
                  "",
                  "destroy",
                  "validate"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Để hủy bỏ toàn bộ hạ tầng đã tạo bằng Terraform, dùng lệnh gì?",
            "options": [
                  "terraform delete",
                  "terraform remove",
                  "terraform destroy",
                  "terraform drop"
            ],
            "correct": 2,
            "explanation": "Lệnh destroy sẽ so sánh state và xóa mọi tài nguyên đang track.",
            "wrongExplanations": [
                  "Sai",
                  "Sai",
                  "",
                  "Sai"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Prometheus thu thập metrics theo cơ chế nào?",
            "options": [
                  "Push (Ứng dụng chủ động gửi data cho Prometheus)",
                  "Pull (Prometheus chủ động gọi API để lấy data từ ứng dụng)",
                  "TCP Streaming",
                  "Ghi vào file"
            ],
            "correct": 1,
            "explanation": "Mặc định Prometheus dùng cơ chế Pull (cào data từ endpoint /metrics).",
            "wrongExplanations": [
                  "Đó là Pushgateway",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "Node Exporter dùng để làm gì trong Prometheus?",
            "options": [
                  "Xuất file Excel",
                  "Thu thập metrics phần cứng (CPU, RAM, Disk) của máy chủ Linux",
                  "Gửi cảnh báo",
                  "Vẽ biểu đồ"
            ],
            "correct": 1,
            "explanation": "Exporter là bộ chuyển đổi metrics cho hệ thống hoặc app không hỗ trợ sẵn PromQL.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Alertmanager",
                  "Grafana"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "AWS Route 53 là dịch vụ gì?",
            "options": [
                  "Quản lý DNS và định tuyến tên miền",
                  "Lưu trữ file",
                  "Tạo mạng ảo",
                  "Load Balancer"
            ],
            "correct": 0,
            "explanation": "Route 53 là dịch vụ quản lý Domain name system chuẩn của AWS.",
            "wrongExplanations": [
                  "",
                  "S3",
                  "VPC",
                  "ALB"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Mô hình PaaS (Platform as a Service) cung cấp gì cho developer?",
            "options": [
                  "Máy chủ ảo trống trơn",
                  "Môi trường có sẵn (Runtime, Database, OS) để dev chỉ việc ném code vào chạy",
                  "Phần mềm hoàn chỉnh như Gmail",
                  "Chỉ mạng internet"
            ],
            "correct": 1,
            "explanation": "PaaS giúp dev tập trung vào code, cloud lo phần hạ tầng (VD: Heroku, AWS Elastic Beanstalk).",
            "wrongExplanations": [
                  "IaaS",
                  "",
                  "SaaS",
                  "Sai"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Chỉ thị `EXPOSE` trong Dockerfile có tác dụng gì?",
            "options": [
                  "Mở cổng thật sự trên server",
                  "Khai báo cổng mà container lắng nghe (chỉ mang tính chất document, không publish ra host)",
                  "Đóng cổng mạng",
                  "Chạy ứng dụng"
            ],
            "correct": 1,
            "explanation": "EXPOSE không mở port ra host, phải dùng -p lúc docker run.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "CMD/ENTRYPOINT"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Trong Git, nhánh `master` hoặc `main` thường đóng vai trò gì?",
            "options": [
                  "Nhánh nháp để test",
                  "Nhánh chính, chứa mã nguồn ổn định nhất để triển khai (Production-ready)",
                  "Nhánh chứa lỗi",
                  "Nhánh đã xóa"
            ],
            "correct": 1,
            "explanation": "Quy ước tiêu chuẩn của cộng đồng Git.",
            "wrongExplanations": [
                  "dev/feature branch",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "K8s DaemonSet đảm bảo điều gì?",
            "options": [
                  "Chỉ chạy 1 Pod duy nhất",
                  "Đảm bảo trên mỗi Node trong cluster đều chạy đúng 1 bản sao của Pod (VD: tool giám sát log)",
                  "Xóa Pod định kỳ",
                  "Giám sát mạng"
            ],
            "correct": 1,
            "explanation": "Phù hợp để chạy các tác vụ nền cho node như fluentd, node-exporter.",
            "wrongExplanations": [
                  "Single Replica",
                  "",
                  "CronJob",
                  "Sai"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Jenkins 'Pipeline' được phân thành 2 dạng cú pháp nào?",
            "options": [
                  "XML và JSON",
                  "Declarative (Khai báo) và Scripted (Kịch bản Groovy)",
                  "Bash và Python",
                  "Simple và Complex"
            ],
            "correct": 1,
            "explanation": "Declarative dễ đọc (pipeline{}), Scripted mạnh mẽ (node{}).",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Lệnh `terraform fmt` dùng để làm gì?",
            "options": [
                  "Format (định dạng) lại source code Terraform cho chuẩn đẹp",
                  "Xóa code",
                  "Biên dịch code",
                  "Triển khai hạ tầng"
            ],
            "correct": 0,
            "explanation": "Tự động thụt lề và dọn dẹp format code.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Ansible Playbook sử dụng định dạng file nào?",
            "options": [
                  "JSON",
                  "XML",
                  "YAML",
                  "INI"
            ],
            "correct": 2,
            "explanation": "Playbook định nghĩa chuỗi các task bằng YAML.",
            "wrongExplanations": [
                  "",
                  "",
                  "",
                  "Dùng cho file Inventory tĩnh"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Từ khóa `steps` trong GitHub Actions nằm bên trong thành phần nào?",
            "options": [
                  "workflow",
                  "jobs",
                  "on",
                  "env"
            ],
            "correct": 1,
            "explanation": "Mỗi job chứa nhiều steps (các bước chạy).",
            "wrongExplanations": [
                  "Cấp cao nhất",
                  "",
                  "Sự kiện trigger",
                  "Biến môi trường"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "Azure Virtual Machine (VM) thuộc mô hình điện toán đám mây nào?",
            "options": [
                  "IaaS (Infrastructure as a Service)",
                  "PaaS",
                  "SaaS",
                  "DaaS"
            ],
            "correct": 0,
            "explanation": "Cung cấp hạ tầng ảo hóa.",
            "wrongExplanations": [
                  "",
                  "App Services",
                  "Microsoft 365",
                  "Desktop"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Grafana Dashboard có chức năng chính là gì?",
            "options": [
                  "Quản lý mã nguồn",
                  "Trực quan hóa dữ liệu bằng biểu đồ, bảng biểu đẹp mắt",
                  "Khởi tạo server",
                  "Lưu trữ database"
            ],
            "correct": 1,
            "explanation": "Grafana là công cụ Visualization hàng đầu.",
            "wrongExplanations": [
                  "Git",
                  "",
                  "Terraform",
                  "Prometheus"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      }
]
  },

  on_tap_5: {
    title: "Đề Ôn Tập 5 (Chuyên Sâu)",
    description: "Bộ đề ôn tập số 5 với 35 câu hỏi chuyên sâu về Cloud, IAC và Container.",
    questions: [
      {
            "question": "Thách thức lớn nhất khi áp dụng DevOps trong doanh nghiệp là gì?",
            "options": [
                  "Mua công cụ đắt tiền",
                  "Thay đổi văn hóa làm việc (Culture shift) và mindset của con người",
                  "Học ngôn ngữ lập trình mới",
                  "Cấu hình mạng"
            ],
            "correct": 1,
            "explanation": "Công cụ có thể mua, nhưng thay đổi thói quen làm việc mới là khó nhất.",
            "wrongExplanations": [
                  "Dễ",
                  "",
                  "Không bắt buộc",
                  "Kỹ thuật"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Quy trình CI/CD chuẩn có các bước cơ bản nào (theo thứ tự)?",
            "options": [
                  "Deploy -> Test -> Build",
                  "Build -> Deploy -> Test",
                  "Build -> Test -> Deploy",
                  "Test -> Deploy -> Build"
            ],
            "correct": 2,
            "explanation": "Phải đóng gói (Build), kiểm tra (Test) rồi mới đưa lên server (Deploy).",
            "wrongExplanations": [
                  "Sai",
                  "Sai",
                  "",
                  "Sai"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Lệnh `git commit -m 'message'` thực hiện thao tác gì?",
            "options": [
                  "Đẩy code lên remote",
                  "Lưu trạng thái của các file (đã add) vào lịch sử local repository với thông điệp",
                  "Tải code về",
                  "Xóa file"
            ],
            "correct": 1,
            "explanation": "Commit tạo một điểm snapshot trong lịch sử.",
            "wrongExplanations": [
                  "push",
                  "",
                  "pull",
                  "rm"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Làm sao để xem lịch sử các lần commit trong Git?",
            "options": [
                  "git status",
                  "git diff",
                  "git log",
                  "git history"
            ],
            "correct": 2,
            "explanation": "Lệnh log hiển thị danh sách commit hash, author, date, message.",
            "wrongExplanations": [
                  "Tình trạng file",
                  "Chi tiết thay đổi",
                  "",
                  "Lệnh không tồn tại"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Mạng mặc định của Docker container khi khởi tạo (nếu không chỉ định) là mạng gì?",
            "options": [
                  "Host",
                  "Bridge",
                  "Overlay",
                  "None"
            ],
            "correct": 1,
            "explanation": "Bridge network là mặc định, tạo ra dải IP ảo (thường là 172.17.x.x) cho container.",
            "wrongExplanations": [
                  "Dùng mạng máy chủ",
                  "",
                  "Dùng cho Swarm",
                  "Không có mạng"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Lệnh `docker rmi <image_id>` dùng để làm gì?",
            "options": [
                  "Khởi động image",
                  "Xóa một Docker Image khỏi máy local",
                  "Tải image",
                  "Đổi tên image"
            ],
            "correct": 1,
            "explanation": "rmi = remove image. Chỉ xóa được khi không có container nào đang dùng image đó.",
            "wrongExplanations": [
                  "run",
                  "",
                  "pull",
                  "tag"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Công cụ `kubectl` là gì?",
            "options": [
                  "Tên máy chủ",
                  "Công cụ dòng lệnh (CLI) để giao tiếp và điều khiển Kubernetes Cluster",
                  "Giao diện web",
                  "Một loại database"
            ],
            "correct": 1,
            "explanation": "CLI chính để gửi API request lên Kube-apiserver.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Dashboard",
                  "etcd"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "K8s 'StatefulSet' khác 'Deployment' ở điểm nào?",
            "options": [
                  "Không có điểm khác biệt",
                  "Deployment dùng cho app phi trạng thái, StatefulSet dùng cho DB cần định danh mạng và ổ đĩa cố định",
                  "StatefulSet chạy nhanh hơn",
                  "Deployment an toàn hơn"
            ],
            "correct": 1,
            "explanation": "StatefulSet duy trì tên pod (vd: db-0, db-1) và thứ tự khởi động.",
            "wrongExplanations": [
                  "Khác nhiều",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Jenkins 'Webhook' từ GitHub có vai trò gì?",
            "options": [
                  "Tải file về máy",
                  "Tự động gửi thông báo (Trigger) cho Jenkins biết ngay khi có code mới push lên GitHub để tự động chạy build",
                  "Bảo mật tài khoản",
                  "Mã hóa code"
            ],
            "correct": 1,
            "explanation": "Thay vì Jenkins phải hỏi GitHub liên tục (Polling), Webhook giúp GitHub chủ động 'gọi' Jenkins.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "05_Jenkins_CICD.md"
      },
      {
            "question": "Từ khóa `uses` trong GitHub Actions được dùng khi nào?",
            "options": [
                  "Khai báo biến",
                  "Sử dụng một Action có sẵn từ GitHub Marketplace (ví dụ: actions/checkout@v3)",
                  "Viết code bash",
                  "Chạy lệnh ssh"
            ],
            "correct": 1,
            "explanation": "Giúp tái sử dụng lại các task phổ biến do cộng đồng viết sẵn.",
            "wrongExplanations": [
                  "env",
                  "",
                  "run",
                  "run"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "Azure Repos hỗ trợ những hệ thống quản lý phiên bản nào?",
            "options": [
                  "Chỉ Git",
                  "Chỉ TFVC (Team Foundation Version Control)",
                  "Cả Git và TFVC",
                  "SVN"
            ],
            "correct": 2,
            "explanation": "Azure Repos là dịch vụ lưu trữ mã nguồn hỗ trợ cả 2 công nghệ lớn.",
            "wrongExplanations": [
                  "",
                  "",
                  "",
                  "Sai"
            ],
            "referenceFile": "07_Azure_DevOps.md"
      },
      {
            "question": "Ansible Vault được sử dụng để làm gì?",
            "options": [
                  "Tăng tốc độ kết nối SSH",
                  "Mã hóa an toàn các file chứa dữ liệu nhạy cảm (như mật khẩu, api key)",
                  "Quản lý plugin",
                  "Lưu trữ log"
            ],
            "correct": 1,
            "explanation": "Vault dùng thuật toán AES256 để bảo vệ secrets trong playbook.",
            "wrongExplanations": [
                  "Pipelining",
                  "",
                  "Galaxy",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Nguyên lý cốt lõi của GitOps là gì?",
            "options": [
                  "Không dùng Git",
                  "Git là Nguồn Sự Thật Duy Nhất (Single Source of Truth) cho hệ thống và ứng dụng",
                  "Chỉ dùng Terraform",
                  "Dùng SVN"
            ],
            "correct": 1,
            "explanation": "Hạ tầng (IaC) và config ứng dụng đều mô tả bằng Declarative files trên Git.",
            "wrongExplanations": [
                  "Sai trái",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
            "question": "Trong Terraform, biến đầu ra (Output Variable) có tác dụng gì?",
            "options": [
                  "Mật khẩu mặc định",
                  "Hiển thị thông tin hữu ích sau khi apply thành công (như IP của server vừa tạo)",
                  "Cấu hình provider",
                  "Đổi màu text"
            ],
            "correct": 1,
            "explanation": "Rất tiện để lấy IP/URL truy cập sau khi tạo tài nguyên xong.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "PromQL: Lệnh `up{job=\"node\"}` trả về kết quả gì?",
            "options": [
                  "Tắt máy chủ",
                  "Kiểm tra trạng thái mạng",
                  "Trả về 1 nếu target đang sống (up) và 0 nếu target đã chết (down)",
                  "Số lượng user"
            ],
            "correct": 2,
            "explanation": "Hàm up là cách đơn giản nhất để kiểm tra Health Check trong Prometheus.",
            "wrongExplanations": [
                  "",
                  "",
                  "",
                  "Sai"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
            "question": "Dịch vụ Elastic Load Balancing (ELB) của AWS làm gì?",
            "options": [
                  "Xóa dữ liệu cũ",
                  "Tự động phân phối lưu lượng mạng đến nhiều EC2 instances để cân bằng tải",
                  "Tăng dung lượng ổ cứng",
                  "Mã hóa luồng video"
            ],
            "correct": 1,
            "explanation": "Tránh tình trạng 1 server bị nghẽn trong khi server khác rảnh.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "EBS",
                  "Elastic Transcoder"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Mô hình SaaS (Software as a Service) là gì?",
            "options": [
                  "Cung cấp ổ cứng ảo",
                  "Phần mềm hoàn thiện, người dùng cuối chỉ việc truy cập qua web (VD: Google Workspace, Office 365)",
                  "Cung cấp nền tảng dev",
                  "Cho thuê IP"
            ],
            "correct": 1,
            "explanation": "Nhà cung cấp quản lý từ A-Z (Infra, OS, App).",
            "wrongExplanations": [
                  "IaaS",
                  "",
                  "PaaS",
                  "Sai"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Chỉ thị `CMD` trong Dockerfile có ý nghĩa gì?",
            "options": [
                  "Cài đặt phần mềm",
                  "Khai báo lệnh mặc định sẽ chạy khi container khởi động",
                  "Copy file",
                  "Đổi quyền file"
            ],
            "correct": 1,
            "explanation": "Nếu docker run có truyền tham số khác, CMD sẽ bị ghi đè.",
            "wrongExplanations": [
                  "RUN",
                  "",
                  "COPY",
                  "CHMOD"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Tập tin `.gitignore` dùng để làm gì?",
            "options": [
                  "Xóa file",
                  "Khai báo danh sách các file/thư mục mà Git sẽ bỏ qua, không theo dõi (VD: node_modules)",
                  "Lưu trữ log",
                  "Cài đặt mật khẩu"
            ],
            "correct": 1,
            "explanation": "Giúp kho chứa code gọn nhẹ, không dính các file rác sinh ra trong quá trình build.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Kubernetes CronJob dùng để làm gì?",
            "options": [
                  "Cân bằng tải",
                  "Chạy một Job định kỳ theo lịch trình (VD: Backup DB mỗi đêm)",
                  "Lưu trữ vĩnh viễn",
                  "Phân quyền user"
            ],
            "correct": 1,
            "explanation": "Giống hệt Cron trong Linux, nhưng tạo ra các Pod.",
            "wrongExplanations": [
                  "Service",
                  "",
                  "PV",
                  "RBAC"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Lệnh `terraform apply` có thể chạy an toàn hơn nhờ kết hợp tham số nào?",
            "options": [
                  "-force",
                  "-auto-approve",
                  "Không cần tham số",
                  "Chỉ chạy sau khi kiểm tra kỹ output của terraform plan"
            ],
            "correct": 3,
            "explanation": "Best practice là luôn nhìn kỹ plan trước khi gõ 'yes'.",
            "wrongExplanations": [
                  "Nguy hiểm",
                  "Dùng cho CI/CD",
                  "Vẫn phải xem plan",
                  ""
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Ansible Gather Facts thu thập thông tin gì mặc định?",
            "options": [
                  "Thời tiết",
                  "IP, MAC Address, HĐH, RAM, CPU của target nodes",
                  "Danh sách mật khẩu",
                  "Log của ứng dụng"
            ],
            "correct": 1,
            "explanation": "Dữ liệu được lưu trong biến `ansible_facts`.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Từ khóa `needs` trong GitHub Actions dùng để làm gì?",
            "options": [
                  "Cài thư viện",
                  "Xác định thứ tự phụ thuộc giữa các jobs (Job này phải đợi Job kia xong mới chạy)",
                  "Thiết lập quyền",
                  "Xác nhận OS"
            ],
            "correct": 1,
            "explanation": "Tạo đồ thị thực thi song song hoặc tuần tự.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "06_GitHub_Actions.md"
      },
      {
            "question": "Amazon S3 (Simple Storage Service) thuộc loại lưu trữ nào?",
            "options": [
                  "Block Storage (Ổ cứng)",
                  "Object Storage (Lưu file dưới dạng đối tượng qua API)",
                  "File Storage (NFS)",
                  "Database"
            ],
            "correct": 1,
            "explanation": "Rất phù hợp để lưu file tĩnh, ảnh, video, backup.",
            "wrongExplanations": [
                  "EBS",
                  "",
                  "EFS",
                  "RDS"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Lệnh tạo nhánh mới và chuyển sang nhánh đó ngay lập tức trong Git?",
            "options": [
                  "git checkout -b <branch_name>",
                  "git branch <name>",
                  "git switch",
                  "git make-branch"
            ],
            "correct": 0,
            "explanation": "Lệnh gộp của git branch và git checkout.",
            "wrongExplanations": [
                  "",
                  "Chỉ tạo không chuyển",
                  "Tùy tham số",
                  "Sai lệnh"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "Kubernetes 'NodePort' Service là gì?",
            "options": [
                  "Mở một cổng ngẫu nhiên trên tất cả các Worker Nodes (thường từ 30000-32767) để truy cập từ ngoài vào",
                  "Chỉ dùng trong nội bộ",
                  "Mạng cục bộ",
                  "Cân bằng tải Cloud"
            ],
            "correct": 0,
            "explanation": "Giúp external user truy cập bằng `NodeIP:NodePort`.",
            "wrongExplanations": [
                  "",
                  "ClusterIP",
                  "Sai",
                  "LoadBalancer"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Thành phần cốt lõi của Ansible chạy trên Control Node là gì?",
            "options": [
                  "Python",
                  "Java",
                  "C#",
                  "Go"
            ],
            "correct": 0,
            "explanation": "Ansible được viết bằng Python và yêu cầu Python trên môi trường chạy.",
            "wrongExplanations": [
                  "",
                  "Jenkins",
                  "Azure",
                  "Terraform/K8s"
            ],
            "referenceFile": "08_Ansible.md"
      },
      {
            "question": "Thành phần nào không thuộc kiến trúc K8s Control Plane?",
            "options": [
                  "Kube-apiserver",
                  "Kube-proxy",
                  "etcd",
                  "Kube-scheduler"
            ],
            "correct": 1,
            "explanation": "Kube-proxy chạy trên các Worker Node để xử lý network routing.",
            "wrongExplanations": [
                  "Thuộc master",
                  "",
                  "Thuộc master",
                  "Thuộc master"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Phương pháp triển khai (Deployment Strategy) Rolling Update hoạt động thế nào?",
            "options": [
                  "Thay thế dần dần từng Pod cũ bằng Pod mới, đảm bảo luôn có ứng dụng sống",
                  "Tắt hết rồi bật bản mới",
                  "Chỉ mở cho 1% user",
                  "Đưa lên môi trường Blue"
            ],
            "correct": 0,
            "explanation": "Zero-downtime deployment mặc định của K8s.",
            "wrongExplanations": [
                  "",
                  "Recreate",
                  "Canary",
                  "Blue/Green"
            ],
            "referenceFile": "04_Kubernetes.md"
      },
      {
            "question": "Dịch vụ managed K8s của AWS tên là gì?",
            "options": [
                  "AKS",
                  "GKE",
                  "EKS (Elastic Kubernetes Service)",
                  "EBS"
            ],
            "correct": 2,
            "explanation": "EKS là dịch vụ K8s trả phí của AWS.",
            "wrongExplanations": [
                  "Azure",
                  "Google",
                  "",
                  "Elastic Block Store"
            ],
            "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
            "question": "Trạng thái `.tfstate` chứa thông tin nhạy cảm (mật khẩu database). Làm sao để bảo mật trong Terraform?",
            "options": [
                  "Lưu vào public git",
                  "Mã hóa bằng Remote Backend (như AWS S3 + KMS) và hạn chế quyền truy cập",
                  "Xóa state đi",
                  "Gửi qua email"
            ],
            "correct": 1,
            "explanation": "State luôn có nguy cơ rò rỉ secret, cần dùng S3 có mã hóa KMS.",
            "wrongExplanations": [
                  "Cực kỳ nguy hiểm",
                  "",
                  "Hỏng hệ thống",
                  "Nguy hiểm"
            ],
            "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
            "question": "Trong Docker, lệnh nào dùng để xem tài nguyên tiêu thụ (CPU/RAM) của các container đang chạy theo thời gian thực?",
            "options": [
                  "docker ps",
                  "docker stats",
                  "docker top",
                  "docker logs"
            ],
            "correct": 1,
            "explanation": "Cung cấp bảng stream liên tục về RAM/CPU.",
            "wrongExplanations": [
                  "Danh sách",
                  "",
                  "Danh sách process",
                  "Xem log text"
            ],
            "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
            "question": "Lệnh nào dùng để khởi tạo một Git repository trong một thư mục trống?",
            "options": [
                  "git new",
                  "git init",
                  "git start",
                  "git create"
            ],
            "correct": 1,
            "explanation": "Sẽ tạo ra thư mục ẩn `.git` theo dõi source code.",
            "wrongExplanations": [
                  "Sai",
                  "",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "02_Git_va_GitHub.md"
      },
      {
            "question": "DevOps là viết tắt của hai từ nào?",
            "options": [
                  "Development và Operations",
                  "Device và Options",
                  "Design và Output",
                  "Developer và Optimizer"
            ],
            "correct": 0,
            "explanation": "Sự kết hợp giữa nhóm phát triển và nhóm vận hành.",
            "wrongExplanations": [
                  "",
                  "Sai",
                  "Sai",
                  "Sai"
            ],
            "referenceFile": "01_DevOps_Introduction.md"
      },
      {
            "question": "Biểu đồ nào trong Grafana thích hợp nhất để hiển thị mức độ sử dụng CPU hiện tại của 1 máy chủ?",
            "options": [
                  "Pie chart (Biểu đồ tròn)",
                  "Gauge (Biểu đồ đồng hồ đo)",
                  "Bảng chữ (Text)",
                  "Heatmap"
            ],
            "correct": 1,
            "explanation": "Gauge rất trực quan cho các thông số tức thời có ngưỡng giới hạn.",
            "wrongExplanations": [
                  "Khó nhìn",
                  "",
                  "Chỉ là số",
                  "Dành cho phân bổ mật độ"
            ],
            "referenceFile": "11_Prometheus_Grafana.md"
      }
]
  }
};


const essaySets = {
  essay_exam_prev: {
    title: "Đề Thi Kỳ Trước (Tham Khảo)",
    description: "Đề ôn tập chính thức kỳ trước — 2 câu tự luận. Luyện trước để nắm format đề thi.",
    icon: "📄",
    questions: [
      {
        question: "Tình trạng \"It works on my machine\" là một vấn đề phổ biến trong phát triển phần mềm.\n\na) Nêu và giải thích 3 nguyên nhân kỹ thuật dẫn đến sự khác biệt giữa môi trường Dev và môi trường Production.\n\nb) Đề xuất giải pháp để khắc phục vấn đề trên.",
        answer: "<p><strong>a) 3 nguyên nhân kỹ thuật:</strong></p><p><strong>1. Khác biệt phiên bản phần mềm & dependencies:</strong> Dev dùng Node 18, Prod dùng Node 16 → lỗi syntax không tương thích. Hoặc thư viện khác version dẫn đến lỗi runtime.</p><p><strong>2. Khác biệt hệ điều hành & hạ tầng:</strong> Dev chạy Windows/macOS, Prod chạy Linux → file path khác nhau (\\\\ vs /), case-sensitivity, quyền truy cập file khác nhau.</p><p><strong>3. Khác biệt biến môi trường & cấu hình:</strong> Dev dùng database local + API keys test, Prod cần config riêng (SSL, cluster DB, secret keys). Thiếu biến môi trường → app crash.</p><br><p><strong>b) Giải pháp:</strong></p><p>• <strong>Docker (Containerization):</strong> Đóng gói app + toàn bộ dependencies vào container → môi trường nhất quán ở mọi stage.</p><p>• <strong>IaC (Terraform/Ansible):</strong> Định nghĩa hạ tầng bằng code → tái tạo môi trường giống nhau.</p><p>• <strong>CI/CD Pipeline:</strong> Tự động build → test → deploy, phát hiện lỗi sớm trước khi lên Prod.</p><p>• <strong>Quản lý cấu hình tập trung:</strong> Dùng .env files, Vault, AWS SSM để quản lý secrets.</p>"
      },
      {
        question: "Trình bày về đồ án và đóng góp cá nhân của bạn trong dự án.",
        answer: "<p><em>💡 Câu tự do — mỗi sinh viên trả lời theo đồ án của mình. Các ý nên có:</em></p><p>• Tên đồ án, mục tiêu, công nghệ sử dụng.</p><p>• Vai trò cá nhân trong nhóm.</p><p>• Các tác vụ DevOps đã thực hiện (VD: setup CI/CD pipeline, viết Dockerfile, deploy lên K8s, cấu hình monitoring...).</p><p>• Kết quả đạt được và bài học rút ra.</p>"
      }
    ]
  },
  essay_docker_k8s: {
    title: "Bộ Đề: Docker & Kubernetes",
    description: "Câu hỏi tự luận về Container, Docker Compose và Kubernetes Orchestration.",
    icon: "🐳",
    questions: [
      {
        question: "Giải thích cơ chế hoạt động của Docker. Tại sao Docker nhẹ và khởi động nhanh hơn Virtual Machine (VM)?",
        answer: "<p><strong>Cơ chế:</strong> Docker dựa trên OS-level virtualization (Containerization). Container dùng chung Kernel của Host OS, chạy như tiến trình cách ly nhờ Linux <strong>namespace</strong> (cách ly PID, network) và <strong>cgroups</strong> (giới hạn CPU/RAM).</p><p><strong>Tại sao nhẹ hơn VM?</strong></p><p>• VM cần Guest OS riêng (cả GB) + Hypervisor → khởi động mất phút.</p><p>• Container chỉ chứa app + thư viện (vài MB) → khởi động mili-giây.</p><p>• Container chia sẻ Kernel → tiết kiệm tài nguyên, chạy được nhiều container hơn trên cùng 1 máy.</p>"
      },
      {
        question: "Trình bày cách sử dụng Multi-stage Builds trong Dockerfile để tạo Image nhỏ gọn.",
        answer: "<p><strong>Multi-stage builds</strong> = dùng nhiều lệnh <code>FROM</code> trong cùng 1 Dockerfile.</p><p>• <strong>Stage 1 (Builder):</strong> Cài build tools, biên dịch code.</p><p>• <strong>Stage 2 (Final):</strong> Chỉ <code>COPY --from=builder</code> file kết quả cần thiết.</p><p>→ Image cuối không chứa build tools → nhỏ gọn hơn nhiều lần.</p>"
      },
      {
        question: "Trình bày kiến trúc Kubernetes Cluster: Control Plane vs Worker Node.",
        answer: "<p><strong>Kubernetes (K8s)</strong> = hệ thống điều phối container mã nguồn mở.</p><br><p><strong>Control Plane (Master):</strong></p><p>• <strong>kube-apiserver:</strong> Cổng giao tiếp duy nhất, nhận mọi request từ kubectl.</p><p>• <strong>etcd:</strong> Database key-value lưu trạng thái cluster.</p><p>• <strong>kube-scheduler:</strong> Quyết định Pod chạy trên Node nào.</p><p>• <strong>controller-manager:</strong> Đảm bảo trạng thái thực tế = trạng thái mong muốn.</p><br><p><strong>Worker Node:</strong></p><p>• <strong>kubelet:</strong> Agent trên mỗi node, đảm bảo Pod hoạt động.</p><p>• <strong>kube-proxy:</strong> Xử lý network routing cho Service.</p><p>• <strong>Container Runtime:</strong> Chạy container thực tế (containerd).</p>"
      },
      {
        question: "So sánh các loại Kubernetes Service: ClusterIP, NodePort, LoadBalancer.",
        answer: "<p>• <strong>ClusterIP (mặc định):</strong> Tạo IP nội bộ, chỉ Pod trong cluster truy cập được. Dùng cho: backend ↔ database.</p><p>• <strong>NodePort:</strong> Mở port (30000-32767) trên mỗi Node. Truy cập từ ngoài qua NodeIP:Port. Dùng cho: dev/test.</p><p>• <strong>LoadBalancer:</strong> Tạo Cloud Load Balancer (AWS ELB / GCP LB). Truy cập qua IP public cố định. Dùng cho: production trên cloud.</p><br><p><strong>Tóm tắt:</strong> ClusterIP = nội bộ, NodePort = mở port thủ công, LoadBalancer = cloud tự cấp IP.</p>"
      }
    ]
  },
  essay_cicd_gitops: {
    title: "Bộ Đề: CI/CD & GitOps",
    description: "Jenkins, GitHub Actions, ArgoCD và quy trình tự động hóa triển khai.",
    icon: "🔄",
    questions: [
      {
        question: "Phân biệt Continuous Integration, Continuous Delivery và Continuous Deployment.",
        answer: "<p>• <strong>CI (Continuous Integration):</strong> Merge code thường xuyên vào nhánh chính, tự động chạy build + test. → Phát hiện lỗi sớm.</p><p>• <strong>CD - Continuous Delivery:</strong> Code sau khi pass test luôn sẵn sàng deploy. Bước cuối lên Prod <strong>cần người duyệt</strong> (Manual Approval).</p><p>• <strong>CD - Continuous Deployment:</strong> Tự động 100%. Pass test → tự lên Prod, <strong>không cần ai duyệt</strong>.</p><br><p><strong>Khác biệt cốt lõi:</strong> Delivery = cần bấm nút duyệt, Deployment = hoàn toàn tự động.</p>"
      },
      {
        question: "So sánh Jenkins và GitHub Actions. Khi nào nên dùng công cụ nào?",
        answer: "<p><strong>Jenkins:</strong></p><p>• Self-hosted (phải tự quản lý server).</p><p>• Cấu hình bằng Jenkinsfile (Groovy). 1800+ plugins.</p><p>• Phù hợp: doanh nghiệp lớn, pipeline phức tạp, cần toàn quyền kiểm soát.</p><br><p><strong>GitHub Actions:</strong></p><p>• Cloud-hosted (GitHub lo server).</p><p>• Cấu hình bằng YAML trong .github/workflows/.</p><p>• Phù hợp: dự án trên GitHub, startup, open-source, setup nhanh.</p><br><p><strong>Kết luận:</strong> Jenkins = mạnh mẽ nhưng phải tự vận hành. GitHub Actions = tiện lợi, tích hợp sẵn với GitHub.</p>"
      },
      {
        question: "GitOps là gì? Trình bày cơ chế hoạt động của ArgoCD.",
        answer: "<p><strong>GitOps</strong> = phương pháp quản lý hạ tầng với Git là nguồn sự thật duy nhất (Single Source of Truth). Mọi thay đổi config đều commit lên Git.</p><br><p><strong>ArgoCD hoạt động (mô hình Pull):</strong></p><p>1. Developer push manifest YAML lên Git repo.</p><p>2. ArgoCD tự phát hiện thay đổi.</p><p>3. Application Controller so sánh trạng thái Git vs trạng thái thực tế trên K8s.</p><p>4. Nếu khác biệt (Out of Sync) → tự động Sync.</p><br><p><strong>Pull vs Push:</strong></p><p>• Push (Jenkins): CI tool gọi API vào K8s → phải mở port → kém bảo mật.</p><p>• Pull (ArgoCD): K8s agent tự gọi ra Git → không cần mở port → an toàn hơn.</p>"
      },
      {
        question: "Trình bày cấu trúc file workflow của GitHub Actions.",
        answer: "<p>File YAML nằm trong <code>.github/workflows/</code>. Các keyword chính:</p><br><p>• <strong>on:</strong> Sự kiện trigger (push, pull_request, schedule...).</p><p>• <strong>jobs:</strong> Nhóm các job — mặc định chạy song song. Dùng <code>needs</code> để chạy tuần tự.</p><p>• <strong>runs-on:</strong> Chọn runner (ubuntu-latest, windows, macos).</p><p>• <strong>steps:</strong> Các bước trong 1 job.</p><p>• <strong>uses:</strong> Gọi Action có sẵn từ Marketplace (VD: actions/checkout@v3).</p><p>• <strong>run:</strong> Chạy lệnh shell (VD: npm install, npm test).</p>"
      }
    ]
  },
  essay_iac_monitoring: {
    title: "Bộ Đề: IaC & Monitoring",
    description: "Terraform, Ansible, Prometheus, Grafana — quản lý hạ tầng và giám sát.",
    icon: "📊",
    questions: [
      {
        question: "IaC là gì? Trình bày quy trình Terraform: init → plan → apply → destroy.",
        answer: "<p><strong>IaC (Infrastructure as Code)</strong> = quản lý hạ tầng (server, network, DB) bằng file code thay vì click chuột thủ công.</p><br><p><strong>Quy trình Terraform:</strong></p><p>1. <code>terraform init</code> → Tải provider plugins (AWS, Azure, GCP).</p><p>2. <code>terraform plan</code> → Xem trước những gì sẽ tạo/sửa/xóa (dry-run).</p><p>3. <code>terraform apply</code> → Thực thi tạo tài nguyên thật.</p><p>4. <code>terraform destroy</code> → Xóa toàn bộ tài nguyên.</p><br><p><strong>State File (.tfstate):</strong> Lưu mapping giữa code ↔ tài nguyên thực. Cần bảo mật (chứa secrets) → dùng Remote Backend (S3 + mã hóa KMS).</p>"
      },
      {
        question: "So sánh Ansible và Terraform. Tại sao thường dùng cả hai?",
        answer: "<p><strong>Terraform:</strong> Provisioning — tạo hạ tầng cloud (EC2, VPC, S3). Ngôn ngữ HCL. Agentless (gọi API).</p><p><strong>Ansible:</strong> Configuration Management — cài phần mềm, cấu hình server. Ngôn ngữ YAML. Agentless (SSH).</p><br><p><strong>Tại sao dùng cả hai?</strong></p><p>1. Terraform <strong>tạo server</strong> trên cloud.</p><p>2. Ansible <strong>cấu hình server</strong> đó (cài Docker, Nginx, deploy app).</p><p>→ Bổ sung nhau, tạo quy trình IaC hoàn chỉnh từ tạo hạ tầng → cấu hình → deploy.</p>"
      },
      {
        question: "Prometheus thu thập metrics theo cơ chế nào? Vai trò của Exporter, Alertmanager, Grafana.",
        answer: "<p>Prometheus dùng cơ chế <strong>Pull</strong>: chủ động gọi HTTP GET tới <code>/metrics</code> của target theo chu kỳ.</p><br><p>• <strong>Exporter:</strong> Bộ chuyển đổi metrics. Hệ thống không hỗ trợ sẵn (MySQL, Linux) → Exporter chuyển sang format Prometheus. VD: Node Exporter thu thập CPU/RAM.</p><p>• <strong>Alertmanager:</strong> Nhận alert rules từ Prometheus → gửi cảnh báo qua Slack/Email/PagerDuty.</p><p>• <strong>Grafana:</strong> Trực quan hóa dữ liệu bằng Dashboard (biểu đồ, gauge). Kết nối Prometheus làm data source.</p>"
      },
      {
        question: "Giải thích tính Idempotence trong Ansible. Tại sao quan trọng?",
        answer: "<p><strong>Idempotence (Lũy đẳng)</strong> = chạy playbook nhiều lần vẫn cho cùng kết quả, không gây tác dụng phụ.</p><br><p><strong>Ví dụ:</strong> Task cài Nginx — nếu Nginx đã có → Ansible bỏ qua, không cài lại. Trạng thái: <code>ok</code> thay vì <code>changed</code>.</p><br><p><strong>Tại sao quan trọng?</strong></p><p>• An toàn khi chạy lại: config không bị đè, service không restart vô cớ.</p><p>• Đảm bảo hệ thống luôn đúng trạng thái mong muốn (Desired State).</p><p>• Giảm rủi ro downtime trong production.</p>"
      }
    ]
  },
  essay_cloud: {
    title: "Bộ Đề: Cloud Computing (AWS & Azure)",
    description: "Các dịch vụ AWS, Azure, kiến trúc VPC và mô hình Cloud.",
    icon: "☁️",
    questions: [
      {
        question: "Phân biệt 3 mô hình dịch vụ Cloud: IaaS, PaaS, SaaS.",
        answer: "<p>• <strong>IaaS (Infrastructure as a Service):</strong> Cung cấp hạ tầng ảo (VM, network, storage). User quản lý: OS, runtime, app, data. VD: AWS EC2, Azure VM.</p><p>• <strong>PaaS (Platform as a Service):</strong> Nền tảng có sẵn, dev chỉ cần ném code vào. User quản lý: app + data. VD: Heroku, AWS Elastic Beanstalk.</p><p>• <strong>SaaS (Software as a Service):</strong> Phần mềm hoàn chỉnh dùng qua web. User chỉ dùng, không quản lý gì. VD: Gmail, Office 365, Slack.</p><br><p><strong>Tóm tắt:</strong> IaaS = tự build từ đầu, PaaS = chỉ viết code, SaaS = chỉ xài.</p>"
      },
      {
        question: "Trình bày kiến trúc mạng cơ bản trên AWS: VPC, Subnet, IGW, NAT, SG, NACL.",
        answer: "<p>• <strong>VPC:</strong> Mạng ảo riêng biệt trên AWS. Có dải CIDR (VD: 10.0.0.0/16).</p><p>• <strong>Public Subnet:</strong> Có route tới Internet Gateway → EC2 truy cập được Internet. Đặt web server.</p><p>• <strong>Private Subnet:</strong> Không có route ra Internet trực tiếp. Đặt DB, backend. Ra ngoài qua NAT Gateway.</p><p>• <strong>Internet Gateway (IGW):</strong> Cổng kết nối VPC ↔ Internet.</p><p>• <strong>NAT Gateway:</strong> Cho Private Subnet gọi ra ngoài (download package) nhưng ngoài không gọi vào được.</p><p>• <strong>Security Group:</strong> Firewall mức Instance. Chỉ có Allow rules. Stateful.</p><p>• <strong>NACL:</strong> Firewall mức Subnet. Có cả Allow + Deny rules. Stateless.</p>"
      },
      {
        question: "Azure DevOps gồm những dịch vụ gì? Nêu chức năng từng dịch vụ.",
        answer: "<p>Azure DevOps là bộ công cụ cho toàn bộ vòng đời phần mềm:</p><br><p>• <strong>Azure Boards:</strong> Quản lý dự án Agile (Kanban, Sprint, Backlog). ≈ Jira.</p><p>• <strong>Azure Repos:</strong> Lưu trữ mã nguồn, hỗ trợ cả Git và TFVC. ≈ GitHub.</p><p>• <strong>Azure Pipelines:</strong> CI/CD tự động (build, test, deploy). ≈ Jenkins, GitHub Actions.</p><p>• <strong>Azure Test Plans:</strong> Quản lý test cases, chạy test thủ công/tự động. ≈ TestRail.</p><p>• <strong>Azure Artifacts:</strong> Host packages nội bộ (NuGet, npm, Maven). ≈ Nexus.</p>"
      }
    ]
  }
};


module.exports = { quizSets };