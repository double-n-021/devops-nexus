const quizSets = {
  "hki_2025_2026": {
    "title": "Đề HKI 2025 - 2026",
    "description": "Đề thi chính thức của học kỳ trước. Gồm 35 câu hỏi trắc nghiệm.",
    "questions": [
      {
        "question": "Lệnh nào dùng để khởi tạo một Git repository trong thư mục hiện tại?",
        "options": [
          "git create",
          "git init",
          "git new",
          "git start"
        ],
        "correct": 1,
        "explanation": "`git init` khởi tạo một Git repository mới.",
        "wrongExplanations": [
          "Lệnh `git create` không tồn tại hoặc sai cú pháp chuẩn.",
          "",
          "Lệnh `git new` không tồn tại hoặc sai cú pháp chuẩn.",
          "Lệnh `git start` không tồn tại hoặc sai cú pháp chuẩn."
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "Lệnh cơ bản",
        "referenceSectionId": "lệnh-cơ-bản-essential-commands"
      },
      {
        "question": "Lệnh nào dùng để push repository hiện tại lên remote `origin`?",
        "options": [
          "git send origin master",
          "git upload origin main",
          "git push origin main",
          "git commit origin main"
        ],
        "correct": 2,
        "explanation": "`git push <remote> <branch>`",
        "wrongExplanations": [
          "Lệnh `git send origin master` không tồn tại hoặc sai cú pháp chuẩn.",
          "Lệnh `git upload origin main` không tồn tại hoặc sai cú pháp chuẩn.",
          "",
          "Lệnh git commit chỉ lưu thay đổi ở local (trên máy cá nhân), không bao gồm tác vụ đẩy code lên server (remote origin)."
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "⭐ Các lệnh Remote quan trọng",
        "referenceSectionId": "các-lệnh-remote-quan-trọng"
      },
      {
        "question": "Tham số bắt buộc khi khai báo biến Terraform?",
        "options": [
          "Bắt buộc khai báo tham số type",
          "Bắt buộc khai báo tham số default",
          "Bắt buộc khai báo tham số description",
          "Không có tham số nào là bắt buộc"
        ],
        "correct": 3,
        "explanation": "Chỉ cần tên biến, các thuộc tính kia là tuỳ chọn.",
        "wrongExplanations": [
          "Sai ở `type`. Không khai báo type thì Terraform tự gán là kiểu `any`.",
          "Sai ở `default`. Không có default thì biến sẽ yêu cầu nhập thủ công khi chạy.",
          "Sai ở `description`. Đây chỉ là tham số chú thích bổ sung.",
          ""
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Lệnh xem trước tài nguyên sẽ được tạo trong Terraform?",
        "options": [
          "terraform apply",
          "terraform plan",
          "terraform validate",
          "terraform show"
        ],
        "correct": 1,
        "explanation": "`terraform plan` tạo execution plan.",
        "wrongExplanations": [
          "Lệnh terraform apply sẽ áp dụng thực thi thay đổi hạ tầng ngay lập tức, chứ không chỉ in ra kế hoạch như lệnh terraform plan.",
          "",
          "Lệnh terraform validate chỉ dùng để kiểm tra tính hợp lệ của cú pháp file code, không chạy hay áp dụng hạ tầng thực tế.",
          "Lệnh terraform show dùng để in ra trạng thái (state) hiện hành, không có tính năng tạo hoặc xóa hạ tầng."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Kiểu Primitive Type trong Terraform?",
        "options": [
          "list",
          "map",
          "string",
          "object"
        ],
        "correct": 2,
        "explanation": "string là Primitive. Các cái kia là Complex.",
        "wrongExplanations": [
          "Kiểu list (danh sách) lưu trữ mảng các giá trị theo thứ tự, ví dụ: [\"a\", \"b\"].",
          "Kiểu map lưu trữ dữ liệu dưới dạng cặp key-value, ví dụ: { env = \"dev\" }.",
          "",
          "Kiểu object trong Terraform cho phép nhóm nhiều kiểu dữ liệu khác nhau vào cùng một cấu trúc phức tạp."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Thành phần KHÔNG được xử lý khi chạy `terraform refresh`?",
        "options": [
          "State file",
          "Output values",
          "Resource attributes",
          "Provider configuration"
        ],
        "correct": 3,
        "explanation": "Provider config là tĩnh, không được cập nhật bởi lệnh refresh.",
        "wrongExplanations": [
          "Đặc điểm / tính chất \"State file\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          "Đặc điểm / tính chất \"Output values\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          "Đặc điểm / tính chất \"Resource attributes\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          ""
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Câu nào KHÔNG đúng về GitHub Actions?",
        "options": [
          "Định nghĩa pipelines bằng ngôn ngữ YAML",
          "Một workflow có thể chứa nhiều jobs",
          "Các jobs mặc định chạy tuần tự với nhau",
          "Action có thể chạy trên runner tự quản lý"
        ],
        "correct": 2,
        "explanation": "Mặc định chạy song song. Dùng needs để chạy tuần tự.",
        "wrongExplanations": [
          "Đúng. Mọi workflow của Github Actions đều dùng YAML.",
          "Đúng. Một file YAML có thể chứa nhiều khối job độc lập.",
          "",
          "Đúng. Github cung cấp Self-hosted runner để chạy trên server riêng."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Hệ điều hành KHÔNG được GitHub hỗ trợ cho hosted runner?",
        "options": [
          "Ubuntu Linux",
          "Windows Server",
          "macOS",
          "CentOS"
        ],
        "correct": 3,
        "explanation": "CentOS không nằm trong danh sách runner được cung cấp sẵn.",
        "wrongExplanations": [
          "Đặc điểm / tính chất \"Ubuntu Linux\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          "Đặc điểm / tính chất \"Windows Server\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          "Đặc điểm / tính chất \"macOS\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          ""
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Mối quan tâm chính khi dùng Community Actions?",
        "options": [
          "Rủi ro liên quan đến hiệu suất thực thi chậm",
          "Rủi ro liên quan đến bảo mật và mã độc",
          "Rủi ro liên quan đến xung đột phiên bản",
          "Rủi ro liên quan đến chi phí bản quyền"
        ],
        "correct": 1,
        "explanation": "Code từ bên thứ 3 có thể chứa mã độc.",
        "wrongExplanations": [
          "Sai. Hiệu suất phụ thuộc vào hệ thống Runner, không phải nội dung Action.",
          "",
          "Sai. Ta có thể chỉ định rõ tag version để tránh xung đột.",
          "Sai. Community Actions đa số đều là mã nguồn mở miễn phí."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Công việc đơn lẻ trong Jenkins gọi là gì?",
        "options": [
          "Pipeline",
          "Stage",
          "Job",
          "Node"
        ],
        "correct": 2,
        "explanation": "Job là đơn vị cơ bản đại diện cho một tác vụ.",
        "wrongExplanations": [
          "Cấu trúc chuẩn là Pipeline bọc bên ngoài, bên trong chứa nhiều Stages (giai đoạn).",
          "Cấu trúc chuẩn là mỗi Stage chứa nhiều Steps (bước thực thi nhỏ nhất).",
          "",
          "Thuật ngữ Node trong CI/CD ám chỉ môi trường/máy con (Agent) nơi code thực sự được biên dịch."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Pipeline có cách viết giống Freestyle Job?",
        "options": [
          "Declarative Pipeline",
          "Scripted Pipeline",
          "Multibranch Pipeline",
          "Blue Ocean"
        ],
        "correct": 0,
        "explanation": "Declarative Pipeline có cấu trúc rõ ràng dạng block.",
        "wrongExplanations": [
          "",
          "Scripted Pipeline sử dụng ngôn ngữ Groovy rất linh hoạt và tự do, trái ngược với cấu trúc khai báo cứng nhắc của Declarative Pipeline.",
          "Multibranch Pipeline sinh ra để tự động quét và tạo CI cho nhiều nhánh (branch) cùng lúc.",
          "Blue Ocean là giao diện UI thế hệ mới của Jenkins, giúp trực quan hóa Pipeline tốt hơn giao diện cổ điển."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Loại Job có sẵn trong Jenkins?",
        "options": [
          "Freestyle project",
          "Docker Pipeline",
          "Kubernetes Job",
          "Terraform Job"
        ],
        "correct": 0,
        "explanation": "Freestyle là mặc định. Các cái kia cần plugin.",
        "wrongExplanations": [
          "",
          "Docker Pipeline là một plugin mở rộng của Jenkins, không phải là lệnh terminal hay plugin cốt lõi bắt buộc.",
          "Kubernetes Job dùng để chạy các tác vụ chạy 1 lần rồi kết thúc (batch processing), không phải để duy trì ứng dụng liên tục.",
          "Không có khái niệm 'Terraform Job' mặc định trong Jenkins, Terraform thường được cấu hình chạy bên trong Pipeline."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "EC2 tính phí theo giờ không cam kết?",
        "options": [
          "Reserved Instances",
          "On-Demand Instances",
          "Dedicated Hosts",
          "Savings Plans"
        ],
        "correct": 1,
        "explanation": "On-Demand tính phí theo giờ, linh hoạt.",
        "wrongExplanations": [
          "Đây là loại hình thanh toán yêu cầu cam kết thuê dài hạn 1 đến 3 năm để được nền tảng giảm giá.",
          "",
          "Dedicated Hosts nghĩa là thuê trọn một máy chủ vật lý riêng biệt, hoàn toàn không dùng chung tài nguyên với bên khác.",
          "Đặc điểm / tính chất \"Savings Plans\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Dịch vụ AWS triển khai CSDL quan hệ?",
        "options": [
          "Amazon S3",
          "Amazon RDS",
          "Amazon CloudFront",
          "Amazon SQS"
        ],
        "correct": 1,
        "explanation": "RDS quản lý DB quan hệ.",
        "wrongExplanations": [
          "Amazon S3 là dịch vụ lưu trữ đối tượng (object storage) không giới hạn dung lượng của AWS.",
          "",
          "CloudFront là mạng phân phối nội dung (CDN) giúp tăng tốc độ tải trang toàn cầu.",
          "Amazon SQS là dịch vụ Hàng đợi thông điệp (Message Queue), không phải dịch vụ lưu trữ dữ liệu chính."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Từ chối quyền truy cập IP cụ thể trong AWS?",
        "options": [
          "Thiết lập Security Group với Deny Rule",
          "Thiết lập Network ACL với Deny Rule",
          "Thiết lập IAM Policy với Deny Rule",
          "Thiết lập Route Table với Deny Rule"
        ],
        "correct": 1,
        "explanation": "NACL hỗ trợ Deny rule, SG chỉ có Allow.",
        "wrongExplanations": [
          "Sai ở `Security Group`. SG chỉ hỗ trợ các luật cho phép (Allow), không hỗ trợ cấm (Deny).",
          "",
          "Sai ở `IAM`. IAM quản lý quyền User/Role tương tác với API của AWS, không lọc gói tin mạng IP.",
          "Sai ở `Route Table`. Bảng định tuyến dùng để chỉ đường đi, không dùng để cấm IP cụ thể."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Lệnh tải đối tượng lên S3?",
        "options": [
          "aws s3 cp file.txt s3://my-bucket/",
          "aws ec2 upload",
          "aws rds put",
          "aws s3 mount"
        ],
        "correct": 0,
        "explanation": "aws s3 cp dùng để copy file lên bucket.",
        "wrongExplanations": [
          "",
          "Amazon EC2 là dịch vụ cho thuê máy chủ ảo linh hoạt trên đám mây của AWS.",
          "Lệnh `aws rds put` không tồn tại hoặc sai cú pháp chuẩn.",
          "Amazon S3 là dịch vụ lưu trữ đối tượng (object storage) không giới hạn dung lượng của AWS."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Cloud hỗ trợ AWS kết hợp data center tại chỗ?",
        "options": [
          "Public Cloud",
          "Private Cloud",
          "Hybrid Cloud",
          "Community Cloud"
        ],
        "correct": 2,
        "explanation": "Hybrid kết hợp On-prem và Public Cloud.",
        "wrongExplanations": [
          "Đây là môi trường Public Cloud (như AWS, Azure), tài nguyên hạ tầng được chia sẻ với vô số tổ chức.",
          "Private Cloud là đám mây nội bộ, do một tổ chức tự xây dựng phần cứng và quản lý độc quyền.",
          "",
          "Community Cloud là đám mây chia sẻ cho một nhóm nhỏ tổ chức có chung lĩnh vực/mục tiêu."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Load Balancer Layer 4 trên AWS?",
        "options": [
          "ALB",
          "NLB",
          "CLB",
          "GWLB"
        ],
        "correct": 1,
        "explanation": "NLB hoạt động Layer 4 TCP/UDP.",
        "wrongExplanations": [
          "ALB (Application Load Balancer) là bộ cân bằng tải hoạt động ở tầng 7 (HTTP/HTTPS) để chia luồng traffic.",
          "",
          "CLB (Classic Load Balancer) là bộ cân bằng tải thế hệ cũ của AWS, hiện ít được sử dụng.",
          "Gateway Load Balancer chuyên dùng để định tuyến luồng mạng xuyên qua các thiết bị tường lửa ảo."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Liên kết tài khoản thanh toán và tài nguyên Azure?",
        "options": [
          "Resource Group",
          "Subscription",
          "Management Group",
          "Azure AD"
        ],
        "correct": 1,
        "explanation": "Subscription chứa thông tin thanh toán.",
        "wrongExplanations": [
          "Resource Group (Nhóm tài nguyên) là một thư mục logic để gom nhóm các dịch vụ liên quan với nhau trong một dự án.",
          "",
          "Management Group dùng để quản lý hàng loạt các Subscription và áp dụng chính sách (Policy) quy mô lớn.",
          "Azure AD (nay là Entra ID) là dịch vụ quản lý danh tính, phân quyền và bảo mật tài khoản người dùng."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Mục đích của Docker Registry?",
        "options": [
          "Khởi tạo và thực thi các Docker Container",
          "Cấu hình và quản lý các Docker Network",
          "Lưu trữ và phân phối các Docker Images",
          "Biên dịch và tối ưu các file Dockerfile"
        ],
        "correct": 2,
        "explanation": "Nơi lưu trữ Docker Images như DockerHub.",
        "wrongExplanations": [
          "Sai. Nhiệm vụ này là của Docker Engine (Daemon).",
          "Sai. Đây là nhiệm vụ của thành phần mạng nội bộ Docker.",
          "",
          "Sai. Nhiệm vụ build image là của lệnh `docker build`, không phải Registry."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Cách dùng Multi-stage build?",
        "options": [
          "Sử dụng nhiều file Dockerfile trong một project",
          "Sử dụng nhiều lệnh FROM trong 1 Dockerfile",
          "Sử dụng nhiều file docker-compose.yml",
          "Sử dụng lệnh docker squash để nén image"
        ],
        "correct": 1,
        "explanation": "Nhiều FROM giúp build image sạch sẽ nhẹ nhàng.",
        "wrongExplanations": [
          "Sai. Multi-stage tích hợp mọi thứ vào DUY NHẤT một file Dockerfile.",
          "",
          "Sai. Docker compose dùng để cấu hình chạy container, không liên quan đến quá trình build.",
          "Sai. Squash là kĩ thuật nén layer cũ, không phải là Multi-stage."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Lệnh xác định vị trí volume trên host?",
        "options": [
          "docker volume ls",
          "docker volume inspect <volume_name>",
          "docker volume find",
          "docker volume path"
        ],
        "correct": 1,
        "explanation": "inspect trả JSON chứa thuộc tính Mountpoint.",
        "wrongExplanations": [
          "Lệnh 'docker volume ls' chỉ dùng để liệt kê danh sách tên các volume, không hiển thị chi tiết đường dẫn Mountpoint trên host vật lý.",
          "",
          "Lệnh `docker volume find` không tồn tại hoặc sai cú pháp chuẩn.",
          "Lệnh `docker volume path` không tồn tại hoặc sai cú pháp chuẩn."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Service cho phép Pod nội bộ truy cập Pod khác?",
        "options": [
          "NodePort",
          "LoadBalancer",
          "ClusterIP",
          "ExternalName"
        ],
        "correct": 2,
        "explanation": "ClusterIP chỉ có thể truy cập nội bộ trong cluster.",
        "wrongExplanations": [
          "NodePort sẽ mở một port (từ 30000-32767) thẳng ra ngoài máy chủ vật lý (Node) để có thể truy cập từ IP Public.",
          "LoadBalancer sẽ tự động gọi API của nhà cung cấp Cloud để cấp một IP Public và cân bằng tải từ ngoài vào.",
          "",
          "ExternalName dùng để trỏ một service mạng nội bộ ra một domain DNS Internet bên ngoài."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Service mở port trên mỗi Node cho truy cập từ bên ngoài?",
        "options": [
          "ClusterIP",
          "NodePort",
          "Ingress",
          "Headless"
        ],
        "correct": 1,
        "explanation": "NodePort mở 1 port vật lý trên tất cả nodes.",
        "wrongExplanations": [
          "ClusterIP chỉ cung cấp IP nội bộ, khiến ứng dụng chỉ có thể giao tiếp bên trong cụm K8s, không thể ra Internet.",
          "",
          "Ingress là cổng giao tiếp HTTP/HTTPS nâng cao, điều hướng traffic dựa trên tên miền (Domain) hoặc URL path.",
          "Headless Service dùng để giao tiếp trực tiếp với từng Pod thông qua DNS mà không cần qua Load Balancer."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Điều gì xảy ra khi chưa cài CNI Plugin K8s?",
        "options": [
          "Các Pod sẽ ở trạng thái Pending / NotReady",
          "Các Pod sẽ ở trạng thái CrashLoopBackOff",
          "Các Pod sẽ ở trạng thái ImagePullBackOff",
          "Các Pod sẽ ở trạng thái Terminating / Failed"
        ],
        "correct": 0,
        "explanation": "Không có CNI Pod sẽ không có stack mạng và NotReady.",
        "wrongExplanations": [
          "",
          "Sai. CrashLoopBackOff xảy ra khi container lỗi code bên trong.",
          "Sai. ImagePullBackOff xảy ra khi sai tên image hoặc không có quyền kéo.",
          "Sai. Terminating là trạng thái khi bị xóa."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Đối tượng K8s quản lý giao tiếp giữa Pods?",
        "options": [
          "ConfigMap",
          "Service",
          "PersistentVolume",
          "Secret"
        ],
        "correct": 1,
        "explanation": "Service cung cấp điểm truy cập mạng tĩnh cho Pod.",
        "wrongExplanations": [
          "ConfigMap lưu trữ các dữ liệu cấu hình dưới dạng key-value không bảo mật.",
          "",
          "PersistentVolume (PV) dùng để lưu trữ dữ liệu vĩnh viễn, tránh mất mát khi container bị khởi động lại.",
          "Secret dùng để lưu trữ các thông tin nhạy cảm (mật khẩu, token, SSH key) và được mã hóa bằng Base64."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Nguyên tắc cốt lõi GitOps?",
        "options": [
          "Jenkins là Single Source of Truth duy nhất",
          "Docker là Single Source of Truth duy nhất",
          "Git là Single Source of Truth duy nhất",
          "Ansible là Single Source of Truth duy nhất"
        ],
        "correct": 2,
        "explanation": "Git chứa cấu hình chuẩn xác duy nhất của hệ thống.",
        "wrongExplanations": [
          "Sai. Jenkins quản lý pipeline CI, không lưu cấu hình trạng thái.",
          "Sai. Docker chỉ đóng gói image ứng dụng.",
          "",
          "Sai. Ansible là công cụ vận hành, không phải kho lưu trữ chân lý."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Thành phần ArgoCD monitor Git repo?",
        "options": [
          "Application Controller",
          "API Server",
          "Repo Server",
          "Redis Cache"
        ],
        "correct": 0,
        "explanation": "Application Controller so sánh state cluster và git.",
        "wrongExplanations": [
          "",
          "API Server là cổng giao tiếp duy nhất của Kubernetes, mọi thành phần khác đều phải gọi đến nó.",
          "Chức năng của nó giống như một worker đơn thuần chỉ chuyên clone mã nguồn từ Git về và build.",
          "Redis Cache là cơ sở dữ liệu in-memory dùng để tăng tốc truy xuất dữ liệu, không đóng vai trò quản lý hay điều phối hạ tầng."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Declarative Configuration là gì?",
        "options": [
          "Mô tả chi tiết từng bước thủ công để hệ thống thực thi",
          "Mô tả trạng thái cuối cùng mong muốn để hệ thống thực thi",
          "Mô tả các tập lệnh bash phức tạp để hệ thống thực thi",
          "Mô tả các tệp tin cấu hình bảo mật để hệ thống thực thi"
        ],
        "correct": 1,
        "explanation": "Khai báo WHAT, thay vì HOW.",
        "wrongExplanations": [
          "Sai. Đây là mô hình Imperative (Mệnh lệnh).",
          "",
          "Sai. Declarative dùng YAML tĩnh (cấu trúc dữ liệu), không dùng lệnh script.",
          "Sai. Khái niệm này bao trùm toàn bộ hạ tầng (Server, Network...), không chỉ riêng bảo mật."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Ansible dùng để làm gì?",
        "options": [
          "Quản lý hạ tầng mạng ảo và giám sát hệ thống",
          "Quản lý mã nguồn dự án và CI/CD Pipeline",
          "Quản lý cấu hình máy chủ và tự động hóa",
          "Quản lý lưu trữ dữ liệu và xây Docker Image"
        ],
        "correct": 2,
        "explanation": "Configuration management & Automation.",
        "wrongExplanations": [
          "Sai. Giám sát hệ thống là nhiệm vụ của Prometheus/Grafana.",
          "Sai. CI/CD quản lý mã nguồn là nhiệm vụ của Git/Jenkins.",
          "",
          "Sai. Build image là việc của Docker."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Ansible viết bằng ngôn ngữ nào?",
        "options": [
          "Ruby",
          "Go",
          "Python",
          "Java"
        ],
        "correct": 2,
        "explanation": "Viết và chạy bằng Python.",
        "wrongExplanations": [
          "Ruby là một ngôn ngữ lập trình, nó không liên quan trực tiếp đến công cụ trong câu hỏi.",
          "Go (Golang) là ngôn ngữ lập trình được dùng để viết ra Docker và Kubernetes, nhưng nó không phải đáp án cần tìm.",
          "",
          "Java là ngôn ngữ lập trình phổ biến để viết ứng dụng doanh nghiệp, không phải khái niệm DevOps được hỏi."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Playbook trong Ansible?",
        "options": [
          "File văn bản chứa danh sách các máy chủ IP",
          "File YAML định nghĩa cấu hình và các tasks",
          "File thực thi nhị phân chứa các Ansible plugin",
          "File HTML hiển thị giao diện Web quản trị UI"
        ],
        "correct": 1,
        "explanation": "Playbook định nghĩa các hành động (tasks) bằng YAML.",
        "wrongExplanations": [
          "Sai. File chứa IP gọi là Inventory file.",
          "",
          "Sai. Plugin của Ansible thường viết bằng Python.",
          "Sai. Ansible không cung cấp giao diện Web mặc định qua file Playbook (Cái đó là Ansible Tower)."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Lệnh kiểm tra phiên bản Ansible?",
        "options": [
          "ansible -v",
          "ansible --version",
          "ansible version",
          "ansible check"
        ],
        "correct": 1,
        "explanation": "`ansible --version` in thông tin bản cài đặt.",
        "wrongExplanations": [
          "Lệnh chạy verbose",
          "",
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent.",
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Khái niệm Prometheus?",
        "options": [
          "Hệ thống giám sát (monitoring) hoạt động theo Push model",
          "Hệ thống giám sát (monitoring) hoạt động theo Pull model",
          "Hệ thống giám sát (monitoring) hoạt động theo Event model",
          "Hệ thống giám sát (monitoring) hoạt động theo Stream model"
        ],
        "correct": 1,
        "explanation": "Hệ thống giám sát lấy dữ liệu chủ động (pull metrics).",
        "wrongExplanations": [
          "Sai ở `Push`. Prometheus chủ động đi kéo dữ liệu về, không đứng chờ nhận dữ liệu.",
          "",
          "Sai. Event model thiên về các hệ thống như ElasticSearch/Logstash.",
          "Sai. Stream model không phải là đặc tính gốc của Prometheus."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Tại sao cần Exporter trong Prometheus?",
        "options": [
          "Chuyển đổi dữ liệu mã hóa sang chuẩn Prometheus format",
          "Chuyển đổi dữ liệu nhật ký logs sang chuẩn Prometheus format",
          "Chuyển đổi dữ liệu số liệu metrics sang chuẩn Prometheus format",
          "Chuyển đổi dữ liệu cảnh báo alerts sang chuẩn Prometheus format"
        ],
        "correct": 2,
        "explanation": "Nó dịch dữ liệu ứng dụng sang định dạng Prometheus đọc được.",
        "wrongExplanations": [
          "Sai ở `mã hóa`. Exporter không làm việc với mã hóa.",
          "Sai ở `nhật ký logs`. Prometheus không thu thập logs (việc đó là của Loki/ELK).",
          "",
          "Sai ở `cảnh báo alerts`. Alert do Prometheus xử lý độc lập qua AlertManager."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      }
    ]
  },
  "on_tap_1": {
    "title": "Đề Ôn Tập Số 01",
    "description": "Bộ đề ôn tập 35 câu hỏi thực tế với kiến thức chuyên sâu.",
    "questions": [
      {
        "question": "Mô hình văn hóa CAMS trong DevOps?",
        "options": [
          "Culture, Automation, Measurement, Sharing",
          "Continuous, Agile, Monitoring, Security",
          "Collaboration, Automation, Monitoring, Scalability",
          "Coding, Automation, Management, Support"
        ],
        "correct": 0,
        "explanation": "CAMS là 4 trụ cột văn hóa của DevOps.",
        "wrongExplanations": [
          "",
          "Monitoring dùng để giám sát sức khỏe máy chủ, CPU, RAM (ví dụ: Prometheus, Zabbix).",
          "Monitoring dùng để giám sát sức khỏe máy chủ, CPU, RAM (ví dụ: Prometheus, Zabbix).",
          "Bộ từ khóa này không tạo thành 5 trụ cột CALMS kinh điển của văn hóa DevOps."
        ],
        "referenceFile": "01_DevOps_Introduction.md"
      },
      {
        "question": "Trạng thái 'Detached HEAD' trong Git xảy ra khi nào?",
        "options": [
          "Khi xóa nhánh master",
          "Khi checkout trực tiếp vào một commit thay vì một nhánh",
          "Khi push bị lỗi conflict",
          "Khi clone repo trống"
        ],
        "correct": 1,
        "explanation": "Checkout 1 mã commit hash sẽ tách bạn khỏi đỉnh nhánh.",
        "wrongExplanations": [
          "Nhánh master/main hoàn toàn có thể bị xóa ở local (git branch -D). Tuy nhiên trên GitHub/GitLab nó thường được thiết lập là Protected Branch nên không cho phép xóa remote. Dù sao, xóa nhánh chính không phải là nguyên nhân hay cách giải quyết của Detached HEAD.",
          "",
          "Lỗi conflict chỉ xảy ra khi gộp code (merge/pull) ở hai nhánh có dòng chữ đối nghịch nhau, không xảy ra lúc đẩy (push) thông thường.",
          "Khi clone một repository hoàn toàn mới và trống rỗng (Empty), nó chưa có bất kỳ commit nào tồn tại để có thể checkout lỗi."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Lệnh tạo và chuyển sang nhánh mới trong Git?",
        "options": [
          "git switch new-branch",
          "git branch new-branch",
          "git checkout -b new-branch",
          "git move new-branch"
        ],
        "correct": 2,
        "explanation": "`checkout -b` tạo và nhảy sang nhánh mới ngay lập tức.",
        "wrongExplanations": [
          "Lệnh switch thiếu cờ -c",
          "Lệnh này tạo nhánh con phân kỳ thành công nhưng con trỏ vị trí hiện tại (HEAD) của bạn vẫn chưa di chuyển khỏi nơi xuất phát (muốn chuyển thì dùng git checkout/switch).",
          "",
          "Lệnh `git move new-branch` không tồn tại hoặc sai cú pháp chuẩn."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Tùy chọn -v trong lệnh 'docker run -v /host:/container' có tác dụng?",
        "options": [
          "Hiển thị log verbose",
          "Mount thư mục host vào container (Volume)",
          "Khai báo version image",
          "Xác thực mạng ảo (VLAN)"
        ],
        "correct": 1,
        "explanation": "Tùy chọn -v dùng để bind mount volume.",
        "wrongExplanations": [
          "Thực ra lệnh này mặc định chỉ in log gọn gàng, nó sẽ không in ra toàn bộ tiến trình chi tiết (verbose) trừ khi bạn thêm cờ (flag) cụ thể.",
          "",
          "Phiên bản cụ thể của một image Docker luôn được định danh bằng hậu tố :tag (ví dụ :latest, :v1.0.3).",
          "Để gắn một container vào một mạng ảo tách biệt trong Docker, bạn phải dùng tham số truyền vào là `--network`."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Lệnh 'docker rmi' dùng để làm gì?",
        "options": [
          "Xóa container đang chạy",
          "Xóa toàn bộ mạng Docker",
          "Xóa Image",
          "Khởi động lại Docker daemon"
        ],
        "correct": 2,
        "explanation": "Remove Image (rmi) dùng để xóa file ảnh.",
        "wrongExplanations": [
          "Việc 'Xóa container đang chạy' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "Lệnh network rm",
          "",
          "Lệnh `systemctl restart docker` dùng để khởi động lại toàn bộ tiến trình Docker Daemon trên máy chủ, sẽ làm gián đoạn mọi container đang chạy."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Trong K8s, Ingress controller hoạt động ở tầng nào của mô hình OSI?",
        "options": [
          "Tầng 3 (Network)",
          "Tầng 4 (Transport)",
          "Tầng 7 (Application)",
          "Tầng 2 (Data Link)"
        ],
        "correct": 2,
        "explanation": "Ingress xử lý HTTP/HTTPS routing, thuộc Layer 7.",
        "wrongExplanations": [
          "Tầng 3 (Network Layer) chịu trách nhiệm định tuyến IP (Router, IP Protocol).",
          "Cơ chế này hoạt động ở Tầng 4 (TCP/UDP), nó không có khả năng đọc hiểu gói tin HTTP thông minh như Ingress Controller.",
          "",
          "Tầng 2 (Data Link Layer) hoạt động qua địa chỉ MAC (Switch Ethernet)."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Lệnh 'kubectl get pods -n kube-system' có ý nghĩa gì?",
        "options": [
          "Xóa tất cả pods ở hệ thống",
          "Lấy danh sách pods trong namespace kube-system",
          "Tạo namespace mới",
          "Xem log của hệ thống"
        ],
        "correct": 1,
        "explanation": "Cờ -n chỉ định namespace cụ thể để thao tác.",
        "wrongExplanations": [
          "Đây chỉ là lệnh get (lấy thông tin read-only), hoàn toàn vô hại và tuyệt đối không thể xóa hay phá hủy dữ liệu của hệ thống.",
          "",
          "Lệnh là create ns",
          "Xem log thủ công là phương pháp bị động. DevOps hướng tới dùng ELK hoặc Prometheus để tự động cảnh báo lỗi."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "K8s Deployment khác K8s Pod ở điểm chính nào?",
        "options": [
          "Pod có thể tự phục hồi, Deployment thì không",
          "Deployment quản lý Replicas và Rollout update cho Pods",
          "Deployment chỉ chạy được 1 container",
          "Pod là mạng, Deployment là tính toán"
        ],
        "correct": 1,
        "explanation": "Deployment cung cấp cơ chế quản lý vòng đời, scale và update cho các Pods.",
        "wrongExplanations": [
          "Sai, thực tế Deployment mới là thành phần quản lý và tự động phục hồi các Pod nếu chúng bị chết.",
          "",
          "Pod là đơn vị nhỏ nhất trong K8s và nó được thiết kế để hoàn toàn có thể chạy nhiều container chia sẻ chung mạng cùng lúc bên trong nó.",
          "Cả hai thuật ngữ này đều thuộc nhóm quản lý năng lực tính toán (Compute resource), không phải cấu hình định tuyến luồng mạng."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Jenkins 'Master' Node chịu trách nhiệm chính gì?",
        "options": [
          "Chạy tất cả các build job",
          "Lưu source code của lập trình viên",
          "Phân phối công việc và quản lý UI",
          "Biên dịch mã C++"
        ],
        "correct": 2,
        "explanation": "Master chỉ nên điều phối và giữ trạng thái, Agents mới là người chạy job.",
        "wrongExplanations": [
          "Để hệ thống ổn định và không sập, mọi tác vụ nặng (Build/Test) phải luôn được giao cho Worker/Agent chạy, node Master chỉ làm nhiệm vụ điều phối nhẹ.",
          "Đó là chức năng lõi của một hệ thống quản lý mã nguồn (SCM) như GitHub/GitLab, công cụ này không được sinh ra để chứa mã nguồn.",
          "",
          "Việc biên dịch (Compile) mã C++ hoàn toàn do môi trường cấu hình của máy tính (Agent) đó quyết định, không phụ thuộc hệ thống CI."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Plugin nào bắt buộc phải có để sử dụng Declarative Pipeline?",
        "options": [
          "Docker Pipeline",
          "Git Plugin",
          "Pipeline Plugin",
          "Blue Ocean"
        ],
        "correct": 2,
        "explanation": "Pipeline plugin là lõi hỗ trợ chức năng as code trong Jenkins.",
        "wrongExplanations": [
          "Docker Pipeline là một plugin mở rộng của Jenkins, không phải là lệnh terminal hay plugin cốt lõi bắt buộc.",
          "Git Plugin cung cấp kết nối Git cho Jenkins, nhưng bản thân nó không mang chức năng hỗ trợ cấu trúc Declarative Pipeline.",
          "",
          "Blue Ocean là giao diện UI thế hệ mới của Jenkins, giúp trực quan hóa Pipeline tốt hơn giao diện cổ điển."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Trong Jenkinsfile, khối lệnh 'post' dùng làm gì?",
        "options": [
          "Chạy cấu hình trước khi build",
          "Thực thi hành động sau khi pipeline/stage kết thúc (như gửi mail)",
          "Xóa node",
          "Đẩy code lên Production"
        ],
        "correct": 1,
        "explanation": "Post block cho phép chạy dọn dẹp hoặc thông báo khi success/failure.",
        "wrongExplanations": [
          "Quy trình này không chuẩn. Trong CI, việc kiểm tra mã nguồn (linting) và build luôn diễn ra trước khi chạy cấp phát hạ tầng cấu hình.",
          "",
          "Công cụ tích hợp (CI) không có đặc quyền cấp hệ thống để tự ý xóa/thêm máy chủ (Node) vật lý hay máy ảo.",
          "Việc Triển khai ứng dụng (Deploy) ở quy mô công nghiệp luôn phải được viết bằng script/yaml tách biệt với mã nguồn của lập trình viên."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "File cấu hình Workflow của GitHub Actions có đuôi là gì?",
        "options": [
          ".yaml hoặc .yml",
          ".json",
          ".xml",
          ".groovy"
        ],
        "correct": 0,
        "explanation": "Sử dụng định dạng YAML cho cấu hình workflow.",
        "wrongExplanations": [
          "",
          "JSON là định dạng lưu trữ dữ liệu tiêu chuẩn cho các API và ứng dụng web.",
          "Định dạng `.xml` (như file pom.xml) rất nặng nề và cũ, hiện không còn phổ biến trong việc định nghĩa cấu hình hạ tầng hiện đại như định dạng YAML.",
          "Định dạng `.groovy` chủ yếu dành riêng cho hệ sinh thái viết Jenkinsfile của Jenkins, không mang tính chuẩn mực và phổ quát như định dạng YAML hay JSON."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Sự kiện (trigger) 'schedule' trong GitHub Actions dùng cú pháp gì?",
        "options": [
          "RegEx",
          "Cron syntax",
          "XML Time",
          "Bash alias"
        ],
        "correct": 1,
        "explanation": "Dùng chuẩn Cron của POSIX để thiết lập hẹn giờ (VD: `0 0 * * *`).",
        "wrongExplanations": [
          "RegEx (Biểu thức chính quy) dùng để tìm kiếm chuỗi, không phải là ngôn ngữ định dạng file cấu hình.",
          "",
          "Chưa hề tồn tại định dạng hay giao thức nào mang tên 'XML Time' trong bộ tiêu chuẩn công nghệ thông tin quốc tế.",
          "Bash alias chỉ là câu lệnh viết tắt cục bộ trên Linux, hoàn toàn không liên quan đến quy trình CI/CD tự động hóa."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "GitHub 'Secrets' dùng để làm gì?",
        "options": [
          "Chứa mã nguồn bí mật",
          "Ẩn repository khỏi công chúng",
          "Lưu trữ các biến nhạy cảm (API Keys, Passwords) an toàn",
          "Mã hóa toàn bộ máy chủ"
        ],
        "correct": 2,
        "explanation": "Tránh lộ key lên source code, action sẽ inject secret khi chạy.",
        "wrongExplanations": [
          "Không có khái niệm 'chứa mã nguồn bí mật'. Mã nguồn dù riêng tư cũng phải được đưa vào kho lưu trữ Version Control.",
          "Đây chỉ là cài đặt Private cho repo, không phải cơ chế hay chức năng kỹ thuật DevOps.",
          "",
          "Khái niệm này hoàn toàn không liên quan gì đến bản chất kỹ thuật của thuật ngữ đang được đề cập trong câu hỏi."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Amazon S3 thuộc loại dịch vụ lưu trữ nào?",
        "options": [
          "Block Storage",
          "File Storage",
          "Object Storage",
          "Database Storage"
        ],
        "correct": 2,
        "explanation": "S3 là Object Storage (lưu trữ theo dạng object với metadata/key).",
        "wrongExplanations": [
          "Block Storage cung cấp các khối dung lượng thô (như một cái ổ cứng vật lý trống) gắn trực tiếp vào 1 máy chủ.",
          "File Storage (ví dụ NFS) cho phép nhiều máy chủ truy cập chung vào một cây thư mục qua mạng.",
          "",
          "Đó là nhóm dịch vụ Cơ sở dữ liệu lưu trữ (như Amazon RDS, DynamoDB), không phải là công cụ thao tác triển khai hạ tầng đang hỏi."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Dịch vụ cấp quyền truy cập an toàn trong AWS?",
        "options": [
          "AWS WAF",
          "Amazon VPC",
          "AWS IAM",
          "AWS Shield"
        ],
        "correct": 2,
        "explanation": "Identity and Access Management quản lý user, role, policy.",
        "wrongExplanations": [
          "AWS WAF là bức tường lửa bảo vệ lớp ứng dụng web (Lớp 7 OSI), không tham gia vào vòng đời triển khai liên tục CI/CD.",
          "Amazon VPC cung cấp một mạng ảo riêng tư, cô lập trên đám mây để đặt các tài nguyên.",
          "",
          "AWS Shield là dịch vụ bảo vệ chống DDoS, không cấp quyền truy cập tài nguyên (việc đó thuộc về IAM)."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Azure DevOps: Dịch vụ dùng để test phần mềm tự động/thủ công?",
        "options": [
          "Azure Boards",
          "Azure Test Plans",
          "Azure Artifacts",
          "Azure Repos"
        ],
        "correct": 1,
        "explanation": "Test Plans tạo kịch bản và theo dõi kết quả kiểm thử.",
        "wrongExplanations": [
          "Azure Boards là phân hệ chuyên dụng quản lý thẻ công việc (Ticket) và tiến độ cho team Agile, tương tự phần mềm Jira.",
          "",
          "Azure Artifacts đóng vai trò là một kho trung tâm lưu trữ thư viện biên dịch (Artifact), giống như Nexus Repository hay npm registry.",
          "Azure Repos thực chất là một máy chủ cung cấp dịch vụ Git Repository để lưu mã nguồn, y hệt như GitHub hay GitLab."
        ],
        "referenceFile": "07_Azure_DevOps.md"
      },
      {
        "question": "Terraform sử dụng ngôn ngữ gì để viết cấu hình?",
        "options": [
          "YAML",
          "JSON thuần",
          "HCL (HashiCorp Configuration Language)",
          "Python"
        ],
        "correct": 2,
        "explanation": "HCL là ngôn ngữ đặc tả riêng do HashiCorp thiết kế.",
        "wrongExplanations": [
          "YAML là ngôn ngữ tối thượng của Kubernetes và Ansible. Nhưng khi dùng Terraform, toàn bộ thế giới đều tuân thủ ngôn ngữ HCL độc quyền của nó.",
          "Mặc dù Terraform có thể phân tích cú pháp dạng JSON, nhưng mặc định con người luôn viết mã bằng ngôn ngữ HCL để tối ưu sự trong sáng, dễ đọc.",
          "",
          "Python chuyên trị lập trình các tập lệnh Logic đa dụng, không phải là ngôn ngữ khai báo cấu hình trạng thái tĩnh (Declarative) như HCL."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Lệnh 'terraform destroy' có rủi ro gì?",
        "options": [
          "Xóa file terraform.tfstate khỏi máy tính",
          "Xóa hoàn toàn các tài nguyên vật lý/ảo đã tạo trên Cloud",
          "Gỡ cài đặt Terraform",
          "Đóng băng tài khoản AWS"
        ],
        "correct": 1,
        "explanation": "Lệnh phá hủy hạ tầng dựa vào trạng thái đang có. Rất nguy hiểm trên Prod.",
        "wrongExplanations": [
          "Nếu bạn xóa file state cứng của Terraform, hệ thống sẽ mất hoàn toàn ký ức về hạ tầng và đinh ninh rằng hạ tầng đó chưa hề được tạo ra.",
          "",
          "Terraform là công cụ Infrastructure as Code (IaC) để tạo tự động hạ tầng đám mây qua file cấu hình.",
          "Công cụ vận hành DevOps (như Terraform) không có đặc quyền thượng cấp để can thiệp vào hợp đồng thanh toán (Billing) của doanh nghiệp trên Cloud."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Đâu là một module Terraform hợp lệ?",
        "options": [
          "Một folder chứa ít nhất 1 file .tf",
          "Một đoạn Bash script",
          "Một container Docker",
          "Một plugin provider"
        ],
        "correct": 0,
        "explanation": "Trong Terraform, mọi thư mục chứa file .tf đều có thể coi là 1 module.",
        "wrongExplanations": [
          "",
          "Khái niệm này hoàn toàn không liên quan gì đến bản chất kỹ thuật của thuật ngữ đang được đề cập trong câu hỏi.",
          "Khái niệm này hoàn toàn không liên quan gì đến bản chất kỹ thuật của thuật ngữ đang được đề cập trong câu hỏi.",
          "Plugin hệ thống lõi thường được các nhà phát triển biên dịch sẵn thành file nhị phân (Binary Go), không phải là một file text script đơn giản."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Ansible hoạt động theo cơ chế Push hay Pull model?",
        "options": [
          "Pull model",
          "Push model",
          "Không có model",
          "Cả hai tùy chọn bằng nhau"
        ],
        "correct": 1,
        "explanation": "Máy điều khiển (Control node) chủ động 'đẩy' cấu hình qua SSH tới các node con (Push).",
        "wrongExplanations": [
          "Đó là mô hình luồng Pull (Máy con tự động kéo cấu hình máy chủ về), được ưa dùng bởi Chef/Puppet, trái ngược hoàn toàn cơ chế Push của Ansible.",
          "",
          "Bất kỳ hệ thống cấu hình tự động phân tán nào cũng buộc phải tuân theo một kiến trúc kết nối (Push hoặc Pull) cực kỳ mạch lạc.",
          "Cơ chế mặc định nguyên bản của công cụ này luôn là Push, nó chủ động bắn lệnh từ Master tới các Worker, không phải kiểu 'tùy chọn'."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Khi chạy Playbook nhiều lần, trạng thái hạ tầng không đổi thêm gọi là đặc tính gì?",
        "options": [
          "Immutable",
          "Idempotency",
          "Declarative",
          "Stateless"
        ],
        "correct": 1,
        "explanation": "Idempotent (Tính lũy đẳng) đảm bảo chạy n lần cũng giống kết quả 1 lần nếu đã đạt state.",
        "wrongExplanations": [
          "Triết lý Immutable (Bất biến) bắt buộc hạ tầng một khi đã chạy thì tuyệt đối không được phép sửa. Muốn thay đổi? Hãy phá hủy và tạo lại version mới.",
          "",
          "Declarative (Khai báo) nghĩa là bạn chỉ viết 'Tôi muốn 5 server' (Mục đích cuối), còn việc bật từng máy thế nào là do engine tự tính toán.",
          "Kiến trúc phần mềm Stateless bắt buộc hệ thống không được ghi bất cứ trạng thái hay dữ liệu phiên đăng nhập nào lên ổ cứng cục bộ (local disk)."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Thư mục nào trong Ansible Role chứa các khai báo biến mặc định?",
        "options": [
          "tasks/",
          "handlers/",
          "defaults/",
          "vars/"
        ],
        "correct": 2,
        "explanation": "defaults/ chứa các biến có mức ưu tiên thấp nhất, dễ bị override.",
        "wrongExplanations": [
          "Thư mục `tasks/` của cấu hình chỉ quy định các lệnh công việc chạy theo thứ tự, không xử lý sự kiện phụ trợ.",
          "Thư mục `handlers/` chứa các lệnh ẩn chỉ được đánh thức chạy khi các công việc ở task kích hoạt (notify) khi có sự thay đổi thực sự.",
          "",
          "Thư mục `vars/` được dùng nghiêm ngặt chỉ để định nghĩa các hằng số biến, tuyệt đối không chứa kịch bản thực thi."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "GitOps ưu việt hơn CI/CD truyền thống ở điểm nào?",
        "options": [
          "Tốc độ build mã nguồn nhanh hơn 50%",
          "Sử dụng Git làm Single Source of Truth cho Infra và tự động đồng bộ chống drift",
          "Không cần viết code test",
          "Miễn phí công cụ"
        ],
        "correct": 1,
        "explanation": "Mọi thay đổi hạ tầng đều phải qua Git, và cluster tự fetch về đồng bộ.",
        "wrongExplanations": [
          "Tốc độ biên dịch (Compile) mã nguồn hoàn toàn do năng lực phần cứng CPU và bộ nhớ đệm quyết định, áp dụng DevOps không có phép màu khiến quá trình dịch lệnh C++ tự nhiên nhanh lên.",
          "",
          "Không tồn tại bất kỳ công cụ siêu phàm nào cho phép bạn bỏ qua khâu lập trình Unit Test nếu bạn muốn hệ thống Production hoạt động không bị sập.",
          "Mặc dù cộng đồng DevOps rất yêu mã nguồn mở miễn phí, các phiên bản Enterprise hỗ trợ cho doanh nghiệp luôn tính phí bản quyền hàng triệu USD."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "ArgoCD thuộc loại công cụ nào?",
        "options": [
          "Continuous Integration (CI)",
          "Continuous Delivery (CD) Agent cho K8s",
          "Môi trường lập trình (IDE)",
          "Cơ sở dữ liệu NoSQL"
        ],
        "correct": 1,
        "explanation": "ArgoCD chuyên để release (CD) các cấu hình yaml vào K8s cluster theo GitOps.",
        "wrongExplanations": [
          "Công cụ này không thuộc vòng đời CI (Xây dựng, Build mã nguồn), nó chuyên tâm đảm trách công tác triển khai hạ tầng cuối (Ops).",
          "",
          "Môi trường phát triển tích hợp (IDE) là công cụ trên máy tính cá nhân của lập trình viên, hoàn toàn không phải phần mềm quản lý hệ thống trên máy chủ.",
          "Việc dùng cơ sở dữ liệu (như NoSQL Redis) trong pipeline chủ yếu để tăng tốc Cache tạm thời, không ai dùng nó để chứa mã nguồn (Git) hoặc cấu trúc State cốt lõi (Terraform) cả."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Loại Database mà Prometheus sử dụng gọi là gì?",
        "options": [
          "RDBMS",
          "DocumentDB",
          "Time-Series Database (TSDB)",
          "Graph Database"
        ],
        "correct": 2,
        "explanation": "Chuỗi thời gian (TSDB) tối ưu cho việc lưu các metric đi kèm timestamp.",
        "wrongExplanations": [
          "CSDL Quan hệ (RDBMS) hoạt động trên cấu trúc bảng cứng nhắc, rất khó mở rộng ngang (horizontal scaling) trong môi trường microservices.",
          "DocumentDB là cơ sở dữ liệu NoSQL chuyên lưu trữ văn bản JSON (như MongoDB).",
          "",
          "Graph Database chuyên dùng để lưu trữ các mối quan hệ chằng chịt phức tạp (như kết nối mạng xã hội)."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Metric Type 'Gauge' khác 'Counter' như thế nào?",
        "options": [
          "Gauge đo lưu lượng mạng, Counter đo CPU",
          "Gauge có thể tăng hoặc giảm, Counter chỉ có thể tăng",
          "Gauge chỉ dùng cho Linux, Counter dùng cho Windows",
          "Cả 2 là một"
        ],
        "correct": 1,
        "explanation": "Ví dụ RAM, CPU usage lên xuống liên tục dùng Gauge. Đếm số request dùng Counter.",
        "wrongExplanations": [
          "Sai, Counter dùng để đếm các số liệu chỉ tăng (số request, số lỗi), Gauge dùng đo thông số có thể tăng giảm (CPU, RAM).",
          "",
          "Các công cụ đo lường thống kê (Metric System) được chuẩn hóa để chạy trên đủ mọi hệ điều hành, không hề có chuyện Gauge cho Linux mà Counter lại cho Windows.",
          "Hai khái niệm được nhắc đến có cấu trúc sinh học hệ thống và mục tiêu sinh ra khác biệt hoàn toàn, tuyệt đối không thể gộp làm một."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Công cụ chính để hiển thị biểu đồ đẹp mắt từ dữ liệu Prometheus là gì?",
        "options": [
          "Kibana",
          "Grafana",
          "Zabbix",
          "Tableau"
        ],
        "correct": 1,
        "explanation": "Grafana là công cụ Visualization mạnh nhất kết hợp cực tốt với Prometheus.",
        "wrongExplanations": [
          "Kibana sinh ra là để làm bộ mặt Giao diện (UI Dashboard) đi liền không thể tách rời với lõi dữ liệu Elasticsearch, nó không có khả năng tự thu thập log.",
          "",
          "Zabbix là một hệ thống theo dõi giám sát All-in-One độc lập mang phong cách cũ, nó không kết hợp trực tiếp hay đóng vai trò mấu chốt trong ELK stack.",
          "Tableau là công cụ trực quan hóa phân tích dữ liệu kinh doanh tài chính (Business Intelligence), không được dùng cho giám sát máy chủ kỹ thuật của DevOps."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Nguyên lý 'Infrastructure as Code' (IaC) mang lại lợi ích gì?",
        "options": [
          "Thay thế Developer bằng AI",
          "Giảm thiểu lỗi thao tác tay (human error) và tái sử dụng môi trường dễ dàng",
          "Không cần máy chủ vật lý nữa",
          "Loại bỏ hoàn toàn chi phí Cloud"
        ],
        "correct": 1,
        "explanation": "Dùng code để tạo server giúp loại trừ lỗi do thao tác chuột và dễ version control.",
        "wrongExplanations": [
          "DevOps không nhằm thay thế Dev bằng AI, mà giúp tối ưu luồng giao tiếp và gỡ bỏ rào cản giữa đội Dev và đội Ops.",
          "",
          "Tất cả các kiến trúc ảo hóa hiện đại (Cloud, K8s, Docker) suy cho cùng vẫn phải chạy nhờ trên các bó mạch CPU và ổ cứng Server vật lý của nhà cung cấp, chúng không thể chạy trên 'không khí'.",
          "Áp dụng tinh hoa DevOps không bao giờ loại bỏ chi phí hóa đơn Cloud. Nó chỉ giúp hệ thống chạy ổn định và cấp phát tài nguyên thông minh (tránh dư thừa) hiệu quả hơn mà thôi."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Thành phần 'Node' trong Kubernetes đại diện cho điều gì?",
        "options": [
          "Một container đang chạy",
          "Một máy chủ (ảo hoặc vật lý) đóng vai trò Worker hoặc Master",
          "Mạng lưu trữ chung",
          "Một file cấu hình YAML"
        ],
        "correct": 1,
        "explanation": "Node là tài nguyên phần cứng (server) cung cấp CPU và RAM cho Cluster.",
        "wrongExplanations": [
          "Một Container đang chạy có thể bị chết bất cứ lúc nào và không có khả năng tự phục hồi nếu thiếu Orchestrator (như K8s).",
          "",
          "Chức năng cung cấp bộ nhớ lưu trữ tập trung gắn qua mạng thuộc về các phân vùng Storage (như Volume, NFS, SAN), công cụ được hỏi không có khả năng vật lý này.",
          "YAML là ngôn ngữ cấu hình phổ biến dùng trong Kubernetes, Ansible, GitHub Actions, Docker Compose."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Quá trình CI (Continuous Integration) đòi hỏi Developer làm gì thường xuyên?",
        "options": [
          "Triển khai ứng dụng lên Production 10 lần/ngày",
          "Commit và push code thay đổi lên branch chung nhiều lần trong ngày",
          "Tự viết Database mới",
          "Thiết lập tường lửa"
        ],
        "correct": 1,
        "explanation": "Tích hợp liên tục đòi hỏi việc ghép code thường xuyên để phát hiện conflict và lỗi sớm.",
        "wrongExplanations": [
          "Đây là kết quả của DevOps, nhưng không phải là định nghĩa về công cụ được hỏi.",
          "",
          "Không bao giờ nên tự viết lại từ đầu một Engine Database bằng các vòng lặp code thông thường, điều kiện tiên quyết của DevOps là tận dụng lại các công cụ đỉnh cao đã có sẵn.",
          "Việc của SysAdmin"
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Khi dùng AWS S3, tên Bucket phải tuân thủ quy tắc nào quan trọng nhất?",
        "options": [
          "Không quá 5 ký tự",
          "Độc nhất trên toàn cầu (Globally Unique)",
          "Chứa ký tự hoa",
          "Bắt buộc có tiền tố 'aws-'"
        ],
        "correct": 1,
        "explanation": "Tên S3 Bucket chia sẻ chung một namespace toàn cầu cho tất cả mọi người dùng AWS.",
        "wrongExplanations": [
          "Không có bất kỳ quy chuẩn nào trong DevOps bắt buộc cấu hình phải giới hạn độ dài ký tự ngắn như vậy.",
          "",
          "Quy chuẩn vàng trong việc đặt tên tài nguyên hệ thống (naming convention) luôn bắt buộc sử dụng chữ thường (kebab-case), không chấp nhận dùng ký tự hoa rườm rà hay ký tự lạ.",
          "Hoàn toàn không tồn tại bất kỳ quy chuẩn thiết kế nào ép buộc kỹ sư phải đặt tiền tố `aws-` vào trước tên cấu hình tự chọn cả."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Trong Terraform file, block 'resource' dùng để làm gì?",
        "options": [
          "Khai báo biến môi trường",
          "Khai báo Cloud Provider (AWS, GCP...)",
          "Khởi tạo một tài nguyên cụ thể (VD: 1 máy chủ EC2, 1 Bucket)",
          "Lưu trữ state"
        ],
        "correct": 2,
        "explanation": "Block resource định nghĩa thành phần hạ tầng thực thể sẽ được tạo ra.",
        "wrongExplanations": [
          "Khai báo biến môi trường chỉ là một thiết lập nhỏ, không đại diện cho tính năng của cả nền tảng.",
          "Đây là việc khai báo hạ tầng cho Terraform, không liên quan đến chủ đề đang hỏi.",
          "",
          "Việc Lưu trữ State là của Terraform backend, không liên quan đến công cụ hoặc khái niệm đang được đề cập."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Docker Compose được sử dụng tối ưu nhất trong trường hợp nào?",
        "options": [
          "Chạy K8s Production",
          "Khởi chạy cục bộ một dự án gồm nhiều container (VD: Web + DB) chỉ bằng 1 lệnh",
          "Thay thế hoàn toàn Jenkins",
          "Quét lỗ hổng bảo mật image"
        ],
        "correct": 1,
        "explanation": "Compose rất mạnh mẽ ở môi trường Dev/Test khi cần dựng stack đa service.",
        "wrongExplanations": [
          "Môi trường thực tế Production luôn khát khao sử dụng K8s vì năng lực phục hồi lỗi cực kỳ vi diệu của nó, trái ngược hoàn toàn với nhận định trên.",
          "",
          "Đây không phải là công cụ thuộc mảng tích hợp liên tục CI, nên nó không bao giờ được sinh ra với sứ mệnh 'thay thế hoàn toàn Jenkins' như lầm tưởng.",
          "Quá trình quét kiểm định bảo mật (Security Scan) một image Docker phải dựa vào các tool chuyên môn hóa như Trivy hay Clair, bản thân hệ thống Docker gốc không tự làm được."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "DevOps là sự kết hợp của 3 yếu tố nào?",
        "options": [
          "Tiền bạc, Thời gian, Máy móc",
          "Con người (Culture), Quy trình (Processes) và Công cụ (Tools)",
          "Code, Test, Deploy",
          "Windows, Linux, macOS"
        ],
        "correct": 1,
        "explanation": "DevOps không chỉ là tool, mà là văn hóa kết nối giữa người, quy trình làm việc và công cụ.",
        "wrongExplanations": [
          "Đây là các tài nguyên vật lý và tài chính, không phải là trụ cột văn hóa của DevOps (như CALMS).",
          "",
          "Đây là các bước của CI/CD, chứ không phải các trụ cột văn hóa DevOps cốt lõi.",
          "Đây là các hệ điều hành phổ biến, không phải các thuật ngữ chuyên sâu của DevOps."
        ],
        "referenceFile": "01_DevOps_Introduction.md"
      }
    ]
  },
  "on_tap_2": {
    "title": "Đề Ôn Tập Số 02",
    "description": "Bộ đề ôn tập số 2 với 35 câu hỏi bao phủ 12 chủ đề DevOps.",
    "questions": [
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
          "Monitoring dùng để giám sát sức khỏe máy chủ, CPU, RAM (ví dụ: Prometheus, Zabbix).",
          "Đây là các thành phần công nghệ, không phản ánh triết lý văn hóa (Culture) hay quy trình (Process) của DevOps.",
          "Thuật ngữ Master/Slave đã lỗi thời và không nằm trong trụ cột chính của văn hóa DevOps."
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
          "Tự động deploy lên Prod (Continuous Deployment) là bước cuối cùng, không phản ánh chức năng của thành phần ở tầng dưới.",
          "",
          "Theo dõi log (Logging) là đặc tính của mảng Monitoring (Giám sát) nằm ở cuối chu trình DevOps, không liên quan đến giai đoạn điều phối kết nối mạng lưới.",
          "Quản lý cấu hình chi tiết bên trong máy chủ (Config Management) là thị phần độc quyền của Ansible/Chef/Puppet, không phải mảng thế mạnh của bộ chứa container."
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
          "Sai, cả fetch và pull đều tải code từ remote về local. Khác biệt là pull sẽ tự động merge ngay lập tức.",
          "Sai, fetch chỉ cập nhật thông tin về các thay đổi trên remote, không tự ý tạo nhánh làm việc mới.",
          "Trong kỹ thuật hệ thống, hiếm khi có hai cơ chế hoặc công cụ khác tên lại có chức năng 'giống hệt nhau' 100%."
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
          "Lệnh này dùng để gộp các thay đổi từ một nhánh khác vào nhánh hiện tại.",
          "",
          "Cú pháp lệnh `git cherry-pick` giống như việc nhặt một quả anh đào, nó chỉ bốc đúng duy nhất 1 commit mong muốn từ nhánh này đắp sang nhánh kia, không phải gộp toàn bộ lịch sử.",
          "Lệnh `git revert` là một giải pháp cực kỳ văn minh, nó sinh ra một commit mới chứa thay đổi đối nghịch để triệt tiêu lỗi, đồng thời vẫn bảo tồn nguyên vẹn lịch sử gốc."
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
          "Đây là lệnh `git init`, không khớp với chức năng lệnh đang hỏi.",
          "",
          "Hoàn toàn không tồn tại câu lệnh giao diện console chuẩn nào để xóa trực tiếp một kho Repo trên server. Hành động phá hủy nguy hiểm này luôn bị bắt buộc thực hiện thủ công trên nền web UI để xác thực.",
          "Lệnh Git không có tác dụng đổi tên repo trên server (phải làm qua giao diện web)."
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
          "Lệnh chuẩn `docker run -p 8080:80` có nghĩa là map port 8080 của máy Host vào port 80 của Container, không phải ngược lại.",
          "",
          "Chức năng gán IP thuộc về DHCP hoặc cấu hình mạng cấp thấp, không thuộc trách nhiệm của công cụ này.",
          "Port 80 là cổng mặc định của giao thức web HTTP không mã hóa."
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
          "Các lớp cấu trúc (Layer) của một Image Docker luôn bị khóa chết tĩnh (Read-Only) để đảm bảo tính bất biến, bạn tuyệt đối không thể sửa nội dung nó khi Image đã build xong.",
          "Nhận định 'Không có lớp nào' là sai lệch so với nguyên lý cấu trúc tiêu chuẩn đang được đề cập.",
          "",
          "Base Image chỉ là lớp móng nền tảng (như Ubuntu, Alpine), không thực thi các lệnh cài đặt ứng dụng."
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
          "Worker Node là máy chủ cày cuốc, nơi các Container/Pod thực sự chạy.",
          "",
          "Swarm API thuộc hệ sinh thái Docker Swarm, không liên quan đến Kubernetes.",
          "Docker Hub là hệ thống Registry để lưu trữ image công cộng, không phải công cụ quản lý máy chủ cụm Swarm."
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
          "Kube-apiserver là trung tâm điều khiển (não bộ) của cụm Kubernetes, tiếp nhận mọi lệnh từ người dùng.",
          "Kube-scheduler chịu trách nhiệm chọn Node (máy chủ) phù hợp nhất để chạy Pod mới dựa trên tài nguyên trống.",
          "Tiến trình Kube-controller-manager liên tục vòng lặp giám sát hạ tầng để ép hệ thống hoạt động khớp với Khai báo mong muốn (State Loop), nó không điều hướng mạng.",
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
          "Việc lưu trữ dữ liệu là của Persistent Volume (K8s) hoặc Database, không phải nhiệm vụ của thành phần điều khiển.",
          "Việc Lập lịch (nhét Pod vào Node nào) là nhiệm vụ độc quyền của Kube-scheduler.",
          "",
          "Tương tác với API phần cứng của đám mây để tạo bộ Cân bằng tải (Load Balancer) là trọng trách được ủy quyền riêng cho trình Cloud-Controller-Manager."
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
          "Các dải mạng (Network/VPC) này trên thực tế hoàn toàn có thể được cấu hình Cổng định tuyến (Routing Table) để liên lạc xuyên thấu qua lại, chứ không bị cách ly chết cứng 100%.",
          "",
          "Quản lý DNS nội bộ trong K8s do CoreDNS đảm nhận, không phải của thành phần được hỏi.",
          "Cài đặt Plugin là hành động bổ sung tính năng, không mô tả đúng bản chất chức năng hệ thống."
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
          "Blue Ocean là giao diện UI thế hệ mới của Jenkins, giúp trực quan hóa Pipeline tốt hơn giao diện cổ điển.",
          "",
          "Git Plugin cung cấp kết nối Git cho Jenkins, nhưng bản thân nó không mang chức năng hỗ trợ cấu trúc Declarative Pipeline.",
          "Maven Plugin dùng để biên dịch (build) mã nguồn Java, không có tác dụng đóng gói container hay K8s."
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
          "BUILD_ID là biến môi trường của Jenkins tự động lưu ID của lần chạy đó, không phải câu lệnh thực thi.",
          "",
          "Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD.",
          "JOB_NAME là biến môi trường chỉ lưu trữ tên của pipeline đang chạy."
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
          "OS là hệ điều hành nền tảng (như Linux/Windows), không phải là thành phần của kiến trúc phần mềm được hỏi.",
          "Machine (Máy) chỉ là tài nguyên phần cứng vật lý hoặc máy ảo.",
          "Container là đơn vị đóng gói ứng dụng, không phải là công cụ điều phối (orchestration) hay quản lý mạng."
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
          "Để bảo toàn khối lượng tải lớn của các thư viện (như `node_modules` NPM) qua các chu kỳ chạy, bắt buộc phải thiết lập Cache Action chuyên nghiệp thay vì dựa vào biến cấu hình đơn giản.",
          "",
          "Lệnh chạy Docker cơ bản không thể điều phối mạng lưới phức tạp giữa hàng trăm máy chủ.",
          "Việc 'Xóa repo' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống."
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
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ Windows'.",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ Linux'.",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ Azure Cloud'.",
          ""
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
          "Waterfall (Thác nước) là phương pháp phát triển phần mềm cổ điển, làm theo tuần tự từng bước, kém linh hoạt.",
          "",
          "V-Model là mô hình mở rộng của Waterfall, nhấn mạnh vào việc Test ứng với từng giai đoạn phát triển.",
          "Phương pháp Kanban duy trì một dòng chảy công việc trôi chảy liên tục (Continuous Flow), không hề rập khuôn việc phải chặt vụn công việc thành các mốc Sprint cố định 2 tuần như mô hình Scrum."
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
          "Thư mục chứa plugins chỉ đóng vai trò lưu trữ tĩnh, không thực thi tác vụ.",
          "",
          "Đây chỉ là giao diện tương tác (UI), không mang ý nghĩa của một khái niệm hay công cụ hệ thống.",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm."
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
          "Lịch sử chạy (Build History) chỉ là kết quả ghi nhận lại của hệ thống CI/CD, không tự tạo ra hành động.",
          "",
          "Vấn đề bản quyền (License) là khía cạnh pháp lý, không ảnh hưởng đến khả năng vận hành của phần mềm.",
          "Tài liệu (Documentation) dành cho con người đọc hiểu, máy chủ không dùng tài liệu để cấu hình tự động."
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
          "Go (Golang) là ngôn ngữ lập trình được dùng để viết ra Docker và Kubernetes, nhưng nó không phải đáp án cần tìm.",
          "ConfigMap dùng để tách rời cấu hình (chữ thường) ra khỏi code, giúp dễ dàng thay đổi mà không cần build lại image.",
          "",
          "Amazon S3 là dịch vụ lưu trữ đối tượng (object storage) không giới hạn dung lượng của AWS."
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
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "",
          "Nếu Repo bị xóa thì hệ thống sẽ sinh ra lỗi 'Not Found' (Lỗi kết nối) chứ không phải trạng thái 'OutOfSync'.",
          "Lỗi phần mềm (Bugs) là nguyên nhân do code, công cụ hạ tầng không thể tự sửa logic code bị sai."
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
          "Việc 'Xóa state' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "",
          "Lệnh `terraform apply` mới là lệnh thực sự ra lệnh cho nhà cung cấp đám mây tạo tài nguyên.",
          "Lệnh `terraform validate` dùng để kiểm tra lỗi cú pháp của file cấu hình, không thực thi thật."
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
          "Lưu mã nguồn là nhiệm vụ của Git (SCM), công cụ DevOps khác không lưu trữ thẳng mã nguồn.",
          "",
          "Xử lý 'Chứa mật khẩu' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.",
          "Bất cứ cấu hình nào trong môi trường Production đều mang tính sống còn, không thể nói là 'không quan trọng'."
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
          "Cơ sở dữ liệu (Database) dùng để lưu trữ thông tin có cấu trúc, không giải quyết vấn đề tự động hóa DevOps.",
          "",
          "Vẽ biểu đồ trực quan (Dashboard) là thế mạnh số 1 của Grafana.",
          "Hệ điều hành (OS) như Linux hay Windows cung cấp môi trường nền tảng, không phải công cụ hoặc quy trình DevOps."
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
          "Thu thập Logs là chức năng của các công cụ như Logstash, Fluentd, Promtail, Splunk.",
          "",
          "Grafana chuyên đọc dữ liệu từ Prometheus/Elasticsearch để vẽ Dashboard.",
          "Quản lý người dùng thuộc mảng Identity Access Management (IAM), không phải tính năng cốt lõi của công cụ này."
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
          "Amazon EC2 là dịch vụ cho thuê máy chủ ảo linh hoạt trên đám mây của AWS.",
          "",
          "RDS là dịch vụ cơ sở dữ liệu quan hệ được quản lý (Managed Relational Database) của AWS.",
          "EKS (Elastic Kubernetes Service) là dịch vụ quản lý Kubernetes trên nền tảng AWS."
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
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "",
          "Xử lý 'Bảo mật' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.",
          "Lưu trữ (Storage) chỉ là khái niệm vật lý để ghi dữ liệu, không có khả năng tự tính toán hay phân phối tải."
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
          "Xử lý 'Bỏ qua bảo mật' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.",
          "",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ test ở Prod'.",
          "Việc bàn giao cho khách hàng (Release) nằm ở quy trình cao hơn, công cụ kỹ thuật không trực tiếp thực hiện việc này."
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
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent.",
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent.",
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent."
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
          "Việc 'Xóa' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "",
          "Build lại toàn bộ từ đầu gây lãng phí tài nguyên nếu hệ thống có thể sử dụng bộ nhớ đệm (Cache) thông minh.",
          "Tải Image chỉ là khâu chuẩn bị môi trường, không thể tự chạy ứng dụng nếu thiếu lệnh thực thi."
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
          "Sự khác biệt ngôn ngữ lập trình không quyết định cơ chế hoạt động của hạ tầng DevOps bên dưới.",
          "",
          "Giao diện (UI) đẹp hay xấu không ảnh hưởng đến sức mạnh và logic xử lý cốt lõi của công cụ bên trong.",
          "Trong Terraform, Provider là thư viện plugin để kết nối với các Cloud API (như AWS, Azure), không phải tài nguyên cốt lõi."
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
          "Cú pháp này không chuẩn trong GitHub Actions (chuẩn phải là: on: push: branches: [main]).",
          "Cú pháp này không tồn tại trong tài liệu cấu hình YAML chuẩn của GitHub Actions.",
          "Cú pháp này hoàn toàn sai lệch so với cú pháp chuẩn của GitHub Actions."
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
          "Azure VM cung cấp các máy chủ ảo chạy trên nền tảng đám mây của Microsoft.",
          "",
          "Azure SQL là dịch vụ cơ sở dữ liệu quan hệ được quản lý hoàn toàn trên đám mây.",
          "Azure Functions là dịch vụ Serverless cho phép chạy các đoạn code ngắn mà không cần quản lý máy chủ."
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
          "Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD.",
          "",
          "SonarQube là công cụ kiểm tra chất lượng mã nguồn liên tục (Code Quality & Security) tĩnh.",
          "Jira là công cụ quản lý tiến độ dự án, theo dõi lỗi (issue tracking) theo phương pháp Agile/Scrum."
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
          "Port 80 là cổng mặc định của giao thức web HTTP không mã hóa.",
          "Port 443 là cổng mặc định của giao thức web bảo mật HTTPS.",
          "",
          "Port 9090 là cổng mặc định của công cụ giám sát Prometheus."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      }
    ]
  },
  "on_tap_3": {
    "title": "Đề Ôn Tập Số 03",
    "description": "Bộ đề ôn tập số 3 với 35 câu hỏi thực chiến DevOps nâng cao.",
    "questions": [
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
          "CI/CD viết tắt của Continuous Integration / Continuous Delivery (hoặc Deployment).",
          "Đây là kiểm tra liên tục (thường áp dụng cho mã nguồn bằng SonarQube), không phải ý nghĩa chuẩn của CI.",
          "Khái niệm này hoàn toàn tự bịa ra, không có trong thuật ngữ DevOps chuẩn."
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
          "Microservices là chia nhỏ phần mềm thành nhiều dịch vụ độc lập. Gộp tất cả thành 1 khối là đặc trưng của kiến trúc cũ (Monolithic).",
          "",
          "Sai hoàn toàn. Kiến trúc Monolithic rất khó mở rộng (scale) vì mỗi khi cần tăng tải 1 tính năng nhỏ, phải clone nguyên cục phần mềm khổng lồ.",
          "Nhận định 'Không cần DB' là sai lệch so với nguyên lý cấu trúc tiêu chuẩn đang được đề cập."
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
          "Lệnh này dùng để hiển thị lịch sử các lần commit.",
          "",
          "Lệnh 'git diff' dùng để xem chi tiết từng dòng code thay đổi, không phù hợp bằng lệnh 'git status' để xem bao quát file nào đổi.",
          "Lệnh này dùng để hiển thị thông tin chi tiết của một commit cụ thể."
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
          "Việc 'Xóa nhánh' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "",
          "Push Code là khâu đưa mã nguồn lên server, không thực hiện việc tính toán hay kiểm thử code đó.",
          "Hợp nhất (Merge) là thuật ngữ của Git, không mô tả đúng chức năng đóng gói ứng dụng."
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
          "Giữa các khái niệm này luôn tồn tại sự khác biệt cốt lõi về mục đích sử dụng và cơ chế hoạt động, không thể 'Giống nhau'.",
          "",
          "Tốc độ (nhanh hay chậm) không phải là yếu tố định nghĩa nên bản chất kiến trúc kỹ thuật của công cụ này.",
          "Lệnh ADD trong Dockerfile hỗ trợ tự động giải nén file tar và tải từ URL, tính năng này giống nhau trên cả Linux và Windows."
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
          "Lệnh này tạo và khởi động ngay lập tức một container mới từ một image.",
          "Lệnh `docker config ram=512` không tồn tại hoặc sai cú pháp chuẩn.",
          "Triết lý DevOps không cho phép 'Không thể', mọi khâu đều cần được kiểm soát chặt chẽ và tự động hóa."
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
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "",
          "Lưu trữ (Storage) chỉ là khái niệm vật lý để ghi dữ liệu, không có khả năng tự tính toán hay phân phối tải.",
          "Load Balancer Service tự động cấp phát một Public IP (từ nhà cung cấp Cloud) để cho phép Internet truy cập vào ứng dụng."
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
          "Mặc định công cụ lưu mật khẩu (Secret) của nền tảng thường chỉ lưu dưới định dạng Base64 (có thể giải mã dễ như lật bàn tay), nếu muốn mã hóa tiêu chuẩn quân sự AES phải cài đặt thêm các giải pháp (như Vault).",
          "Sai, ConfigMap lưu dữ liệu dạng plain-text (chữ thường). Secret mới là thành phần mã hóa Base64.",
          "",
          "Giữa các khái niệm này luôn tồn tại sự khác biệt cốt lõi về mục đích sử dụng và cơ chế hoạt động, không thể 'Giống nhau'."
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
          "Lệnh `kubectl up web 5` không tồn tại hoặc sai cú pháp chuẩn.",
          "Lệnh `kubectl deployment scale 5` không tồn tại hoặc sai cú pháp chuẩn.",
          "Lệnh `kubectl resize 5` không tồn tại hoặc sai cú pháp chuẩn."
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
          "Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD.",
          "Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD.",
          "Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD."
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
          "Các khái niệm DevOps cốt lõi thường giải quyết về tự động hóa và quản lý, không giải quyết tốc độ mạng vật lý.",
          "Thông tin tài khoản là cấu hình người dùng, không ảnh hưởng đến luồng chạy CI/CD của server.",
          "IP Runner không phải là một thuật ngữ có thật trong CI/CD hay mạng Kubernetes."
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
          "XML là ngôn ngữ đánh dấu, hiện ít được sử dụng trong cấu hình DevOps so với YAML/JSON vì cú pháp rườm rà, khó đọc.",
          "",
          "YAML là ngôn ngữ cấu hình phổ biến dùng trong Kubernetes, Ansible, GitHub Actions, Docker Compose.",
          "HCL (HashiCorp Configuration Language) là ngôn ngữ chuyên dụng để viết cấu hình cho Terraform."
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
          "Lệnh 'git fetch' chỉ tải các thay đổi mới từ remote về nhánh ẩn, không tự động gộp (merge) vào code đang làm việc hiện tại.",
          "",
          "Lệnh 'transfer' không tồn tại trong bộ lệnh cơ bản của Git.",
          "Lệnh move trong hệ điều hành dùng để di chuyển file, không dùng trong Git (Git quản lý việc dời file qua lệnh mv)."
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
          "Không có công cụ DevOps nào sinh ra chỉ để 'tăng tốc SSH'. Ansible dùng SSH để thực thi nhưng bản chất là quản lý tự động hóa.",
          "",
          "Xử lý 'Bảo mật' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.",
          "Thuật ngữ \"Log\" không mô tả chính xác cơ chế kỹ thuật được vận hành trong tình huống này."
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
          "Deployment quản lý vòng đời của Pod và hỗ trợ các cơ chế như Rolling Update, Rollback.",
          "Helm Chart đóng vai trò như một 'Trình quản lý gói' (Package Manager) của Kubernetes (giống apt, npm).",
          "Khái niệm ArgoCluster không tồn tại chuẩn xác, ArgoCD mới là công cụ quản lý GitOps cho cluster."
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
          "Người cấp server là nhân sự vật lý, không giải quyết được tính tự động hóa của hệ thống.",
          "Việc phân quyền tài khoản (Account) không quyết định luồng logic định tuyến mạng hay điều phối container.",
          "Script (Kịch bản bash) thường mang tính tự phát, khó bảo trì quy mô lớn bằng các cấu hình khai báo (Declarative) tiêu chuẩn."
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
          "Việc 'Xóa' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "",
          "Trong Terraform, 'in plan' chỉ hiển thị dự định tạo gì chứ không thực sự áp dụng thay đổi lên Cloud.",
          "Khởi động chỉ là hành động bật máy, không bao gồm bước cấu hình phần mềm bên trong máy đó."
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
          "Đo nhiệt độ phần cứng là việc của phần mềm IoT hoặc quản lý trung tâm dữ liệu cục bộ, không phải của Kubernetes hay DevOps.",
          "Đếm Request là một số liệu (Metric) rất nhỏ trong bức tranh Giám sát toàn diện của hệ thống.",
          "",
          "Định dạng Text trơn không lưu trữ được cấu trúc phân tầng (như mảng, đối tượng) nên không dùng cho DevOps config."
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
          "Prometheus là hệ thống giám sát và cảnh báo mạnh mẽ, thường đi kèm với Kubernetes.",
          "",
          "Mã nguồn hay cấu hình không thể 'tự sinh' một cách chuẩn xác mà luôn cần sự khai báo (Code) từ kỹ sư.",
          "Excel là phần mềm văn phòng, tuyệt đối không dùng để quản lý log, metrics hay cấu hình tự động trong DevOps."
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
          "User bình thường vẫn có thể gây ra lỗi thảm họa nếu không được giới hạn quyền bằng RBAC.",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ cho Admin'.",
          "Giữa các khái niệm này luôn tồn tại sự khác biệt cốt lõi về mục đích sử dụng và cơ chế hoạt động, không thể 'Không khác'."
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
          "Thuật ngữ \"Microsoft Identity\" không mô tả chính xác cơ chế kỹ thuật được vận hành trong tình huống này.",
          "",
          "Thuật ngữ \"Security Center\" không mô tả chính xác cơ chế kỹ thuật được vận hành trong tình huống này.",
          "Login chỉ là hành động đăng nhập đơn thuần, không phải là tên của một dịch vụ bảo mật danh tính toàn diện."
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
          "EKS (Elastic Kubernetes Service) là dịch vụ quản lý Kubernetes trên nền tảng AWS.",
          "GKE (Google Kubernetes Engine) là dịch vụ quản lý Kubernetes trên nền tảng Google Cloud.",
          "AKS (Azure Kubernetes Service) là dịch vụ quản lý Kubernetes chuyên biệt trên nền tảng Azure."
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
          "ISO là file ảnh của đĩa CD/DVD dùng để cài hệ điều hành, khái niệm này đã lỗi thời so với Docker/K8s.",
          "",
          "GitHub Actions là công cụ CI/CD tích hợp sẵn trên nền tảng GitHub, dùng cấu hình YAML để chạy tự động.",
          "Terraform là công cụ Infrastructure as Code (IaC) để tạo tự động hạ tầng đám mây qua file cấu hình."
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
          "Màu sắc UI chỉ để dễ nhìn, không đóng góp vào hiệu năng và độ ổn định của kiến trúc.",
          "",
          "Chạy song song (Parallel) giúp tiết kiệm thời gian CI/CD nhưng không phải là lời giải cho vấn đề cốt lõi đang được hỏi.",
          "Nếu chỉ update 1 phần mà bỏ qua việc đồng bộ toàn bộ cấu trúc (State) sẽ dễ gây ra lỗi bất đồng bộ (Configuration Drift)."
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
          "Triển khai (Deploy) luôn cho 100% user là mô hình rủi ro cao (Big Bang Deployment).",
          "",
          "Việc 'Tắt hệ thống' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "Đổi màu hiển thị chỉ là tính năng phụ trợ của console/UI."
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
          "Port 8080 thường dùng làm cổng mặc định cho các ứng dụng web backend (như Tomcat, Nodejs test).",
          "Port 3000 thường là cổng mặc định của ứng dụng React/NodeJS khi đang dev, không phải dịch vụ hệ thống.",
          "",
          "Port 9100 là cổng mặc định của Node Exporter (tool để đọc chỉ số CPU/RAM của server)."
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
          "Ổ cứng (Storage) chỉ là nơi lưu trữ vật lý.",
          "",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "Xử lý 'Bảo mật' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này."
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
          "Lệnh này dùng để đưa trạng thái của nhánh quay ngược về một commit trước đó.",
          "Lệnh này dùng để đưa trạng thái của nhánh quay ngược về một commit trước đó.",
          "",
          "Lệnh 'git revert' tạo một commit mới để đảo ngược thay đổi an toàn, chứ không 'hủy bỏ hoàn toàn' theo kiểu xóa sổ lịch sử (như git reset)."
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
          "Docker chỉ là runtime chạy một container đơn lẻ, hoàn toàn không có trí tuệ nhân tạo để điều phối hàng nghìn mạng lưới như K8s.",
          "",
          "Terraform là công cụ Infrastructure as Code (IaC) để tạo tự động hạ tầng đám mây qua file cấu hình.",
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent."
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
          "Mã hóa Base64 không an toàn vì dễ dàng bị giải mã ngược lại thành chữ thường, đẩy Base64 lên Git cực kỳ nguy hiểm.",
          "",
          "Giao thức không mã hóa (như HTTP) sẽ làm lộ toàn bộ mật khẩu khi truyền tải trên mạng.",
          "Ghi chú (Comment) chỉ giúp ích cho Dev đọc code, Server không bận tâm đến nội dung comment khi xử lý chạy tự động."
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
          "Việc can thiệp vào tài nguyên vật lý/ảo (như 'Tăng RAM') thuộc về mảng quản lý IaaS thấp hơn, không phải giải pháp DevOps chuẩn trong ngữ cảnh này.",
          "Hạ tầng bị lỗi (như tràn RAM) không thể được xử lý triệt để chỉ bằng cách sửa code phía ứng dụng mà cần can thiệp kiến trúc.",
          "Backup DB là giải pháp phòng hờ khi có sự cố, không giúp tự động tải đều lượng người dùng đang truy cập."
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
          "Sự 'ổn định' là kết quả của một kiến trúc tốt, không phải là cơ chế làm việc của một lệnh kỹ thuật.",
          "Không phải lúc nào phiên bản phần mềm 'Mới nhất' cũng hoạt động tốt nhất. Các công ty thường dùng phiên bản 'LTS' (Ổn định dài hạn).",
          "",
          "Thuật ngữ \"Cho Windows\" không mô tả chính xác cơ chế kỹ thuật được vận hành trong tình huống này."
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
          "Việc thay đổi Hệ điều hành (như đổi Windows sang Linux) sẽ phá vỡ toàn bộ cấu trúc hiện tại của phần mềm.",
          "",
          "Vẽ sơ đồ chỉ mang tính chất lên ý tưởng trên giấy, không thể áp dụng thật trên Cloud.",
          "Khái niệm này quá rộng, đám mây có hàng trăm dịch vụ khác nhau chứ không chỉ định rõ ràng chức năng này."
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
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent.",
          "",
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent.",
          "Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent."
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
          "Mô hình SaaS là nhà cung cấp tự cấp phần mềm (như Gmail), khách hàng chỉ việc xài, không cần lo DevOps.",
          "Mô hình PaaS (như Heroku) cung cấp sẵn môi trường chạy code, nhưng không cung cấp linh hoạt bằng K8s tự quản lý.",
          "",
          "Cấp Database riêng lẻ thuộc mô hình DBaaS (Database as a Service), là một phần rất nhỏ của hạ tầng tổng thể."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      }
    ]
  },
  "on_tap_4": {
    "title": "Đề Ôn Tập Số 04",
    "description": "Bộ đề ôn tập số 4 tập trung vào vận hành hệ thống và CI/CD cơ bản.",
    "questions": [
      {
        "question": "Khái niệm 'Silo' trong môi trường IT truyền thống nghĩa là gì?",
        "options": [
          "Nơi lưu trữ dữ liệu tập trung",
          "Sự thiếu giao tiếp giữa các phòng ban",
          "Một công cụ giám sát",
          "Một quy trình test tự động"
        ],
        "correct": 1,
        "explanation": "Silo (Bức tường vô hình) ngăn cách các team làm việc với nhau, DevOps sinh ra để phá vỡ Silo.",
        "wrongExplanations": [
          "Nơi lưu trữ dữ liệu (Data Warehouse) phục vụ mảng Data Engineering, không nằm ở trung tâm của DevOps CI/CD.",
          "",
          "Công cụ giám sát (như Prometheus) chỉ biết cảnh báo lỗi, không tự sửa hay deploy code được.",
          "Quy trình Test chỉ kiểm tra tính đúng đắn của code, không lo được mảng Network hay Điều phối Container."
        ],
        "referenceFile": "01_DevOps_Introduction.md"
      },
      {
        "question": "Mục tiêu của 'Continuous Delivery' (CD) là gì?",
        "options": [
          "Tự động triển khai thẳng lên môi trường Production mà không cần duyệt",
          "Giữ mã nguồn luôn sẵn sàng triển khai",
          "Kiểm tra mã nguồn thủ công",
          "Giám sát hệ thống mạng"
        ],
        "correct": 1,
        "explanation": "Delivery cần Manual Approval trước khi lên Prod, Deployment thì tự động hoàn toàn.",
        "wrongExplanations": [
          "Việc hệ thống tự động làm từ A đến Z, đẩy mã nguồn thẳng từ lúc Dev viết code lên hệ thống Production cho hàng triệu người dùng mà không cần con người nhúng tay duyệt, đó đích thị là cảnh giới Continuous Deployment.",
          "",
          "DevOps đề cao tự động hóa toàn diện. Bất cứ hành động nào liên quan đến 'Kiểm tra mã nguồn thủ công' đều đi ngược lại triết lý cốt lõi của DevOps.",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm."
        ],
        "referenceFile": "01_DevOps_Introduction.md"
      },
      {
        "question": "Lệnh `git push -u origin main` có tác dụng gì?",
        "options": [
          "Chỉ tải code lên remote",
          "Thiết lập upstream link để đẩy code",
          "Xóa nhánh main trên remote",
          "Tạo nhánh main ở local"
        ],
        "correct": 1,
        "explanation": "Cờ -u (upstream) giúp track nhánh remote tương ứng.",
        "wrongExplanations": [
          "Lệnh `git push` thực hiện tải code lên remote, còn nhiều lệnh khác có chức năng khác.",
          "",
          "Việc 'Xóa nhánh main trên remote' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "Thuật ngữ \"Tạo nhánh main ở local\" không mô tả chính xác cơ chế kỹ thuật được vận hành trong tình huống này."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Git Merge Conflict xảy ra khi nào?",
        "options": [
          "Khi hai người cùng sửa một dòng code",
          "Khi mất mạng",
          "Khi file quá lớn",
          "Khi sai mật khẩu Github"
        ],
        "correct": 0,
        "explanation": "Git không biết phải ưu tiên dòng code của ai nên sẽ báo conflict để người dùng tự chọn.",
        "wrongExplanations": [
          "",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "Dung lượng file lớn sẽ làm chậm tốc độ xử lý mạng, nhưng không gây lỗi cấu trúc trừ khi quá giới hạn bộ nhớ.",
          "Xử lý 'Khi sai mật khẩu Github' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Docker Volume dùng để giải quyết vấn đề gì?",
        "options": [
          "Tăng tốc mạng cho container",
          "Lưu trữ dữ liệu an toàn khi xóa container",
          "Giảm dung lượng image",
          "Chạy nhiều container"
        ],
        "correct": 1,
        "explanation": "Container bị xóa sẽ mất dữ liệu bên trong, Volume giúp mount dữ liệu ra host.",
        "wrongExplanations": [
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "",
          "Giảm dung lượng Image giúp tải app nhanh hơn, nhưng không giúp app tự khởi động lại khi bị sập mạng.",
          "Chạy nhiều Container mà không có bộ cân bằng tải (Load Balancer) thì hệ thống vẫn không thể tiếp nhận nhiều người dùng đồng thời."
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
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ các container đang chạy'.",
          "",
          "Danh sách Image trong ổ cứng không có tác dụng nếu Image đó không được chạy (run) thành Container.",
          "Lệnh hiển thị danh sách các volume ổ cứng chuẩn xác không thể thêm thắt gì khác ngoài `docker volume ls`."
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
          "JSON là định dạng lưu trữ dữ liệu tiêu chuẩn cho các API và ứng dụng web.",
          "XML là ngôn ngữ đánh dấu, hiện ít được sử dụng trong cấu hình DevOps so với YAML/JSON vì cú pháp rườm rà, khó đọc.",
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
          "Lưu trữ log rất quan trọng để dò lỗi, nhưng chỉ xem log thì không làm ứng dụng chạy tốt hơn.",
          "",
          "Tạo Container mới chỉ là bước khởi đầu, không giải quyết được việc định tuyến mạng (Routing) bên trong cụm.",
          "Máy chủ ảo (VM) tốn phút đồng hồ để khởi động, không đáp ứng được tốc độ mở rộng (Auto-scaling) tính bằng giây của K8s."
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
          "Lệnh này dùng để liệt kê danh sách các tài nguyên (như pods, services, nodes).",
          "",
          "Lệnh `kubectl show log <pod_name>` không tồn tại hoặc sai cú pháp chuẩn.",
          "Dùng cho Docker"
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Kubernetes Ingress dùng để làm gì?",
        "options": [
          "Giám sát hệ thống",
          "Lưu trữ cấu hình",
          "Quản lý truy cập từ ngoài vào cluster",
          "Tạo mạng ảo riêng"
        ],
        "correct": 2,
        "explanation": "Ingress đóng vai trò như một Reverse Proxy/API Gateway.",
        "wrongExplanations": [
          "Giám sát hệ thống (Monitoring) thuộc về vòng đời vận hành cuối (Operate), không nằm ở quy trình đóng gói phần mềm ban đầu.",
          "Cấu hình (Config) nên được lưu trữ và tách biệt bởi K8s ConfigMap, thay vì nhúng chết bên trong Container image.",
          "",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Jenkinsfile là gì?",
        "options": [
          "Một file lưu mật khẩu",
          "Tệp định nghĩa quy trình CI/CD",
          "File cấu hình mạng của Jenkins",
          "Một plugin của Jenkins"
        ],
        "correct": 1,
        "explanation": "Lưu pipeline vào code giúp quản lý version dễ dàng.",
        "wrongExplanations": [
          "Xử lý 'Một file lưu mật khẩu' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.",
          "",
          "Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD.",
          "Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD."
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
          "Jenkins Pipeline nếu không cấu hình Node/Agent để chạy thì công việc (Job) sẽ bị treo vĩnh viễn trên hàng đợi.",
          "",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ chạy trên master node'.",
          "Để ép một container khởi chạy trong định dạng chuẩn Declarative Pipeline của Jenkins, không có cách nào khác ngoài việc bắt buộc khai báo cụm khối lệnh rành mạch `agent { docker { ... } }`."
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
          "Thư mục chuẩn xác của GitHub Actions phải là `.github/workflows/`, thiếu hoặc sai tên sẽ khiến Actions không chạy.",
          "Thư mục chuẩn xác của GitHub Actions phải là `.github/workflows/`.",
          "Thư mục /ci/ do một số framework cổ điển dùng, không áp dụng cho GitHub Actions hay GitLab CI chuẩn."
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
          "Việc chèn mật khẩu hay key nhạy cảm thẳng vào file code (Hardcode) là lỗi bảo mật nghiêm trọng.",
          "",
          "Tệp txt Public có thể bị bất kỳ ai tải xuống, tuyệt đối không được lưu trữ thông tin hệ thống.",
          "Triết lý DevOps không cho phép 'Không thể lưu bí mật', mọi khâu đều cần được kiểm soát chặt chẽ và tự động hóa."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Azure Artifacts có chức năng gì?",
        "options": [
          "Chạy test tự động",
          "Lưu trữ mã nguồn",
          "Quản lý và chia sẻ packages cho nhóm",
          "Lên kế hoạch sprint"
        ],
        "correct": 2,
        "explanation": "Đóng vai trò như một kho chứa thư viện nội bộ.",
        "wrongExplanations": [
          "Chạy quy trình test kiểm thử tự động và đóng gói mã nguồn là công việc kinh điển thuộc phân hệ quản lý Azure Pipelines.",
          "Lưu trữ mã nguồn là công việc của Git/GitHub, không thuộc trách nhiệm của Jenkins hay các tool vận hành.",
          "",
          "Lên kế hoạch Sprint là của công cụ Jira hoặc Trello (quy trình Agile), nằm ngoài giới hạn thao tác tự động CI/CD."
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
          "Viết Code là khâu của đội ngũ lập trình viên trên IDE, không phải do phần mềm DevOps thực hiện.",
          "",
          "Giám sát hiệu suất (APM) là mảng của Prometheus/Datadog, công cụ quản lý code không bao gồm mảng này.",
          "Chat nhóm như Slack/Teams chỉ dùng làm kênh gửi cảnh báo (Alert) sau khi lỗi đã được phát hiện."
        ],
        "referenceFile": "07_Azure_DevOps.md"
      },
      {
        "question": "Đặc điểm nổi bật nhất của Ansible so với Puppet và Chef là gì?",
        "options": [
          "Cần cài đặt Agent trên mọi máy con",
          "Không cài Agent, chỉ kết nối qua SSH",
          "Sử dụng ngôn ngữ C++",
          "Chỉ chạy trên Windows"
        ],
        "correct": 1,
        "explanation": "Ansible hoàn toàn Agentless, tiết kiệm tài nguyên và setup nhanh.",
        "wrongExplanations": [
          "Mô hình truyền thống bắt buộc phải cài đặt phần mềm gián điệp (Agent) túc trực lên toàn bộ máy con để chờ nhận lệnh là đặc điểm của Puppet/Chef, Ansible hiện đại hơn khi chỉ sử dụng thẳng kết nối SSH.",
          "",
          "Ngôn ngữ C++ không phổ biến trong việc viết tool hạ tầng tự động (thường dùng Go, Python, hoặc Bash).",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ chạy trên Windows'."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Trong Ansible, 'Idempotence' nghĩa là gì?",
        "options": [
          "Chạy nhanh hơn bình thường",
          "Bảo toàn kết quả khi chạy nhiều lần",
          "Lỗi tự động bỏ qua",
          "Mã hóa dữ liệu"
        ],
        "correct": 1,
        "explanation": "Tính lũy đẳng đảm bảo hệ thống không bị biến đổi nếu đã đạt trạng thái mong muốn.",
        "wrongExplanations": [
          "Tốc độ (nhanh hay chậm) không phải là yếu tố định nghĩa nên bản chất kiến trúc kỹ thuật của công cụ này.",
          "",
          "Triết lý DevOps không cho phép 'Lỗi tự động bỏ qua', mọi khâu đều cần được kiểm soát chặt chẽ và tự động hóa.",
          "Mã hóa dữ liệu tại ổ cứng tĩnh (Data at rest) hoặc truyền tải (In transit) do Cloud cung cấp, không phải công cụ CI."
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
          "Jenkins và các hệ thống CI cổ điển hoạt động theo mô hình bắn lệnh ép buộc xuống (Push model), trong khi đó xu hướng GitOps (như ArgoCD) lại hoạt động dựa vào cơ chế máy trạm tự động kéo cấu hình về (Pull model).",
          "",
          "Đáp án 'Cả hai' thường là bẫy vì các công cụ được đưa ra so sánh luôn có mục đích sử dụng và triết lý thiết kế khác hẳn nhau.",
          "Nhận định 'Không có khái niệm này' là sai lệch so với nguyên lý cấu trúc tiêu chuẩn đang được đề cập."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Lợi ích lớn nhất của việc dùng GitOps (như ArgoCD)?",
        "options": [
          "Chạy code nhanh hơn",
          "Sử dụng Git để dễ dàng Audit và Rollback",
          "Giảm dung lượng Git",
          "Miễn phí server"
        ],
        "correct": 1,
        "explanation": "Mọi thay đổi hạ tầng đều nằm trong Git commit history.",
        "wrongExplanations": [
          "Tốc độ (nhanh hay chậm) không phải là yếu tố định nghĩa nên bản chất kiến trúc kỹ thuật của công cụ này.",
          "",
          "Việc dọn dẹp dung lượng Git bằng cách xóa nhánh cũ rất tốt, nhưng không giải quyết lỗi mã nguồn khi bị xung đột (Conflict).",
          "Việc sử dụng bất cứ một phần mềm vận hành tiện ích nào chăng nữa thì cuối cùng hệ thống vẫn phải tiêu tốn hóa đơn tiền điện (hoặc thuê máy ảo EC2) để vận hành các con Master Node K8s thực thụ."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Terraform `plan` có tác dụng gì?",
        "options": [
          "Tạo mới tài nguyên",
          "Hiển thị trước các thay đổi sẽ thực hiện",
          "Xóa cấu hình",
          "Kiểm tra syntax"
        ],
        "correct": 1,
        "explanation": "Dùng để review trước khi nhấn nút apply (Dry-run).",
        "wrongExplanations": [
          "Lệnh 'terraform apply' mới đảm trách việc tạo mới tài nguyên.",
          "",
          "Lệnh `terraform destroy` dùng để xóa sạch hạ tầng vật lý/đám mây đã được tạo ra trước đó.",
          "Kiểm tra syntax là việc của công cụ Linter, không cung cấp sức mạnh điều phối ứng dụng."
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
          "Lệnh `terraform delete` không tồn tại hoặc sai cú pháp chuẩn.",
          "Lệnh `terraform remove` không tồn tại hoặc sai cú pháp chuẩn.",
          "",
          "Lệnh `terraform drop` không tồn tại hoặc sai cú pháp chuẩn."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Prometheus thu thập metrics theo cơ chế nào?",
        "options": [
          "Push (Ứng dụng chủ động gửi data cho Prometheus)",
          "Prometheus chủ động lấy data (Pull)",
          "TCP Streaming",
          "Ghi vào file"
        ],
        "correct": 1,
        "explanation": "Mặc định Prometheus dùng cơ chế Pull (cào data từ endpoint /metrics).",
        "wrongExplanations": [
          "Theo thiết kế gốc của hệ thống Prometheus là thu thập kéo tự động (Pull). Nên nếu ứng dụng muốn chủ động đẩy số liệu (Push) cho Prometheus thì bắt buộc phải thông qua một thành phần trung gian mang tên Pushgateway.",
          "",
          "Log thường được truyền qua HTTP/TCP/UDP nhưng thuật ngữ chuẩn trong ELK là Log Shippers (như Filebeat) gửi dạng JSON.",
          "Ghi thông tin ra một file txt cục bộ là phương pháp lưu trữ log thô sơ nhất, dễ bị mất khi container khởi động lại."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Node Exporter dùng để làm gì trong Prometheus?",
        "options": [
          "Xuất file Excel",
          "Thu thập metrics phần cứng máy chủ",
          "Gửi cảnh báo",
          "Vẽ biểu đồ"
        ],
        "correct": 1,
        "explanation": "Exporter là bộ chuyển đổi metrics cho hệ thống hoặc app không hỗ trợ sẵn PromQL.",
        "wrongExplanations": [
          "DevOps tự động hóa không xuất file Excel vì các tool tự động (như Grafana) không đọc được định dạng này hiệu quả bằng API.",
          "",
          "Gửi cảnh báo chỉ là bước cuối của quá trình giám sát (Monitoring), nó không tự khắc phục được nguyên nhân gốc rễ gây sập hệ thống.",
          "Vẽ biểu đồ trực quan (Dashboard) là thế mạnh số 1 của Grafana."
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
          "Lưu trữ file không xử lý được các truy vấn dữ liệu phức tạp đòi hỏi cấu trúc rõ ràng như Database.",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "Load Balancer Service tự động cấp phát một Public IP (từ nhà cung cấp Cloud) để cho phép Internet truy cập vào ứng dụng."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Mô hình PaaS (Platform as a Service) cung cấp gì cho developer?",
        "options": [
          "Máy chủ ảo trống trơn",
          "Môi trường cấu hình sẵn để chạy code",
          "Phần mềm hoàn chỉnh như Gmail",
          "Chỉ mạng internet"
        ],
        "correct": 1,
        "explanation": "PaaS giúp dev tập trung vào code, cloud lo phần hạ tầng (VD: Heroku, AWS Elastic Beanstalk).",
        "wrongExplanations": [
          "Đây là đặc điểm của mô hình IaaS, nơi bạn phải tự cài đặt hệ điều hành và phần mềm từ đầu.",
          "",
          "Đây là đặc điểm của mô hình SaaS, cung cấp phần mềm dùng ngay cho người dùng cuối.",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Chỉ thị `EXPOSE` trong Dockerfile có tác dụng gì?",
        "options": [
          "Mở cổng thật sự trên server",
          "Khai báo cổng nội bộ container lắng nghe",
          "Đóng cổng mạng",
          "Chạy ứng dụng"
        ],
        "correct": 1,
        "explanation": "EXPOSE không mở port ra host, phải dùng -p lúc docker run.",
        "wrongExplanations": [
          "Security Group/Firewall không thực sự 'mở' 1 cổng phần cứng, nó chỉ là một màng lọc dữ liệu bằng phần mềm (Software-defined networking).",
          "",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "Cấu hình mạng (Security Group/VPC) không thể tự bật hay 'Chạy ứng dụng', nó chỉ lo mảng bảo vệ đường truyền."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Trong Git, nhánh `master` hoặc `main` thường đóng vai trò gì?",
        "options": [
          "Nhánh nháp để test",
          "Nhánh chính chứa mã nguồn ổn định",
          "Nhánh chứa lỗi",
          "Nhánh đã xóa"
        ],
        "correct": 1,
        "explanation": "Quy ước tiêu chuẩn của cộng đồng Git.",
        "wrongExplanations": [
          "Trong môi trường phát triển thực tế, nhánh được dùng làm nháp để thoải mái phá phách là nhánh 'feature' hoặc 'dev', nhánh master/main là nhánh thiêng liêng cốt lõi không được chạm tới tùy tiện.",
          "",
          "Conflict (Xung đột) xảy ra khi 2 người cùng sửa 1 dòng code, không có nghĩa nhánh đó chứa lỗi (bug) logic.",
          "Việc 'Nhánh đã xóa' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "K8s DaemonSet đảm bảo điều gì?",
        "options": [
          "Chỉ chạy 1 Pod duy nhất",
          "Chạy đúng 1 bản sao Pod trên mỗi Node",
          "Xóa Pod định kỳ",
          "Giám sát mạng"
        ],
        "correct": 1,
        "explanation": "Phù hợp để chạy các tác vụ nền cho node như fluentd, node-exporter.",
        "wrongExplanations": [
          "ReplicaSet có thể chạy hàng trăm Pod, không bị giới hạn ở con số 1.",
          "",
          "ReplicaSet không xóa Pod định kỳ, nó chỉ đảm bảo duy trì đúng số lượng Pod đang chạy mọi lúc.",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Jenkins 'Pipeline' được phân thành 2 dạng cú pháp nào?",
        "options": [
          "XML và JSON",
          "Khai báo (Declarative) và Kịch bản (Scripted)",
          "Bash và Python",
          "Simple và Complex"
        ],
        "correct": 1,
        "explanation": "Declarative dễ đọc (pipeline{}), Scripted mạnh mẽ (node{}).",
        "wrongExplanations": [
          "JSON là định dạng lưu trữ dữ liệu tiêu chuẩn cho các API và ứng dụng web.",
          "",
          "Dù Bash và Python được dùng rộng rãi để viết script, nhưng chuẩn mực của cấu hình IaC/CI hiện đại lại chuộng YAML hoặc JSON.",
          "Thuật ngữ Simple và Complex không đại diện cho bất kỳ định dạng cấu hình kỹ thuật chuẩn nào trong giới lập trình."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Lệnh `terraform fmt` dùng để làm gì?",
        "options": [
          "Định dạng lại mã nguồn Terraform",
          "Xóa code",
          "Biên dịch code",
          "Triển khai hạ tầng"
        ],
        "correct": 0,
        "explanation": "Tự động thụt lề và dọn dẹp format code.",
        "wrongExplanations": [
          "",
          "Git không dùng để xóa code, mà để lưu lịch sử thay đổi để có thể khôi phục bất cứ lúc nào.",
          "Biên dịch code (Build) do Maven/npm đảm nhận, DevOps Platform chỉ gọi các công cụ này chứ không tự đóng vai trò biên dịch.",
          "Triển khai hạ tầng (Infrastructure Provisioning) là công việc của Terraform, AWS CloudFormation."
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
          "JSON là định dạng lưu trữ dữ liệu tiêu chuẩn cho các API và ứng dụng web.",
          "XML là ngôn ngữ đánh dấu, hiện ít được sử dụng trong cấu hình DevOps so với YAML/JSON vì cú pháp rườm rà, khó đọc.",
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
          "Workflow chỉ là cụm từ chỉ luồng công việc chung chung, không đại diện cho chức năng kỹ thuật cụ thể.",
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
          "Mô hình PaaS cung cấp sẵn môi trường (runtime, database) để lập trình viên chỉ việc deploy code.",
          "Mô hình SaaS cung cấp phần mềm hoàn thiện cho người dùng cuối sử dụng ngay.",
          "DaaS (Desktop as a Service) cung cấp môi trường làm việc máy tính ảo qua đám mây."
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
          "Quản lý mã nguồn là vai trò của Source Control Manager (như Git), Terraform/Ansible không đảm trách chức năng này.",
          "",
          "Khởi tạo Server là việc của IaaS (AWS EC2, Terraform), các nền tảng Application Level (như Docker) chỉ chạy trên server đã tạo sẵn.",
          "Hệ thống CI/CD chạy tạm thời rồi tắt (Ephemeral), tuyệt đối cấm dùng để lưu trữ dữ liệu Database cốt lõi của công ty."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      }
    ]
  },
  "on_tap_5": {
    "title": "Đề Ôn Tập Số 05",
    "description": "Bộ đề ôn tập số 5 với 35 câu hỏi chuyên sâu về Cloud, IAC và Container.",
    "questions": [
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
          "DevOps không yêu cầu đắt tiền. Ngược lại, DevOps tận dụng triệt để văn hóa mã nguồn mở (Open Source) miễn phí như Jenkins, Linux, Docker.",
          "",
          "Học ngôn ngữ mới rất tốt cho sự nghiệp, nhưng không phải là lợi thế trực tiếp để gỡ lỗi một server đang bị quá tải trong đêm.",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm."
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
          "Deploy trước khi Test và Build là một quy trình ngược đời và tiềm ẩn rủi ro phá hủy toàn bộ hệ thống Production.",
          "Test phải được thực hiện (Unit Test) ngay sau khi Build, nếu Deploy thẳng lên hệ thống rồi mới Test thì quá nguy hiểm.",
          "",
          "Build là khâu đóng gói mã nguồn đầu tiên, không có sản phẩm Build thì không thể Test hay Deploy được."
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
          "Lệnh git push chịu trách nhiệm làm việc này.",
          "",
          "Lệnh git clone / git pull đảm nhiệm tải code về máy.",
          "Việc 'Xóa file' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống."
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
          "Đặc điểm / tính chất \"Overlay\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          "Đặc điểm / tính chất \"None\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm."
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
          "Docker run đảm nhận khởi động image thành container.",
          "",
          "Tải Image chỉ là khâu chuẩn bị môi trường, không thể tự chạy ứng dụng nếu thiếu lệnh thực thi.",
          "Docker tag làm chức năng đổi (hoặc gắn thêm) tên/version cho image."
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
          "Tên máy chủ (Hostname) không phản ánh được cấu hình hay trạng thái hoạt động thực tế bên trong máy đó.",
          "",
          "Đây chỉ là giao diện tương tác (UI), không mang ý nghĩa của một khái niệm hay công cụ hệ thống.",
          "Khái niệm đang được hỏi thuộc nhóm công cụ tự động hóa hoặc mạng, hoàn toàn không dính líu đến khái niệm Database."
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
          "Nhận định 'Không có điểm khác biệt' là sai lệch so với nguyên lý cấu trúc tiêu chuẩn đang được đề cập.",
          "",
          "Sai, StatefulSet dùng cho các ứng dụng cần lưu trạng thái ổn định (như Database), không liên quan đến tốc độ.",
          "Deployment phù hợp cho các ứng dụng Stateless (không lưu trạng thái) như Web Server."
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
          "Việc tải thủ công file cài đặt về máy rồi nhấp đúp là cách làm của kỹ sư IT ngày xưa, DevOps chuộng việc tải qua script lệnh tự động.",
          "",
          "Đây là chức năng của các dịch vụ IAM (Identity and Access Management) hoặc Keycloak, Azure AD.",
          "Mã nguồn ứng dụng (như code NodeJS/Python) không bao giờ bị mã hóa (encrypt) lúc lưu trên Git vì sẽ làm mất khả năng đọc và kiểm tra chéo của con người."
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
          "Khai báo biến (Variables) chỉ để tái sử dụng giá trị lặp lại, không phải là cơ chế ra lệnh để thay đổi quyền cấu trúc mạng hay bảo mật.",
          "",
          "Viết script Bash rất hiệu quả ở mức server nhỏ, nhưng khi scale hàng nghìn node, Ansible hoặc Terraform tỏ ra vượt trội hơn Bash gấp nhiều lần.",
          "Mặc dù Ansible có dùng SSH để chạy lệnh ở dưới nền, nhưng chức năng của nó mạnh mẽ hơn (Idempotent) chứ không phải chỉ mở luồng SSH thô sơ."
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
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ Git'.",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ TFVC (Team Foundation Version Control)'.",
          "",
          "SVN (Subversion) là hệ thống quản lý phiên bản tập trung cũ, ít dùng hơn Git (phân tán)."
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
          "Không có tool quản lý cấu hình nào có phép màu giúp tăng tốc độ mạng vật lý của giao thức mạng SSH.",
          "",
          "Quản lý plugin là một tính năng cấu hình bổ trợ cực nhỏ bên trong công cụ, không định nghĩa nên mục đích sinh ra của cả nền tảng.",
          "Lưu trữ log rất quan trọng để dò lỗi, nhưng chỉ xem log thì không làm ứng dụng chạy tốt hơn."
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
          "Không dùng Git (Version Control) thì không thể truy vết thay đổi code, làm mất đi cốt lõi đầu tiên của mô hình văn hóa DevOps.",
          "",
          "Terraform là công cụ Infrastructure as Code (IaC) để tạo tự động hạ tầng đám mây qua file cấu hình.",
          "SVN (Subversion) là hệ thống quản lý phiên bản tập trung cũ, ít dùng hơn Git (phân tán)."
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
          "Xử lý 'Mật khẩu mặc định' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.",
          "",
          "Cấu hình Provider (ví dụ AWS/GCP) trong Terraform chỉ khai báo đích đến, không phải là đoạn mã quy định tài nguyên (Resource).",
          "Việc tùy chỉnh màu Text hiển thị ở Console chỉ mang mục đích giải trí / dễ đọc, không hề tác động đến luồng Logic xử lý tự động."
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
          "Việc 'Tắt máy chủ' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "Terraform dùng để tạo cấu trúc mạng (VPC, Subnet), chứ không giám sát tốc độ mạng theo thời gian thực.",
          "",
          "Số lượng người dùng tăng sẽ làm tăng áp lực tải (Load), nhưng bản thân số lượng user không phải là một công nghệ hay giải pháp kỹ thuật."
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
          "Việc 'Xóa dữ liệu cũ' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "",
          "Ổ cứng (Storage) chỉ là nơi lưu trữ vật lý.",
          "Việc nén luồng phim, video tốn cực kỳ nhiều sức mạnh phần cứng GPU/CPU. Cloud cung cấp sẵn dịch vụ xử lý Media riêng biệt chứ không bắt máy chủ Web hay DevOps phải cõng."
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
          "Ổ cứng (Storage) chỉ là nơi lưu trữ vật lý.",
          "",
          "Cung cấp nền tảng (Platform as a Service) thuộc về dịch vụ Cloud, Kubernetes thiên về cung cấp sức mạnh điều phối hạ tầng container.",
          "Cho thuê IP là nhiệm vụ của nhà mạng (ISP) và Cloud Provider, không liên quan đến chức năng điều hướng mạng của bộ cân bằng tải ứng dụng nội bộ."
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
          "Cài đặt phần mềm chỉ là một bước của Ops (Operations), trong khi DevOps đòi hỏi quy trình khép kín tự động từ khâu viết code (Dev).",
          "",
          "Chỉ Copy file code lên server thì server sẽ không chạy được nếu môi trường máy (NodeJS/Python) không được cài đặt tương thích (Đó là lý do Docker ra đời).",
          "Đổi quyền (chmod) giúp nâng cao mức bảo mật cục bộ trên file Linux, nhưng không che chở được ứng dụng khỏi các cuộc tấn công quét lỗ hổng từ mạng Internet."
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
          "Việc 'Xóa file' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "",
          "Lưu trữ log rất quan trọng để dò lỗi, nhưng chỉ xem log thì không làm ứng dụng chạy tốt hơn.",
          "Xử lý 'Cài đặt mật khẩu' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này."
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
          "Load Balancer giúp phân tán lượt truy cập (Traffic) nhưng không thể tự động xử lý lỗi sập Database nếu Database không được cấu hình Master-Slave.",
          "",
          "Để lưu trữ vĩnh viễn trong K8s cần Volume/PersistentVolume, chứ bản thân Pod/Container luôn bị xóa sạch dữ liệu nếu bị reset.",
          "Phân quyền (RBAC) rất quan trọng để cấp quyền cho Developer, nhưng không đóng vai trò trực tiếp trong việc CI/CD pipeline biên dịch tự động phần mềm."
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
          "Flag `-force` là cú pháp cũ và rất nguy hiểm, ép buộc áp dụng một cách mù quáng, không phản ánh tính an toàn của IaC.",
          "Flag `-auto-approve` bỏ qua khâu Review cấu hình, chỉ dùng trong kịch bản CI tự động hoàn toàn, nhưng nó không phải là lệnh định nghĩa tài nguyên.",
          "Bất cứ thao tác nào cập nhật hoặc phá hủy hệ thống hạ tầng quan trọng, lệnh CLI luôn bắt buộc yêu cầu tham số xác nhận kế hoạch (Plan) trừ khi cố tình ép bằng flag Auto-Approve rủi ro cao.",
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
          "Yếu tố phi kỹ thuật như Thời tiết tuy có thể làm sập trung tâm dữ liệu, nhưng không thuộc phạm vi xử lý kỹ thuật phần mềm của DevOps.",
          "",
          "Xử lý 'Danh sách mật khẩu' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.",
          "Log ứng dụng hỗ trợ truy vết lỗi (Troubleshooting) khi code chạy hỏng, nhưng không đại diện cho cấu trúc hạ tầng mạng lưới."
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
          "Hành động 'Cài thư viện' (như npm install) là thao tác cấp thấp (App dependencies), không phải là công cụ triển khai hạ tầng DevOps chuyên biệt.",
          "",
          "Thiết lập phân quyền hạn (IAM/RBAC) đảm bảo bảo mật nhưng không thúc đẩy quá trình Continuous Deployment nhanh hơn.",
          "Việc xác nhận hệ điều hành đang dùng không có tác dụng thay đổi hiệu suất luồng xử lý tự động (Pipeline)."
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
          "Ổ cứng (Storage) chỉ là nơi lưu trữ vật lý.",
          "",
          "File Storage dễ thiết lập và chia sẻ mạng, nhưng gặp bất lợi về độ trễ (Latency) so với Block Storage chuẩn.",
          "Dữ liệu Database (Stateful) khó quản lý và tự động hóa phục hồi hơn rất nhiều so với ứng dụng Web thông thường (Stateless)."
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
          "Lệnh này tạo nhánh con phân kỳ thành công nhưng con trỏ vị trí hiện tại (HEAD) của bạn vẫn chưa di chuyển khỏi nơi xuất phát (muốn chuyển thì dùng git checkout/switch).",
          "Lệnh 'git switch' chỉ có tác dụng chuyển nhánh. Muốn tạo nhánh mới và chuyển sang nhánh đó ngay thì phải dùng 'git switch -c'.",
          "Lệnh `git make-branch` không tồn tại hoặc sai cú pháp chuẩn."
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
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ dùng trong nội bộ'.",
          "Mạng (Networking) chịu trách nhiệm kết nối, không đóng vai trò quản lý phần mềm.",
          "Cloud Load Balancer (ELB/ALB) chuyên gánh lượng truy cập cực mạnh từ ngoài Internet, không tối ưu cho việc liên lạc siêu tốc nội bộ giữa 2 microservices."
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
          "Java là ngôn ngữ lập trình phổ biến để viết ứng dụng doanh nghiệp, không phải khái niệm DevOps được hỏi.",
          "C# là ngôn ngữ lập trình, nó không trực tiếp đóng vai trò như một quy trình hay công cụ DevOps.",
          "Go (Golang) là ngôn ngữ lập trình được dùng để viết ra Docker và Kubernetes, nhưng nó không phải đáp án cần tìm."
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
          "Đặc điểm / tính chất \"Kube-apiserver\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          "",
          "Đặc điểm / tính chất \"etcd\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.",
          "Đặc điểm / tính chất \"Kube-scheduler\" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm."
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
          "Việc 'Tắt hết rồi bật bản mới' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu 'Chỉ mở cho 1% user'.",
          "Môi trường Blue chỉ đóng vai trò chứa bản cũ đang chạy, việc kích hoạt bản mới phụ thuộc vào cấu hình đổi hướng truy cập sang môi trường Green."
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
          "AKS (Azure Kubernetes Service) là dịch vụ quản lý Kubernetes chuyên biệt trên nền tảng Azure.",
          "GKE (Google Kubernetes Engine) là dịch vụ quản lý Kubernetes trên nền tảng Google Cloud.",
          "",
          "EBS là dịch vụ cấp phát ổ cứng ảo vĩnh viễn với hiệu năng rất cao (Block Storage), nó là mảng vật lý ổ đĩa lưu trữ, hoàn toàn vô can đến định tuyến mạng nội bộ ảo VPC."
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
          "Việc đẩy chìa khóa mã hóa (key/secret) lọt ra môi trường Git công cộng là một thảm họa không thể bào chữa. Các con Bot của hacker sẽ rà quét liên tục toàn cầu và chiếm đoạt tài nguyên của bạn chỉ trong vỏn vẹn dưới 5 phút.",
          "",
          "Việc 'Xóa state đi' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.",
          "Email rất phù hợp để gửi báo cáo tóm tắt, nhưng không phù hợp cho cảnh báo sự cố khẩn cấp độ trễ bằng 0 so với Slack hay PagerDuty."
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
          "Lệnh này chỉ liệt kê các container đang hoạt động (running).",
          "",
          "Danh sách process",
          "Lệnh 'docker logs' dùng để in ra text log của ứng dụng, để xem mức tiêu thụ RAM/CPU thời gian thực phải dùng 'docker stats'."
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
          "Lệnh `git new` không tồn tại hoặc sai cú pháp chuẩn.",
          "",
          "Lệnh `git start` không tồn tại hoặc sai cú pháp chuẩn.",
          "Lệnh `git create` không tồn tại hoặc sai cú pháp chuẩn."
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
          "Các thuật ngữ này hoàn toàn xa lạ và không thuộc về bộ từ vựng của CI/CD hay DevOps.",
          "Đây thuộc về các giai đoạn thiết kế đồ họa hoặc phần mềm cổ điển, không đại diện cho triết lý kết hợp Dev & Ops.",
          "Optimizer không phải là một vai trò hay văn hóa tiêu chuẩn trong mô hình nhóm DevOps."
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
          "Biểu đồ tròn không thể hiện sự biến đổi dữ liệu theo trục thời gian (Time-series) - một yếu tố cực kỳ quan trọng trong giám sát hệ thống.",
          "",
          "Text chỉ hiển thị số liệu chết ở thời điểm hiện tại, không cho Ops góc nhìn về xu hướng (trend) quá khứ.",
          "Dành cho phân bổ mật độ"
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      }
    ]
  },
  "on_tap_6": {
    "title": "Đề Ôn Tập Số 06",
    "description": "35 Câu trắc nghiệm bám sát cấu trúc đề thi kỳ trước.",
    "questions": [
      {
        "question": "Trong Git, lệnh nào được sử dụng để sao chép một repository từ remote server (như GitHub) về máy tính cục bộ?",
        "options": [
          "git init",
          "git pull",
          "git clone",
          "git copy"
        ],
        "correct": 2,
        "explanation": "Lệnh `git clone` tạo ra một bản sao hoàn chỉnh của remote repository về máy local, bao gồm toàn bộ lịch sử commit.",
        "wrongExplanations": [
          "`git init` dùng để khởi tạo một repository mới hoàn toàn trống rỗng trên máy local.",
          "`git pull` dùng để lấy các thay đổi mới nhất từ remote và gộp vào nhánh hiện tại, không phải để tải toàn bộ repo từ đầu.",
          "",
          "`git copy` không phải là một lệnh hợp lệ của Git."
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "Các lệnh cơ bản",
        "referenceSectionId": "các-lệnh-cơ-bản"
      },
      {
        "question": "Nếu bạn đang ở nhánh `feature` và muốn gộp các thay đổi từ nhánh `main` vào `feature`, bạn sử dụng lệnh nào?",
        "options": [
          "git merge feature",
          "git merge main",
          "git rebase feature",
          "git checkout main"
        ],
        "correct": 1,
        "explanation": "Khi đang đứng ở nhánh `feature`, lệnh `git merge main` sẽ lấy các thay đổi từ `main` và gộp vào `feature`.",
        "wrongExplanations": [
          "`git merge feature` sẽ cố gắng gộp nhánh `feature` vào chính nó (vô nghĩa).",
          "",
          "`git rebase feature` không gộp nhánh main vào, mà cố gắng rebase dựa trên feature.",
          "`git checkout main` chỉ đơn giản là chuyển sang nhánh `main`, không thực hiện việc gộp."
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "Branching và Merging",
        "referenceSectionId": "branching-và-merging"
      },
      {
        "question": "Terraform là công cụ thuộc phân loại nào trong hệ sinh thái DevOps?",
        "options": [
          "Configuration Management",
          "Quản lý và Khởi tạo Hạ tầng",
          "Continuous Integration",
          "Container Orchestration"
        ],
        "correct": 1,
        "explanation": "Terraform là công cụ Infrastructure as Code (IaC) chuyên dùng để khởi tạo và quản lý hạ tầng đám mây (Provisioning).",
        "wrongExplanations": [
          "Configuration Management là lĩnh vực của Ansible, Chef, Puppet (cấu hình phần mềm bên trong server).",
          "",
          "Continuous Integration là lĩnh vực của Jenkins, GitHub Actions.",
          "Container Orchestration là lĩnh vực của Kubernetes, Docker Swarm."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Terraform là gì?",
        "referenceSectionId": "terraform-là-gì"
      },
      {
        "question": "Trong vòng đời làm việc của Terraform (Terraform Workflow), bước nào chịu trách nhiệm tải về các provider plugins cần thiết?",
        "options": [
          "terraform init",
          "terraform plan",
          "terraform apply",
          "terraform validate"
        ],
        "correct": 0,
        "explanation": "`terraform init` khởi tạo thư mục làm việc, tải về provider plugins và thiết lập backend.",
        "wrongExplanations": [
          "",
          "`terraform plan` chỉ xem trước các thay đổi sẽ được tạo.",
          "`terraform apply` thực thi việc tạo mới, sửa đổi hoặc xóa tài nguyên.",
          "`terraform validate` kiểm tra cú pháp của file cấu hình có hợp lệ hay không."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Vòng đời làm việc",
        "referenceSectionId": "vòng-đời-làm-việc"
      },
      {
        "question": "File `terraform.tfstate` có vai trò gì?",
        "options": [
          "Lưu trữ mã nguồn cấu hình hạ tầng",
          "Lưu trữ trạng thái hiện tại của hạ tầng thực tế",
          "Định nghĩa các biến môi trường",
          "Cấu hình giao diện người dùng"
        ],
        "correct": 1,
        "explanation": "Terraform sử dụng state file (`terraform.tfstate`) để theo dõi các tài nguyên đã tạo, so sánh cấu hình với thực tế để đưa ra quyết định thay đổi.",
        "wrongExplanations": [
          "Mã nguồn cấu hình hạ tầng được lưu trong các file `.tf`.",
          "",
          "Biến môi trường được lưu trong file `terraform.tfvars` hoặc các file biến khác.",
          "Terraform không cấu hình giao diện người dùng, nó quản lý hạ tầng đám mây."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Terraform State",
        "referenceSectionId": "terraform-state"
      },
      {
        "question": "Trong Terraform, nếu muốn xóa toàn bộ hạ tầng đã tạo, lệnh nào được sử dụng?",
        "options": [
          "terraform delete",
          "terraform remove",
          "terraform destroy",
          "terraform clean"
        ],
        "correct": 2,
        "explanation": "Lệnh `terraform destroy` được sử dụng để xóa bỏ tất cả các tài nguyên hạ tầng đã được cấu hình và tạo ra bởi Terraform.",
        "wrongExplanations": [
          "`terraform delete` không phải là lệnh hợp lệ.",
          "`terraform remove` không tồn tại trong tập lệnh chuẩn.",
          "",
          "`terraform clean` không có trong Terraform, thường được dùng trong các công cụ build như Maven."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Các lệnh cơ bản",
        "referenceSectionId": "các-lệnh-cơ-bản"
      },
      {
        "question": "Thành phần nào của Jenkins chịu trách nhiệm lưu trữ cấu hình, giao diện người dùng và điều phối các công việc (Jobs)?",
        "options": [
          "Jenkins Node",
          "Jenkins Agent",
          "Jenkins Controller",
          "Jenkins Executor"
        ],
        "correct": 2,
        "explanation": "Jenkins Controller (trước đây gọi là Master) là trung tâm điều khiển, lưu trữ cấu hình, plugin và phân phối task cho các Agent.",
        "wrongExplanations": [
          "Jenkins Node/Agent là máy con thực thi trực tiếp các tác vụ (build, test) do Controller giao phó.",
          "Jenkins Executor là một luồng (thread) chạy trên Agent để thực hiện build.",
          "",
          "Cả Node, Agent và Executor đều không đảm nhận việc cấu hình giao diện hay điều phối toàn cục."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Kiến trúc Jenkins",
        "referenceSectionId": "kiến-trúc-jenkins"
      },
      {
        "question": "Jenkins Pipeline được định nghĩa bằng ngôn ngữ nào?",
        "options": [
          "Python",
          "Groovy",
          "Bash",
          "JavaScript"
        ],
        "correct": 1,
        "explanation": "Jenkins Pipeline được viết dưới dạng mã code (Jenkinsfile) sử dụng cú pháp ngôn ngữ Groovy.",
        "wrongExplanations": [
          "Python thường được dùng để viết script automation, không phải ngôn ngữ định nghĩa Jenkins Pipeline.",
          "",
          "Bash dùng cho shell script trên Linux, có thể gọi bên trong Pipeline nhưng không dùng để cấu trúc Pipeline.",
          "JavaScript dùng nhiều trong web frontend hoặc Node.js, không dùng cho Jenkinsfile."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Jenkins Pipeline",
        "referenceSectionId": "jenkins-pipeline"
      },
      {
        "question": "Trong mô hình CI/CD của Jenkins, Webhook có chức năng gì?",
        "options": [
          "Bảo vệ server Jenkins khỏi tấn công DDoS",
          "Gửi sự kiện từ Git đến Jenkins khi có code mới",
          "Tải source code từ Jenkins về máy local",
          "Phân quyền truy cập cho người dùng Jenkins"
        ],
        "correct": 1,
        "explanation": "Webhook là cơ chế để GitHub/GitLab chủ động gọi API (bắn sự kiện) sang Jenkins ngay khi có code mới, giúp kích hoạt pipeline tự động (Continuous Integration).",
        "wrongExplanations": [
          "Bảo vệ DDoS là nhiệm vụ của Firewall/WAF, không phải Webhook.",
          "",
          "Tải code là lệnh `git pull` hoặc thao tác clone, không liên quan đến Webhook.",
          "Phân quyền người dùng do Role-Based Access Control (RBAC) xử lý."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Triggering Pipeline",
        "referenceSectionId": "triggering-pipeline"
      },
      {
        "question": "Giai đoạn (Stage) nào thường KHÔNG nằm trong một quy trình Continuous Integration (CI) tiêu chuẩn?",
        "options": [
          "Biên dịch mã nguồn",
          "Chạy Unit Test",
          "Triển khai lên Production",
          "Kiểm tra chất lượng mã"
        ],
        "correct": 2,
        "explanation": "Deploy to Production thuộc về quy trình Continuous Deployment/Delivery (CD), không nằm trong CI (chỉ tập trung tích hợp, build và test).",
        "wrongExplanations": [
          "Build là bước cơ bản đầu tiên của CI để đảm bảo code dịch thành công.",
          "Test giúp phát hiện lỗi sớm khi code mới được đưa lên.",
          "",
          "Code Analysis (như SonarQube) là chuẩn mực trong CI để kiểm tra lỗi bảo mật hoặc syntax."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "CI/CD Pipeline",
        "referenceSectionId": "cicd-pipeline"
      },
      {
        "question": "AWS EC2 (Elastic Compute Cloud) cung cấp dịch vụ gì?",
        "options": [
          "Cung cấp Lưu trữ đối tượng",
          "Cung cấp Máy chủ ảo",
          "Quản lý Cơ sở dữ liệu",
          "Mạng riêng ảo"
        ],
        "correct": 1,
        "explanation": "AWS EC2 cung cấp máy chủ ảo hóa trên đám mây, cho phép người dùng chạy các ứng dụng như một máy tính thực thụ.",
        "wrongExplanations": [
          "Lưu trữ đối tượng là dịch vụ Amazon S3.",
          "",
          "Quản lý cơ sở dữ liệu quan hệ là dịch vụ Amazon RDS.",
          "Mạng riêng ảo là dịch vụ Amazon VPC."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "AWS Services",
        "referenceSectionId": "aws-services"
      },
      {
        "question": "Dịch vụ lưu trữ Object Storage nổi tiếng của AWS là gì?",
        "options": [
          "Amazon EBS",
          "Amazon EFS",
          "Amazon S3",
          "Amazon RDS"
        ],
        "correct": 2,
        "explanation": "Amazon S3 là dịch vụ lưu trữ đối tượng (Object Storage) cung cấp khả năng lưu trữ vô hạn cho file, hình ảnh, video, backup.",
        "wrongExplanations": [
          "EBS cung cấp Block Storage (như ổ cứng cắm vào máy ảo EC2).",
          "EFS cung cấp File Storage (hệ thống file chia sẻ qua mạng NFS).",
          "",
          "RDS dùng cho cơ sở dữ liệu có cấu trúc (SQL)."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "AWS Storage",
        "referenceSectionId": "aws-storage"
      },
      {
        "question": "Trong kiến trúc Azure, Resource Group đóng vai trò gì?",
        "options": [
          "Một máy chủ vật lý chứa các máy ảo",
          "Một kho lưu trữ mã nguồn tương tự GitHub",
          "Vùng chứa logic gom nhóm các tài nguyên",
          "Một công cụ giám sát hiệu suất"
        ],
        "correct": 2,
        "explanation": "Azure Resource Group là một container logic dùng để quản lý vòng đời và gom nhóm các tài nguyên (như VM, Database, VNet) của một dự án với nhau.",
        "wrongExplanations": [
          "Máy chủ vật lý là hạ tầng ngầm của Azure, người dùng không quản lý trực tiếp.",
          "Kho lưu trữ mã nguồn là Azure Repos (trong Azure DevOps).",
          "",
          "Công cụ giám sát hiệu suất là Azure Monitor."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "Azure Concepts",
        "referenceSectionId": "azure-concepts"
      },
      {
        "question": "Dịch vụ nào của Azure tương đương với AWS EC2?",
        "options": [
          "Azure Blob Storage",
          "Azure SQL Database",
          "Azure Virtual Machines",
          "Azure App Service"
        ],
        "correct": 2,
        "explanation": "Azure VM cung cấp máy chủ ảo (IaaS), là đối trọng trực tiếp của AWS EC2.",
        "wrongExplanations": [
          "Azure Blob Storage tương đương với AWS S3 (Object Storage).",
          "Azure SQL Database tương đương với AWS RDS.",
          "",
          "Azure App Service tương đương với AWS Elastic Beanstalk (PaaS)."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "So sánh AWS và Azure",
        "referenceSectionId": "so-sánh-aws-và-azure"
      },
      {
        "question": "Trong Docker Swarm, Node đóng vai trò điều khiển, phân bổ task và quản lý trạng thái của cluster gọi là gì?",
        "options": [
          "Worker Node",
          "Manager Node",
          "Master Node",
          "Leader Node"
        ],
        "correct": 1,
        "explanation": "Manager Node là nút quản lý chính trong Docker Swarm, thực hiện điều phối container, theo dõi trạng thái và duy trì cluster.",
        "wrongExplanations": [
          "Worker Node chỉ nhận lệnh và chạy các container (task) được giao.",
          "",
          "Master Node là thuật ngữ thường dùng trong Kubernetes, trong Swarm gọi là Manager.",
          "Leader Node là một Manager được bầu ra bằng thuật toán Raft để trực tiếp ghi nhận thay đổi, nhưng gọi chung chức năng vẫn là Manager Node."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Kiến trúc Docker Swarm",
        "referenceSectionId": "kiến-trúc-docker-swarm"
      },
      {
        "question": "Docker Swarm sử dụng thuật toán nào để đảm bảo tính đồng thuận (consensus) giữa các Manager Node?",
        "options": [
          "Paxos",
          "Raft",
          "Gossip",
          "Round Robin"
        ],
        "correct": 1,
        "explanation": "Docker Swarm sử dụng thuật toán Raft Consensus để quản lý trạng thái cluster một cách nhất quán giữa các Manager Nodes, đảm bảo luôn có 1 Leader.",
        "wrongExplanations": [
          "Paxos cũng là thuật toán đồng thuận nhưng phức tạp hơn, Swarm dùng Raft.",
          "",
          "Gossip protocol dùng cho truyền thông mạng (overlay network) giữa các node, không phải để bầu Leader.",
          "Round Robin là thuật toán cân bằng tải (load balancing)."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Thuật toán Raft",
        "referenceSectionId": "thuật-toán-raft"
      },
      {
        "question": "Khái niệm 'Service' trong Docker Swarm định nghĩa điều gì?",
        "options": [
          "Một container duy nhất đang chạy",
          "Khai báo trạng thái ứng dụng chạy trên cluster",
          "Một công cụ giám sát mạng",
          "Một kho lưu trữ image nội bộ"
        ],
        "correct": 1,
        "explanation": "Service là khái niệm trung tâm trong Swarm, cho phép bạn định nghĩa ứng dụng muốn chạy (image gì, mở port nào, cần bao nhiêu bản sao - replicas).",
        "wrongExplanations": [
          "Một container đơn lẻ được gọi là một Task trong Swarm, Service quản lý nhiều Task.",
          "",
          "Công cụ giám sát mạng không liên quan đến Service.",
          "Kho lưu trữ image là Docker Registry."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Các khái niệm chính",
        "referenceSectionId": "các-khái-niệm-chính"
      },
      {
        "question": "Tính năng 'Routing Mesh' trong Docker Swarm có tác dụng gì?",
        "options": [
          "Chặn các truy cập từ bên ngoài vào cluster",
          "Truy cập dịch vụ qua bất kỳ Node nào trong cụm",
          "Tự động tăng số lượng container khi CPU quá tải",
          "Đồng bộ hóa dữ liệu giữa các ổ cứng vật lý"
        ],
        "correct": 1,
        "explanation": "Routing Mesh phân giải yêu cầu mạng: Bạn có thể truy cập port được publish trên bất kỳ IP Node nào trong Swarm, nó sẽ tự động định tuyến đến Node đang chứa container thực thi.",
        "wrongExplanations": [
          "Chặn truy cập là nhiệm vụ của Firewall.",
          "",
          "Tự động tăng container là Auto-Scaling, Swarm không tự làm điều này theo CPU mặc định.",
          "Đồng bộ dữ liệu ổ cứng là việc của hệ thống lưu trữ phân tán (như GlusterFS)."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Routing Mesh",
        "referenceSectionId": "routing-mesh"
      },
      {
        "question": "Thành phần nhỏ nhất có thể được triển khai (deploy) và quản lý trong Kubernetes là gì?",
        "options": [
          "Container",
          "Node",
          "Pod",
          "Service"
        ],
        "correct": 2,
        "explanation": "Trong K8s, Pod là đơn vị tính toán nhỏ nhất có thể tạo và quản lý. Một Pod có thể chứa một hoặc nhiều container chia sẻ chung mạng và không gian lưu trữ.",
        "wrongExplanations": [
          "Container là công nghệ cốt lõi nhưng K8s không quản lý container trực tiếp mà bọc nó trong Pod.",
          "Node là máy chủ vật lý hoặc máy ảo, là nơi chạy các Pod.",
          "",
          "Service là thành phần mạng giúp định tuyến traffic vào các Pod."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Pod",
        "referenceSectionId": "pod"
      },
      {
        "question": "Control Plane của Kubernetes bao gồm các thành phần nào?",
        "options": [
          "API Server, etcd, Scheduler, Kubelet",
          "API Server, etcd, Scheduler, Controller",
          "API Server, Proxy, Scheduler, Controller",
          "Ingress, etcd, Scheduler, Controller"
        ],
        "correct": 1,
        "explanation": "Control Plane (Master Node) chứa bộ não của cluster gồm: API Server (giao tiếp), etcd (lưu trạng thái), Scheduler (lập lịch Pod), Controller Manager (quản lý trạng thái).",
        "wrongExplanations": [
          "Sai ở `Kubelet`. Kubelet là thành phần của Worker Node.",
          "",
          "Sai ở `Proxy`. kube-proxy là thành phần của Worker Node.",
          "Sai ở `Ingress`. Ingress là một resource định tuyến mạng, không phải thành phần cốt lõi của Control Plane."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Kiến trúc Kubernetes",
        "referenceSectionId": "kiến-trúc-kubernetes"
      },
      {
        "question": "Đối tượng (Resource) nào trong K8s được dùng để đảm bảo luôn có số lượng Pod (replicas) nhất định đang chạy và hỗ trợ Rolling Update?",
        "options": [
          "DaemonSet",
          "StatefulSet",
          "Deployment",
          "Job"
        ],
        "correct": 2,
        "explanation": "Deployment quản lý ReplicaSet để đảm bảo số lượng bản sao, đồng thời cung cấp khả năng cập nhật không gián đoạn (Rolling Update) và Rollback cho ứng dụng stateless.",
        "wrongExplanations": [
          "DaemonSet đảm bảo mỗi Node chạy đúng 1 Pod.",
          "StatefulSet dùng cho ứng dụng có trạng thái (Database).",
          "",
          "Job dùng để chạy các tác vụ một lần rồi kết thúc."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Deployment",
        "referenceSectionId": "deployment"
      },
      {
        "question": "Để gán một IP cố định hoặc một DNS name giúp các Pod giao tiếp với nhau ổn định (vì Pod IP thường xuyên thay đổi), ta dùng resource nào?",
        "options": [
          "Ingress",
          "Service",
          "ConfigMap",
          "Secret"
        ],
        "correct": 1,
        "explanation": "Service cung cấp một địa chỉ IP ảo và DNS ổn định để định tuyến lưu lượng mạng (traffic) đến một nhóm các Pod đang chạy.",
        "wrongExplanations": [
          "Ingress cấu hình định tuyến từ bên ngoài internet vào Service.",
          "",
          "ConfigMap dùng để lưu cấu hình môi trường.",
          "Secret dùng lưu dữ liệu nhạy cảm (mật khẩu)."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Service",
        "referenceSectionId": "service"
      },
      {
        "question": "Namespace trong Kubernetes có tác dụng chính là gì?",
        "options": [
          "Phân chia cụm lớn thành nhiều cụm nhỏ logic",
          "Tạo ra mạng riêng ảo (VPC) cho các Pod",
          "Chia sẻ dữ liệu (volume) giữa nhiều ứng dụng khác nhau",
          "Giám sát log của các container"
        ],
        "correct": 0,
        "explanation": "Namespace tạo ra các không gian tách biệt trong cùng một cluster để quản lý tài nguyên hiệu quả, thường chia theo dự án, môi trường (dev, test, prod).",
        "wrongExplanations": [
          "",
          "Mạng riêng ảo do Network Policy hoặc CNI xử lý.",
          "Chia sẻ dữ liệu dùng Persistent Volume (PV).",
          "Giám sát log dùng fluentd hoặc ELK stack."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Namespace",
        "referenceSectionId": "namespace"
      },
      {
        "question": "Loại Service nào trong Kubernetes cho phép ứng dụng của bạn được truy cập trực tiếp từ mạng bên ngoài (Internet) thông qua một cổng ngẫu nhiên trên mỗi Node (thường từ 30000-32767)?",
        "options": [
          "ClusterIP",
          "NodePort",
          "LoadBalancer",
          "ExternalName"
        ],
        "correct": 1,
        "explanation": "NodePort mở một port cố định trên mỗi Node của cluster. Bất kỳ traffic nào gửi tới `<NodeIP>:<NodePort>` đều được chuyển đến Service.",
        "wrongExplanations": [
          "ClusterIP chỉ cho phép truy cập nội bộ trong cluster.",
          "",
          "LoadBalancer yêu cầu hạ tầng Cloud cung cấp Load Balancer riêng tư.",
          "ExternalName map service K8s ra một domain bên ngoài."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Service Types",
        "referenceSectionId": "service-types"
      },
      {
        "question": "Để lưu trữ các cấu hình bảo mật như Mật khẩu Database, API Keys trong Kubernetes mà không lộ trong Pod YAML, ta nên dùng gì?",
        "options": [
          "ConfigMap",
          "Environment Variable",
          "Secret",
          "Volume"
        ],
        "correct": 2,
        "explanation": "Secret là đối tượng chuyên dùng để lưu trữ dữ liệu nhạy cảm một cách an toàn (mã hóa Base64) thay vì hardcode trực tiếp.",
        "wrongExplanations": [
          "ConfigMap dùng cho cấu hình không nhạy cảm (plain text).",
          "Environment Variable nếu ghi thẳng vào YAML sẽ bị lộ.",
          "",
          "Volume chỉ là nơi gắn ổ đĩa lưu trữ, không dùng quản lý cấu hình mật khẩu trực tiếp."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Secret & ConfigMap",
        "referenceSectionId": "secret--configmap"
      },
      {
        "question": "GitOps là gì?",
        "options": [
          "Một phiên bản nâng cấp của Git",
          "Mô hình dùng Git làm nguồn chân lý duy nhất",
          "Một lệnh đặc biệt trong GitHub",
          "Một phần mềm quản lý container"
        ],
        "correct": 1,
        "explanation": "GitOps áp dụng quy trình Git (PR, Code Review, Commit) vào việc quản lý hạ tầng và deploy. Mọi trạng thái mong muốn đều nằm trong Git.",
        "wrongExplanations": [
          "GitOps là triết lý/mô hình, không phải phần mềm nâng cấp.",
          "",
          "Không phải là lệnh trong GitHub.",
          "ArgoCD/Flux là phần mềm GitOps quản lý container, GitOps bản thân nó là mô hình."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "GitOps là gì?",
        "referenceSectionId": "gitops-là-gì"
      },
      {
        "question": "ArgoCD thuộc loại công cụ CI/CD nào?",
        "options": [
          "Continuous Integration",
          "Continuous Deployment (Push)",
          "Continuous Deployment (Pull)",
          "Code Quality Analysis"
        ],
        "correct": 2,
        "explanation": "ArgoCD sử dụng mô hình Pull: nó chạy bên trong cluster Kubernetes, liên tục theo dõi (pull) Git repository và tự động đồng bộ (sync) K8s cluster sao cho giống với Git.",
        "wrongExplanations": [
          "ArgoCD không làm CI (build code, chạy test).",
          "Mô hình Push là Jenkins/GitHub Actions đẩy thẳng lệnh `kubectl apply` vào cluster. ArgoCD chủ động kéo (Pull) thay vì bị đẩy.",
          "",
          "Phân tích chất lượng code là SonarQube."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "ArgoCD Architecture",
        "referenceSectionId": "argocd-architecture"
      },
      {
        "question": "Trạng thái 'OutOfSync' trong ArgoCD nghĩa là gì?",
        "options": [
          "Git repository bị xóa",
          "Trạng thái cluster không khớp với cấu hình Git",
          "ArgoCD bị mất kết nối mạng",
          "Ứng dụng đang bị lỗi crashLoopBackOff"
        ],
        "correct": 1,
        "explanation": "Khi có ai đó sửa trực tiếp trên K8s hoặc có code mới trên Git chưa được áp dụng, ArgoCD sẽ phát hiện sự khác biệt và báo trạng thái `OutOfSync`.",
        "wrongExplanations": [
          "Repo bị xóa sẽ báo lỗi kết nối Repository.",
          "",
          "Mất kết nối sẽ báo Unknown hoặc Error.",
          "CrashLoopBackOff làm ứng dụng Degraded, cấu hình vẫn có thể InSync."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Synchronization",
        "referenceSectionId": "synchronization"
      },
      {
        "question": "Tính năng 'Self-Heal' trong ArgoCD có tác dụng gì?",
        "options": [
          "Tự khởi động lại máy chủ (Node) khi bị treo",
          "Tự động vá lỗi bảo mật mã nguồn",
          "Tự động hoàn tác mọi thay đổi thủ công",
          "Tự động xóa các file rác trong Git"
        ],
        "correct": 2,
        "explanation": "Nếu có người tự ý gõ lệnh `kubectl edit` thay đổi cấu hình, Self-Heal của ArgoCD sẽ lập tức khôi phục (rollback) lại theo đúng file YAML trên Git.",
        "wrongExplanations": [
          "K8s Auto-Scaler xử lý Node, không phải ArgoCD.",
          "Việc vá lỗi mã nguồn là công việc của lập trình viên và DevSecOps.",
          "",
          "ArgoCD chỉ đọc (Read-only) từ Git, không tự xóa file."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Self-Healing",
        "referenceSectionId": "self-healing"
      },
      {
        "question": "Prometheus thu thập (scrape) dữ liệu theo mô hình nào?",
        "options": [
          "Push Model",
          "Pull Model",
          "Event-Driven",
          "Streaming"
        ],
        "correct": 1,
        "explanation": "Prometheus chủ động gọi HTTP GET (gọi là scrape) đến các endpoint `/metrics` của ứng dụng để lấy dữ liệu (Pull Model).",
        "wrongExplanations": [
          "Push Model (Agent đẩy dữ liệu lên server) là cách hoạt động của InfluxDB, Datadog.",
          "",
          "Event-Driven là kiến trúc xử lý sự kiện.",
          "Streaming là truyền dữ liệu liên tục."
        ],
        "referenceFile": "11_Prometheus_Grafana.md",
        "referenceSection": "Kiến trúc Prometheus",
        "referenceSectionId": "kiến-trúc-prometheus"
      },
      {
        "question": "Ngôn ngữ truy vấn dữ liệu độc quyền được sử dụng trong Prometheus là gì?",
        "options": [
          "SQL",
          "NoSQL",
          "PromQL",
          "GraphQL"
        ],
        "correct": 2,
        "explanation": "Prometheus Query Language (PromQL) cho phép chọn lọc và tổng hợp dữ liệu chuỗi thời gian (time-series) theo thời gian thực.",
        "wrongExplanations": [
          "SQL dùng cho Database quan hệ (MySQL).",
          "NoSQL là khái niệm chung (MongoDB).",
          "",
          "GraphQL dùng cho API."
        ],
        "referenceFile": "11_Prometheus_Grafana.md",
        "referenceSection": "PromQL",
        "referenceSectionId": "promql"
      },
      {
        "question": "Theo triết lý DevOps (mô hình CAMS), chữ 'A' đại diện cho điều gì?",
        "options": [
          "Automation",
          "Agile",
          "Application",
          "Architecture"
        ],
        "correct": 0,
        "explanation": "CAMS = Culture (Văn hóa), Automation (Tự động hóa), Measurement (Đo lường), Sharing (Chia sẻ).",
        "wrongExplanations": [
          "",
          "Agile là một phương pháp luận phát triển phần mềm có liên quan nhưng không nằm trong chữ A của CAMS.",
          "Application không liên quan.",
          "Architecture không liên quan."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "Nguyên tắc CAMS",
        "referenceSectionId": "nguyên-tắc-cams"
      },
      {
        "question": "Infrastructure as Code (IaC) mang lại lợi ích gì lớn nhất?",
        "options": [
          "Giúp code ứng dụng chạy nhanh hơn",
          "Quản lý vòng đời phần cứng vật lý",
          "Tự động hóa và quản lý hạ tầng nhất quán",
          "Giảm chi phí điện năng"
        ],
        "correct": 2,
        "explanation": "Thay vì click chuột tạo từng máy ảo, IaC dùng code để khai báo hạ tầng. Điều này giúp triển khai cực nhanh, nhất quán và tái sử dụng dễ dàng ở nhiều môi trường.",
        "wrongExplanations": [
          "IaC tối ưu vận hành hạ tầng, không làm thuật toán code chạy nhanh hơn.",
          "Quản lý phần cứng vật lý do Datacenter/Cloud provider lo.",
          "",
          "Giảm chi phí vận hành chứ không trực tiếp giảm điện năng."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "DevOps Practices",
        "referenceSectionId": "devops-practices"
      },
      {
        "question": "Sự khác biệt chính giữa Virtual Machine (VM) và Container là gì?",
        "options": [
          "VM khởi động nhanh hơn Container",
          "Container chứa hệ điều hành riêng, VM thì không",
          "VM ảo hóa phần cứng, Container ảo hóa OS",
          "Container an toàn tuyệt đối 100% so với VM"
        ],
        "correct": 2,
        "explanation": "VM mang theo toàn bộ Guest OS khổng lồ nên nặng và chậm. Container chỉ đóng gói ứng dụng và thư viện, dùng chung lõi (Kernel) của máy Host nên siêu nhẹ và nhanh.",
        "wrongExplanations": [
          "Container khởi động tính bằng giây/mili giây, VM tính bằng phút.",
          "VM mới là thứ chứa Guest OS.",
          "",
          "VM cô lập ở mức phần cứng nên an toàn hơn Container (cô lập ở mức tiến trình)."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "So sánh VM và Container",
        "referenceSectionId": "so-sánh-vm-và-container"
      },
      {
        "question": "Shift-Left trong DevSecOps có ý nghĩa gì?",
        "options": [
          "Đưa kiểm tra bảo mật xuống giai đoạn cuối cùng",
          "Tích hợp kiểm tra bảo mật vào giai đoạn sớm nhất",
          "Chuyển toàn bộ máy chủ sang hệ thống Linux (Căn trái)",
          "Bỏ qua bước Security để ưu tiên tốc độ ra mắt"
        ],
        "correct": 1,
        "explanation": "Chữ Left (Bên trái) ám chỉ sự bắt đầu của vòng đời (Plan -> Code -> Build). Shift-Left nghĩa là kiểm tra bảo mật ngay từ lúc viết code, thay vì đợi đến lúc test.",
        "wrongExplanations": [
          "Đưa xuống cuối cùng gọi là Shift-Right.",
          "",
          "Chuyển máy chủ sang Linux là chuyện đùa vui, không liên quan.",
          "Bỏ qua Security đi ngược lại triết lý DevSecOps."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "DevSecOps",
        "referenceSectionId": "devsecops"
      }
    ]
  },
  "on_tap_7": {
    "title": "Đề Ôn Tập Số 07",
    "description": "35 Câu trắc nghiệm thực chiến đi sâu vào cấu hình và troubleshooting.",
    "questions": [
      {
        "question": "Trong Git, lệnh nào giúp bạn xem lại toàn bộ lịch sử commit, bao gồm cả những commit đã bị xóa hoặc rebase?",
        "options": [
          "git log",
          "git reflog",
          "git history",
          "git status"
        ],
        "correct": 1,
        "explanation": "Lệnh `git reflog` theo dõi mọi thao tác thay đổi con trỏ HEAD, giúp bạn khôi phục lại các commit tưởng chừng như đã mất.",
        "wrongExplanations": [
          "`git log` chỉ hiển thị lịch sử commit trên nhánh hiện tại, không thấy được commit bị ẩn/xóa.",
          "",
          "`git history` không phải là lệnh hợp chuẩn của Git.",
          "`git status` dùng để xem trạng thái của thư mục làm việc, không hiển thị lịch sử commit."
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "Khôi phục dữ liệu",
        "referenceSectionId": "khôi-phục-dữ-liệu"
      },
      {
        "question": "Nếu bạn lỡ commit một file nhạy cảm và muốn gỡ nó ra khỏi commit cuối cùng nhưng KHÔNG làm mất thay đổi trong working directory, bạn dùng lệnh nào?",
        "options": [
          "git reset --hard HEAD~1",
          "git revert HEAD",
          "git rm --cached <file>",
          "git reset --soft HEAD~1"
        ],
        "correct": 3,
        "explanation": "Lệnh `git reset --soft HEAD~1` đưa trạng thái repository lùi lại một commit, nhưng giữ nguyên toàn bộ file đã sửa trong thư mục làm việc để bạn điều chỉnh lại.",
        "wrongExplanations": [
          "`git reset --hard` sẽ xóa sạch hoàn toàn cả commit lẫn mọi thay đổi trong thư mục làm việc.",
          "`git revert` tạo ra một commit mới đảo ngược lại commit cũ, file nhạy cảm vẫn còn trong lịch sử.",
          "`git rm --cached` gỡ file khỏi Staging Area nhưng không lùi commit cuối cùng lại.",
          ""
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "Các lệnh nâng cao",
        "referenceSectionId": "các-lệnh-nâng-cao"
      },
      {
        "question": "Trong Terraform, biến cục bộ (Local Values) được sử dụng để làm gì?",
        "options": [
          "Nhận đầu vào từ người dùng khi chạy lệnh",
          "Gán tên các giá trị cấu hình tĩnh lặp đi lặp lại",
          "Xuất giá trị sau khi tài nguyên được tạo xong",
          "Kết nối với hệ thống quản lý biến của Cloud"
        ],
        "correct": 1,
        "explanation": "Khối `locals` trong Terraform dùng để tính toán hoặc khai báo các giá trị dùng chung nhiều lần trong nội bộ module, giúp code gọn và dễ bảo trì.",
        "wrongExplanations": [
          "Nhận đầu vào là chức năng của `variable` (Input Variables).",
          "",
          "Xuất giá trị là chức năng của `output` (Output Values).",
          "Terraform tự kết nối hệ thống bằng Provider, không qua Local Values."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Variables & Outputs",
        "referenceSectionId": "variables--outputs"
      },
      {
        "question": "Để lưu trữ trạng thái của Terraform (tfstate file) trên một môi trường an toàn dùng chung cho cả team, phương pháp nào là chuẩn nhất?",
        "options": [
          "Lưu file tfstate vào trong kho chứa Git",
          "Sử dụng Remote Backend như Amazon S3",
          "Lưu cục bộ trên máy của trưởng nhóm",
          "Sử dụng Docker Volume để lưu trữ"
        ],
        "correct": 1,
        "explanation": "Remote Backend (như AWS S3 + DynamoDB để lock, hoặc Terraform Cloud) đảm bảo tính nhất quán của trạng thái, tránh xung đột khi nhiều người cùng chạy Terraform.",
        "wrongExplanations": [
          "Lưu `tfstate` vào Git rất rủi ro vì file này có thể chứa thông tin nhạy cảm (như mật khẩu dạng plain text).",
          "",
          "Lưu trên máy trưởng nhóm làm mất tính cộng tác, người khác không thể deploy.",
          "Docker Volume thường dùng cho ứng dụng, không dùng làm nơi lưu Terraform State cho team."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Terraform State",
        "referenceSectionId": "terraform-state"
      },
      {
        "question": "Khối (block) `data` trong Terraform dùng với mục đích gì?",
        "options": [
          "Tạo một tài nguyên mới trên Cloud",
          "Lấy thông tin của tài nguyên đã tồn tại trên Cloud",
          "Khai báo các biến môi trường cho hệ thống",
          "Xóa một tài nguyên cụ thể khỏi trạng thái"
        ],
        "correct": 1,
        "explanation": "Data source (`data`) cho phép Terraform truy vấn (đọc) các thông tin từ hạ tầng đã có sẵn mà không phải do chính Terraform tạo ra (ví dụ: lấy ID của một VPC có sẵn).",
        "wrongExplanations": [
          "Tạo tài nguyên mới sử dụng khối `resource`.",
          "",
          "Khai báo biến sử dụng khối `variable`.",
          "Xóa tài nguyên khỏi state dùng lệnh `terraform state rm`."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Data Sources",
        "referenceSectionId": "data-sources"
      },
      {
        "question": "Lệnh `terraform apply -auto-approve` mang ý nghĩa gì?",
        "options": [
          "Tự động phê duyệt và thực thi thay đổi hạ tầng",
          "Tự động sửa các lỗi cú pháp trong mã nguồn",
          "Tự động tạo kế hoạch thực thi để xem trước",
          "Tự động lưu trạng thái hạ tầng hiện tại"
        ],
        "correct": 0,
        "explanation": "Cờ `-auto-approve` bỏ qua bước xác nhận (prompt hỏi Yes/No), ngay lập tức áp dụng mọi thay đổi vào hạ tầng. Thường được dùng trong các CI/CD Pipelines tự động.",
        "wrongExplanations": [
          "",
          "Tự động sửa lỗi cú pháp dùng lệnh `terraform fmt`.",
          "Tự động tạo kế hoạch xem trước dùng lệnh `terraform plan`.",
          "Trạng thái hạ tầng được tự động lưu sau mỗi lần apply thành công, không dùng cờ này."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Các lệnh cơ bản",
        "referenceSectionId": "các-lệnh-cơ-bản"
      },
      {
        "question": "Trong Jenkins Pipeline, khối `post` dùng để làm gì?",
        "options": [
          "Định nghĩa các biến môi trường toàn cục",
          "Thực thi hành động sau khi các stage kết thúc",
          "Khai báo các công cụ cần cài đặt trước",
          "Gọi webhook từ Git Repository"
        ],
        "correct": 1,
        "explanation": "Khối `post` luôn được chạy ở cuối Pipeline hoặc cuối một Stage, dùng để dọn dẹp hoặc gửi thông báo (email, slack) tùy thuộc vào kết quả (success, failure).",
        "wrongExplanations": [
          "Định nghĩa biến toàn cục dùng khối `environment`.",
          "",
          "Khai báo công cụ dùng khối `tools`.",
          "Gọi webhook là cơ chế trigger bên ngoài, không khai báo trong `post`."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Jenkins Pipeline Cấu trúc",
        "referenceSectionId": "jenkins-pipeline-cấu-trúc"
      },
      {
        "question": "Tại sao nên sử dụng Jenkins Agent (Node) thay vì chạy Job trực tiếp trên Jenkins Controller?",
        "options": [
          "Vì Controller không hỗ trợ chạy Pipeline",
          "Phân tán tải, bảo mật và đa dạng môi trường",
          "Vì Agent lưu trữ dữ liệu build lâu hơn",
          "Tăng tốc độ truy cập giao diện Jenkins"
        ],
        "correct": 1,
        "explanation": "Chạy job trên Agent giúp giảm tải cho Controller, cách ly rủi ro bảo mật và cho phép cài đặt các môi trường khác nhau (Linux, Windows) cho các yêu cầu build khác nhau.",
        "wrongExplanations": [
          "Controller vẫn có thể chạy job nếu được phép (có executor).",
          "",
          "Agent không quyết định thời gian lưu trữ dữ liệu, do Controller quản lý.",
          "Giao diện Jenkins phụ thuộc vào tài nguyên của Controller, không liên quan đến việc chạy job ở đâu."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Kiến trúc Jenkins",
        "referenceSectionId": "kiến-trúc-jenkins"
      },
      {
        "question": "Đâu là một ví dụ đúng về cú pháp Pipeline Khai báo (Declarative Pipeline) trong Jenkins?",
        "options": [
          "node { stage('Build') { sh 'make' } }",
          "pipeline { agent any; stages { stage('Build') { steps { sh 'make' } } } }",
          "def build() { sh 'make' }",
          "task('Build') { execute('make') }"
        ],
        "correct": 1,
        "explanation": "Declarative Pipeline có cấu trúc nghiêm ngặt và bắt buộc bắt đầu bằng khối `pipeline { }`, bên trong có `agent`, `stages`, `stage` và `steps`.",
        "wrongExplanations": [
          "Bắt đầu bằng `node { }` là cú pháp của Scripted Pipeline.",
          "",
          "Đây chỉ là một hàm Groovy thông thường.",
          "Cú pháp này không hợp lệ trong hệ sinh thái Jenkins."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Jenkins Pipeline",
        "referenceSectionId": "jenkins-pipeline"
      },
      {
        "question": "Plugin 'Blue Ocean' của Jenkins mang lại lợi ích gì nổi bật nhất?",
        "options": [
          "Tăng cường khả năng bảo mật cho Jenkins",
          "Hỗ trợ kết nối trực tiếp với Kubernetes",
          "Cung cấp giao diện hiện đại và trực quan hóa Pipeline",
          "Tự động viết code Pipeline thay cho Dev"
        ],
        "correct": 2,
        "explanation": "Blue Ocean là một bộ giao diện (UI) thế hệ mới của Jenkins, giúp việc theo dõi, gỡ lỗi và quản lý Pipeline trở nên trực quan và thân thiện với người dùng hơn.",
        "wrongExplanations": [
          "Blue Ocean không can thiệp sâu vào cấu hình bảo mật cốt lõi.",
          "Kết nối Kubernetes dùng Kubernetes Plugin.",
          "",
          "Blue Ocean có trình tạo Pipeline UI nhưng không tự động viết code từ số không."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Các Plugin quan trọng",
        "referenceSectionId": "các-plugin-quan-trọng"
      },
      {
        "question": "Dịch vụ AWS Identity and Access Management (IAM) dùng để quản lý gì?",
        "options": [
          "Quản lý lưu lượng mạng giữa các dịch vụ",
          "Quản lý mã hóa dữ liệu trên S3",
          "Quản lý định danh và quyền truy cập vào tài nguyên AWS",
          "Quản lý chi phí hàng tháng của tài khoản"
        ],
        "correct": 2,
        "explanation": "IAM cho phép tạo tài khoản (User, Group, Role) và cấp quyền (Policies) chi tiết, xác định ai được phép thực hiện hành động gì trên tài nguyên nào trong AWS.",
        "wrongExplanations": [
          "Quản lý mạng thuộc về VPC và Security Groups.",
          "Mã hóa dữ liệu S3 là tính năng của KMS và S3 Encryption.",
          "",
          "Quản lý chi phí thuộc về AWS Cost Explorer và Billing."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "AWS Security",
        "referenceSectionId": "aws-security"
      },
      {
        "question": "Khái niệm 'Availability Zone' (AZ) trong AWS hoặc Azure dùng để chỉ điều gì?",
        "options": [
          "Trung tâm dữ liệu cách ly vật lý trong cùng một vùng",
          "Toàn bộ tài nguyên Cloud thuộc một quốc gia",
          "Nhóm các mạng nội bộ ảo trong cùng một tài khoản",
          "Một máy chủ vật lý duy nhất trong trung tâm dữ liệu"
        ],
        "correct": 0,
        "explanation": "Mỗi Region (Vùng) bao gồm nhiều AZ. Mỗi AZ là một hoặc nhiều Data Center tách biệt hoàn toàn về điện, mạng và làm mát để tăng khả năng chịu lỗi.",
        "wrongExplanations": [
          "",
          "Toàn bộ tài nguyên một quốc gia/khu vực lớn gọi chung là Region.",
          "Mạng nội bộ ảo là Virtual Private Cloud (VPC).",
          "AZ bao gồm hàng ngàn máy chủ vật lý, không phải một máy duy nhất."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "Hạ tầng toàn cầu",
        "referenceSectionId": "hạ-tầng-toàn-cầu"
      },
      {
        "question": "Để triển khai ứng dụng dạng Web App lên Azure mà không cần bận tâm đến việc quản lý máy ảo (hạ tầng), bạn dùng dịch vụ nào?",
        "options": [
          "Azure Virtual Machines",
          "Azure App Service",
          "Azure Blob Storage",
          "Azure SQL Database"
        ],
        "correct": 1,
        "explanation": "Azure App Service là dịch vụ PaaS (Platform as a Service) cung cấp môi trường hoàn chỉnh để host ứng dụng Web, REST API, giúp Dev tập trung vào code thay vì hạ tầng.",
        "wrongExplanations": [
          "Azure Virtual Machines là dịch vụ IaaS, yêu cầu bạn tự cài đặt OS và ứng dụng web.",
          "",
          "Blob Storage chỉ dùng để lưu trữ file tĩnh (hình ảnh, video).",
          "SQL Database chuyên dùng để lưu trữ dữ liệu có cấu trúc."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "Azure Services",
        "referenceSectionId": "azure-services"
      },
      {
        "question": "Dịch vụ AWS Lambda thuộc mô hình điện toán nào?",
        "options": [
          "Infrastructure as a Service",
          "Platform as a Service",
          "Serverless Computing",
          "Container as a Service"
        ],
        "correct": 2,
        "explanation": "AWS Lambda là kiến trúc Serverless (hoặc FaaS - Function as a Service). Bạn chỉ viết code hàm xử lý, AWS tự động chạy và tính tiền theo từng mili-giây hoạt động.",
        "wrongExplanations": [
          "IaaS cung cấp hạ tầng máy chủ thô (như EC2).",
          "PaaS cung cấp môi trường ứng dụng đầy đủ (như Elastic Beanstalk).",
          "",
          "CaaS cung cấp quản lý container (như ECS, EKS)."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "AWS Serverless",
        "referenceSectionId": "aws-serverless"
      },
      {
        "question": "Lệnh nào được dùng để khởi tạo một cluster Docker Swarm lần đầu tiên?",
        "options": [
          "docker swarm init",
          "docker cluster create",
          "docker init swarm",
          "docker node start"
        ],
        "correct": 0,
        "explanation": "Lệnh `docker swarm init` sẽ biến máy chủ Docker hiện tại thành một Manager Node đầu tiên và khởi tạo mạng overlay nội bộ cho cluster.",
        "wrongExplanations": [
          "",
          "Lệnh `docker cluster create` không tồn tại trong CLI của Docker.",
          "Lệnh `docker init swarm` bị sai cú pháp thứ tự chuẩn.",
          "Lệnh `docker node start` không có chức năng tạo mới cluster."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Khởi tạo Swarm",
        "referenceSectionId": "khởi-tạo-swarm"
      },
      {
        "question": "Trong Docker Swarm, để cập nhật image mới cho một service mà không làm gián đoạn hệ thống (zero downtime), tính năng nào được sử dụng?",
        "options": [
          "Rolling Update",
          "Blue-Green Deployment",
          "Canary Release",
          "Force Restart"
        ],
        "correct": 0,
        "explanation": "Docker Swarm tích hợp sẵn cơ chế Rolling Update, tự động thay thế từng container cũ bằng container mới theo một tỷ lệ nhất định mà không làm sập toàn bộ dịch vụ.",
        "wrongExplanations": [
          "",
          "Blue-Green Deployment là phương pháp tạo mới hoàn toàn môi trường song song, Swarm không làm mặc định.",
          "Canary Release chia phần nhỏ traffic sang bản mới, Swarm không tích hợp sâu chức năng này.",
          "Force Restart sẽ làm khởi động lại toàn bộ, gây gián đoạn hệ thống."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Rolling Updates",
        "referenceSectionId": "rolling-updates"
      },
      {
        "question": "Khái niệm 'Overlay Network' trong Docker Swarm dùng để làm gì?",
        "options": [
          "Kết nối mạng cho các máy ảo nằm trên các Node vật lý khác nhau",
          "Kết nối mạng cho các container nằm trên cùng một Node vật lý",
          "Ngắt kết nối mạng cho các container nằm trên các Node vật lý khác nhau",
          "Kết nối mạng cho các container nằm trên các Node vật lý khác nhau"
        ],
        "correct": 3,
        "explanation": "Mạng Overlay tạo ra một dải mạng ảo (Virtual Network) bắc cầu qua nhiều máy chủ (Node) khác nhau, giúp các container giao tiếp như đang chung mạng nội bộ.",
        "wrongExplanations": [
          "Sai ở `máy ảo`. Swarm kết nối container, không kết nối máy ảo (VM).",
          "Sai ở `cùng một Node`. Overlay Network sinh ra để kết nối container trên các Node KHÁC NHAU.",
          "Sai ở `Ngắt kết nối mạng`. Overlay Network dùng để KẾT NỐI.",
          ""
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Swarm Networks",
        "referenceSectionId": "swarm-networks"
      },
      {
        "question": "Tùy chọn cấu hình `placement constraints` khi tạo Service trong Swarm có ý nghĩa gì?",
        "options": [
          "Chỉ định điều kiện để service luôn chạy trên tất cả các Node",
          "Chỉ định điều kiện để service không chạy trên bất kỳ Node nào",
          "Chỉ định điều kiện để service chỉ chạy trên một số Node cụ thể",
          "Bỏ qua điều kiện để service chạy trên các Node cụ thể"
        ],
        "correct": 2,
        "explanation": "Cấu hình Placement Constraints (như `--constraint node.role==worker`) ép Swarm chỉ được lập lịch chạy container của service này trên các Node thỏa mãn điều kiện.",
        "wrongExplanations": [
          "Sai. Constraint dùng để giới hạn, không phải ép chạy trên TẤT CẢ (đó là mode: global).",
          "Sai. Nếu không chạy trên bất kỳ Node nào thì service vô dụng.",
          "",
          "Sai. Cấu hình này là ĐỂ chỉ định, không phải ĐỂ bỏ qua."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Placement Constraints",
        "referenceSectionId": "placement-constraints"
      },
      {
        "question": "Công cụ dòng lệnh chính dùng để giao tiếp với API Server của Kubernetes là gì?",
        "options": [
          "minikube",
          "kubeadm",
          "kubectl",
          "helm"
        ],
        "correct": 2,
        "explanation": "Lệnh `kubectl` là công cụ chuẩn và phổ biến nhất để tương tác, lấy thông tin và triển khai ứng dụng lên Kubernetes cluster.",
        "wrongExplanations": [
          "`minikube` dùng để cài đặt một cụm K8s nhỏ chạy trên máy local.",
          "`kubeadm` dùng để khởi tạo và quản lý hạ tầng cụm K8s thực tế.",
          "",
          "`helm` là công cụ quản lý package (như apt/yum) cho K8s."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Công cụ Kubectl",
        "referenceSectionId": "công-cụ-kubectl"
      },
      {
        "question": "Để liệt kê chi tiết mọi thông tin (gồm cả Node, Trạng thái, IP) của toàn bộ các Pod trong namespace hiện tại, dùng lệnh gì?",
        "options": [
          "kubectl get pods",
          "kubectl describe pods",
          "kubectl get pods -o wide",
          "kubectl logs pods"
        ],
        "correct": 2,
        "explanation": "Cờ `-o wide` trong lệnh `kubectl get pods` hiển thị thêm các cột chi tiết bổ sung như IP của Pod và tên Node mà Pod đang chạy.",
        "wrongExplanations": [
          "`kubectl get pods` chỉ hiển thị thông tin cơ bản (Tên, Ready, Status, Restarts, Age).",
          "`kubectl describe pods` hiển thị thông tin sự kiện chi tiết của từng Pod dưới dạng văn bản dài, không phải dạng bảng liệt kê.",
          "",
          "`kubectl logs pods` dùng để đọc file log output của ứng dụng bên trong Pod."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Lệnh Kubectl cơ bản",
        "referenceSectionId": "lệnh-kubectl-cơ-bản"
      },
      {
        "question": "StatefulSet thường được sử dụng cho loại ứng dụng nào trong Kubernetes?",
        "options": [
          "Các ứng dụng Database cần định danh cố định và lưu trữ dữ liệu liên tục",
          "Các ứng dụng Database cần định danh ngẫu nhiên và lưu trữ dữ liệu liên tục",
          "Các ứng dụng Web tĩnh cần định danh cố định và lưu trữ dữ liệu liên tục",
          "Các ứng dụng Database cần định danh cố định và xóa dữ liệu liên tục"
        ],
        "correct": 0,
        "explanation": "StatefulSet cung cấp định danh duy nhất (tên hostname cố định) và gắn liền với Persistent Volume bền vững, rất phù hợp cho ứng dụng Database (MySQL, MongoDB).",
        "wrongExplanations": [
          "",
          "Sai ở `định danh ngẫu nhiên`. StatefulSet dùng định danh CỐ ĐỊNH (vd: db-0, db-1).",
          "Sai ở `Web tĩnh`. Web tĩnh là Stateless, thường dùng Deployment.",
          "Sai ở `xóa dữ liệu`. Mục đích là LƯU TRỮ bền vững."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "StatefulSet",
        "referenceSectionId": "statefulset"
      },
      {
        "question": "Lệnh nào sau đây giúp cập nhật nhanh phiên bản (image) mới cho một Deployment tên là 'my-app'?",
        "options": [
          "kubectl update deployment my-app --image=nginx:v2",
          "kubectl set image deployment/my-app my-container=nginx:v2",
          "kubectl upgrade deployment my-app nginx:v2",
          "kubectl change deployment my-app image=nginx:v2"
        ],
        "correct": 1,
        "explanation": "Lệnh `kubectl set image` là cách thao tác nhanh qua CLI để cập nhật bản ghi image cho container, ngay lập tức kích hoạt quá trình Rolling Update.",
        "wrongExplanations": [
          "Lệnh `kubectl update` không hợp lệ cho cấu hình image.",
          "",
          "Lệnh `upgrade` là cú pháp của Helm, không phải của kubectl.",
          "Lệnh `kubectl change` không tồn tại trong CLI Kubernetes."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Cập nhật ứng dụng",
        "referenceSectionId": "cập-nhật-ứng-dụng"
      },
      {
        "question": "Mục đích của việc khai báo Readiness Probe trong cấu hình Pod là gì?",
        "options": [
          "Kiểm tra xem hệ điều hành máy chủ đã khởi động xong và sẵn sàng nhận traffic mạng chưa",
          "Kiểm tra xem mạng vật lý đã khởi động xong và sẵn sàng nhận traffic chưa",
          "Kiểm tra xem ứng dụng trong Container đã khởi động xong và sẵn sàng nhận traffic mạng chưa",
          "Kiểm tra xem ứng dụng trong Container đã bị lỗi treo và sẵn sàng khởi động lại chưa"
        ],
        "correct": 2,
        "explanation": "Readiness Probe dùng để báo cho Service biết Pod đã hoàn toàn sẵn sàng nhận kết nối. Nếu Readiness thất bại, Service sẽ tạm ngừng gửi traffic đến Pod đó.",
        "wrongExplanations": [
          "Sai ở `hệ điều hành máy chủ`. Probe kiểm tra Container, không kiểm tra Node OS.",
          "Sai ở `mạng vật lý`. Probe kiểm tra tầng ứng dụng, không kiểm tra cáp mạng.",
          "",
          "Sai. Kiểm tra lỗi treo để khởi động lại là nhiệm vụ của Liveness Probe."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Health Checks",
        "referenceSectionId": "health-checks"
      },
      {
        "question": "Để gán một ổ cứng vật lý vào một Pod sao cho dữ liệu không bị mất khi Pod khởi động lại, K8s sử dụng cặp đối tượng nào?",
        "options": [
          "ConfigVolume (CV) và ConfigVolumeClaim (CVC)",
          "PersistentVolume (PV) và PersistentVolumeClaim (PVC)",
          "SecretVolume (SV) và SecretVolumeClaim (SVC)",
          "NodeVolume (NV) và NodeVolumeClaim (NVC)"
        ],
        "correct": 1,
        "explanation": "PV biểu diễn ổ cứng vật lý, còn PVC là yêu cầu (khai báo) dung lượng cần dùng từ PV. Pod gắn PVC vào để sử dụng dữ liệu một cách bền vững.",
        "wrongExplanations": [
          "Sai. CV và CVC là khái niệm bịa đặt.",
          "",
          "Sai. SecretVolume chỉ là bịa đặt, Secret có tồn tại nhưng claim thì không.",
          "Sai. NV và NVC là tên tự chế, không có thực trong K8s."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Volumes & Storage",
        "referenceSectionId": "volumes--storage"
      },
      {
        "question": "Khái niệm HPA (Horizontal Pod Autoscaler) trong Kubernetes thực hiện chức năng gì?",
        "options": [
          "Tự động tăng giảm số lượng máy chủ (nodes) dựa trên mức sử dụng CPU/RAM",
          "Tự động tăng giảm dung lượng ổ cứng của Pod dựa trên mức sử dụng CPU/RAM",
          "Tự động tăng giảm số lượng bản sao (replicas) của Pod dựa trên mức sử dụng Disk I/O",
          "Tự động tăng giảm số lượng bản sao (replicas) của Pod dựa trên mức sử dụng CPU/RAM"
        ],
        "correct": 3,
        "explanation": "HPA mở rộng ứng dụng theo chiều ngang (Horizontal) bằng cách tự động tạo thêm Pod mới khi hệ thống quá tải CPU/RAM, và xóa bớt Pod khi hệ thống rảnh rỗi.",
        "wrongExplanations": [
          "Sai ở `máy chủ (nodes)`. Việc tăng giảm Node là nhiệm vụ của Cluster Autoscaler, không phải HPA.",
          "Sai ở `dung lượng ổ cứng`. HPA không can thiệp vào Volume.",
          "Sai ở `Disk I/O`. Mặc định HPA sử dụng CPU/RAM, Disk I/O phải cấu hình custom metrics rất phức tạp.",
          ""
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Autoscaling",
        "referenceSectionId": "autoscaling"
      },
      {
        "question": "Trong quy trình làm việc GitOps, ArgoCD đóng vai trò như một Kubernetes Controller. Nó hoạt động như thế nào?",
        "options": [
          "Đẩy liên tục (Push) cấu hình từ Git và đối chiếu với trạng thái thực tế của Cluster",
          "Kéo liên tục (Pull) cấu hình từ Docker và đối chiếu với trạng thái thực tế của Cluster",
          "Kéo liên tục (Pull) cấu hình từ Git và đối chiếu với trạng thái thực tế của Cluster",
          "Kéo liên tục (Pull) cấu hình từ Git và bỏ qua trạng thái thực tế của Cluster"
        ],
        "correct": 2,
        "explanation": "ArgoCD sử dụng cơ chế Pull: Nó chạy bên trong cụm K8s, liên tục lấy bản sao cấu hình YAML từ Git về và tự động áp dụng để đồng bộ với cụm thực tế.",
        "wrongExplanations": [
          "Sai ở `Push`. ArgoCD là mô hình Pull.",
          "Sai ở `Docker`. Nguồn chân lý (Source of Truth) là Git, không phải Docker.",
          "",
          "Sai ở `bỏ qua`. Nó phải ĐỐI CHIẾU để tự động phục hồi (Self-Heal)."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Cách thức hoạt động",
        "referenceSectionId": "cách-thức-hoạt-động"
      },
      {
        "question": "Khái niệm 'Declarative Infrastructure' (Hạ tầng dạng Khai báo) trong GitOps mang lại lợi ích cơ bản nào?",
        "options": [
          "Mô tả trạng thái ban đầu mong muốn, hệ thống sẽ tự động thực thi các bước để đạt được",
          "Mô tả các bước thủ công cần thiết, hệ thống sẽ tự động thực thi các bước để đạt được",
          "Mô tả trạng thái cuối cùng mong muốn, hệ thống sẽ tự động thực thi các bước để đạt được",
          "Mô tả trạng thái cuối cùng mong muốn, hệ thống sẽ yêu cầu người dùng thực thi"
        ],
        "correct": 2,
        "explanation": "Khác với 'Scripted' (chỉ định từng bước tạo, sửa, xóa), 'Declarative' chỉ cần khai báo kết quả cuối cùng (VD: Tôi cần 3 Pod). ArgoCD/K8s tự lo phần còn lại.",
        "wrongExplanations": [
          "Sai ở `trạng thái ban đầu`. Declarative tập trung vào KẾT QUẢ CUỐI CÙNG (Desired State).",
          "Sai ở `các bước thủ công`. Đây là định nghĩa của mô hình Imperative (Mệnh lệnh), không phải Declarative.",
          "",
          "Sai ở `yêu cầu người dùng`. Hệ thống TỰ ĐỘNG thực thi."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Lợi ích của GitOps",
        "referenceSectionId": "lợi-ích-của-gitops"
      },
      {
        "question": "Nếu một lập trình viên cố tình dùng lệnh `kubectl edit deployment` để thay đổi bản sao ứng dụng từ 2 thành 5, ArgoCD sẽ xử lý thế nào (giả sử Self-Heal được bật)?",
        "options": [
          "ArgoCD phát hiện sự khác biệt và lập tức tăng số bản sao lên 5 đúng như K8s",
          "ArgoCD phát hiện sự khác biệt và lập tức xóa ứng dụng đúng như Git",
          "ArgoCD bỏ qua sự khác biệt và duy trì số bản sao là 5 đúng như K8s",
          "ArgoCD phát hiện sự khác biệt và lập tức giảm số bản sao về 2 đúng như Git"
        ],
        "correct": 3,
        "explanation": "Chức năng Self-Heal (tự phục hồi) đảm bảo Git là chân lý tuyệt đối (Single Source of Truth). Mọi thay đổi thao tác tay trên K8s đều bị ArgoCD ghi đè lại lập tức.",
        "wrongExplanations": [
          "Sai. Nguồn chân lý là Git (số 2), ArgoCD không ưu tiên K8s.",
          "Sai. Trong Git vẫn khai báo ứng dụng tồn tại, nên ArgoCD không xóa.",
          "Sai. ArgoCD có Self-Heal sẽ tự động ghi đè, không bỏ qua.",
          ""
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Self-Healing",
        "referenceSectionId": "self-healing"
      },
      {
        "question": "Để ArgoCD có thể truy cập đọc cấu hình từ Private Git Repository, bạn cần cung cấp gì cho nó?",
        "options": [
          "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Kubernetes",
          "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Jenkins",
          "Khóa SSL riêng tư (Private SSL Key) hoặc Personal Access Token (PAT) của Git",
          "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Git"
        ],
        "correct": 3,
        "explanation": "Private repo yêu cầu xác thực. ArgoCD cung cấp tính năng quản lý Repository Credentials qua SSH keys hoặc HTTPS tokens để cấp quyền cho nó kéo cấu hình về.",
        "wrongExplanations": [
          "Sai ở `Kubernetes`. Kubernetes không quản lý mã nguồn.",
          "Sai ở `Jenkins`. Jenkins là CI server, không phải nơi lưu code.",
          "Sai ở `Khóa SSL`. Xác thực với Git dùng SSH Key, không dùng SSL Key của web.",
          ""
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Cấu hình Repository",
        "referenceSectionId": "cấu-hình-repository"
      },
      {
        "question": "Thành phần cốt lõi (Core) của Prometheus lưu trữ dữ liệu dưới dạng nào?",
        "options": [
          "Cơ sở dữ liệu quan hệ chứa các bảng (SQL)",
          "Tập tin văn bản dạng logs thô chưa xử lý",
          "Cơ sở dữ liệu chuỗi thời gian (Time-Series Database)",
          "Kho dữ liệu nhị phân hình ảnh (Blob Store)"
        ],
        "correct": 2,
        "explanation": "Prometheus được thiết kế chuyên dụng làm Time-Series Database (TSDB), tối ưu cực tốt cho việc lưu trữ hàng triệu điểm dữ liệu số liệu (Metrics) đo đạc theo thời gian.",
        "wrongExplanations": [
          "Cơ sở dữ liệu quan hệ như MySQL không tối ưu cho Metrics Monitoring tần suất cao.",
          "Lưu trữ Logs (Văn bản) là nhiệm vụ của hệ thống Loki hoặc ELK.",
          "",
          "Blob Store (như S3) dùng lưu file lớn, không phù hợp để truy vấn nhanh số liệu."
        ],
        "referenceFile": "11_Prometheus_Grafana.md",
        "referenceSection": "Kiến trúc Prometheus",
        "referenceSectionId": "kiến-trúc-prometheus"
      },
      {
        "question": "Cú pháp PromQL nào sau đây dùng để tính toán tốc độ trung bình mỗi giây (per-second rate) của một truy vấn tăng dần (counter) trong khoảng thời gian 5 phút?",
        "options": [
          "sum(http_requests_total)[5m]",
          "rate(http_requests_total[5m])",
          "avg(http_requests_total, 5m)",
          "count(http_requests_total) over 5m"
        ],
        "correct": 1,
        "explanation": "Hàm `rate()` kết hợp với bộ chia khoảng thời gian `[5m]` là cú pháp PromQL chuẩn để tính tốc độ thay đổi (ví dụ: request/giây) của một metric dạng biến đếm (Counter).",
        "wrongExplanations": [
          "Hàm `sum()` không kèm được ngoặc vuông thời gian như vậy, chỉ tính tổng tĩnh.",
          "",
          "Hàm `avg()` không hỗ trợ tham số thời gian kiểu này trong PromQL.",
          "Cú pháp `over 5m` thuộc về SQL Window functions, không phải PromQL."
        ],
        "referenceFile": "11_Prometheus_Grafana.md",
        "referenceSection": "PromQL Cơ bản",
        "referenceSectionId": "promql-cơ-bản"
      },
      {
        "question": "Mô hình DevOps hướng tới việc phá bỏ bức tường ngăn cách giữa hai đội nhóm nào?",
        "options": [
          "Phát triển (Dev) và Quản trị Kinh doanh (Biz)",
          "Lập trình viên (Dev) và Kiểm thử viên (QA)",
          "Phát triển (Dev) và Vận hành (Ops)",
          "Bảo mật (Sec) và Khách hàng (Client)"
        ],
        "correct": 2,
        "explanation": "DevOps sinh ra để giải quyết mâu thuẫn giữa đội Dev (ưu tiên thay đổi nhanh chóng) và đội Ops (ưu tiên sự ổn định), giúp họ làm việc chung vì một mục tiêu.",
        "wrongExplanations": [
          "Mô hình giữa Dev và Biz thường gọi là BizDevOps.",
          "Dù QA có trong quy trình, nhưng chữ 'Ops' đại diện chính thống cho đội Vận hành.",
          "",
          "Sự kết hợp với Bảo mật là DevSecOps, không phải đích ngắm đầu tiên của DevOps."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "Khái niệm DevOps",
        "referenceSectionId": "khái-niệm-devops"
      },
      {
        "question": "Thuật ngữ 'Microservices' trong thiết kế hệ thống DevOps có nghĩa là gì?",
        "options": [
          "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, giao tiếp với nhau qua API",
          "Gộp chung ứng dụng thành một khối duy nhất, giao tiếp với nhau qua API",
          "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, giao tiếp với nhau qua ổ cứng chung",
          "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, hoàn toàn không giao tiếp với nhau"
        ],
        "correct": 0,
        "explanation": "Microservices phân tách hệ thống lớn thành nhiều chức năng nhỏ. Mỗi dịch vụ tự quản lý DB, tự scale và dễ dàng bảo trì, phù hợp để áp dụng CI/CD độc lập.",
        "wrongExplanations": [
          "",
          "Sai ở `Gộp chung`. Đó là kiến trúc Monolithic.",
          "Sai ở `ổ cứng chung`. Microservices giao tiếp qua mạng (API/Message Queue), không qua ổ cứng vật lý.",
          "Sai ở `không giao tiếp`. Nếu không giao tiếp thì không thể tạo thành 1 ứng dụng hoàn chỉnh."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "Microservices",
        "referenceSectionId": "microservices"
      },
      {
        "question": "Nguyên tắc 'Shift-Left' trong quy trình DevSecOps yêu cầu điều gì?",
        "options": [
          "Tách rời công cụ kiểm tra bảo mật tự động ngay từ bước viết code và commit",
          "Kết hợp công cụ kiểm tra bảo mật thủ công ngay từ bước viết code và commit",
          "Kết hợp công cụ kiểm tra hiệu năng tự động ngay từ bước viết code và commit",
          "Kết hợp công cụ kiểm tra bảo mật tự động ngay từ bước viết code và commit"
        ],
        "correct": 3,
        "explanation": "Shift-Left (dịch chuyển sang trái vòng đời) mang ý nghĩa phát hiện lỗi bảo mật và vá ngay từ khâu viết code của lập trình viên, thay vì đợi đến cuối dự án mới test.",
        "wrongExplanations": [
          "Sai ở `Tách rời`. DevSecOps đòi hỏi sự KẾT HỢP chặt chẽ.",
          "Sai ở `thủ công`. Tự động hóa là linh hồn của DevOps.",
          "Sai ở `kiểm tra hiệu năng`. Shift-Left trong DevSecOps nói về BẢO MẬT (Security).",
          ""
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "DevSecOps",
        "referenceSectionId": "devsecops"
      },
      {
        "question": "Khái niệm 'Zero Downtime Deployment' mang lại lợi ích thực tế nào?",
        "options": [
          "Lập trình viên không hề nhận ra sự gián đoạn hay mất kết nối khi ứng dụng cập nhật phiên bản mới",
          "Người dùng cuối sẽ nhận ra sự gián đoạn và mất kết nối khi ứng dụng cập nhật phiên bản mới",
          "Người dùng cuối không hề nhận ra sự gián đoạn hay mất kết nối khi máy chủ sập nguồn",
          "Người dùng cuối không hề nhận ra sự gián đoạn hay mất kết nối khi ứng dụng cập nhật phiên bản mới"
        ],
        "correct": 3,
        "explanation": "Triển khai không gián đoạn (điển hình như Rolling Update) giúp hệ thống tự thay thế phiên bản cũ bằng bản mới mà dịch vụ vẫn liên tục phục vụ người dùng trơn tru.",
        "wrongExplanations": [
          "Sai ở `Lập trình viên`. Lập trình viên chính là người thực hiện, họ biết rõ nhất. Zero Downtime hướng tới trải nghiệm NGƯỜI DÙNG CUỐI.",
          "Sai ở `sẽ nhận ra`. Ý nghĩa của Zero Downtime là KHÔNG hề gián đoạn.",
          "Sai ở `máy chủ sập nguồn`. Máy chủ sập nguồn là sự cố (disaster), không phải cập nhật phiên bản (deployment).",
          ""
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "CI/CD Pipeline",
        "referenceSectionId": "cicd-pipeline"
      }
    ]
  },
  "on_tap_8": {
    "title": "Đề Ôn Tập Số 08",
    "description": "35 Câu trắc nghiệm cực khó với các đáp án nhiễu (sai 1 từ khóa).",
    "questions": [
      {
        "question": "Để tải toàn bộ lịch sử commit và các thay đổi từ repository từ xa (remote) về máy tính cục bộ nhưng KHÔNG tự động gộp (merge) vào nhánh hiện tại, bạn dùng lệnh nào?",
        "options": [
          "git fetch origin",
          "git pull origin",
          "git clone origin",
          "git rebase origin"
        ],
        "correct": 0,
        "explanation": "Lệnh `git fetch` chỉ tải dữ liệu (commits, refs) mới từ remote về lưu tạm ở nhánh tracking cục bộ, không làm thay đổi working directory hiện tại.",
        "wrongExplanations": [
          "",
          "Sai ở lệnh `pull`. `git pull` = `git fetch` + `git merge`, nó sẽ TỰ ĐỘNG gộp code.",
          "Sai ở lệnh `clone`. Lệnh này dùng để tải mới toàn bộ repo từ số 0, không dùng để cập nhật.",
          "Sai ở lệnh `rebase`. Lệnh này dùng để sắp xếp lại lịch sử commit."
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "Branching và Merging",
        "referenceSectionId": "branching-và-merging"
      },
      {
        "question": "Nếu bạn muốn gộp nhánh 'feature' vào nhánh 'main' nhưng muốn gộp TẤT CẢ các commit của 'feature' thành MỘT commit duy nhất trên 'main', bạn dùng cờ (flag) nào?",
        "options": [
          "git merge --squash feature",
          "git merge --rebase feature",
          "git merge --no-ff feature",
          "git merge --abort feature"
        ],
        "correct": 0,
        "explanation": "Cờ `--squash` sẽ lấy toàn bộ các thay đổi từ nhánh feature, gộp chúng lại thành 1 trạng thái duy nhất rồi đưa vào Staging Area của nhánh hiện tại để bạn tự tạo 1 commit mới.",
        "wrongExplanations": [
          "",
          "Sai ở cờ `--rebase`. Không có cờ này cho lệnh merge. Chức năng rebase là riêng biệt.",
          "Sai ở cờ `--no-ff`. Cờ này ép buộc tạo ra 1 merge commit ngay cả khi có thể fast-forward, nhưng vẫn giữ nguyên tất cả các commit cũ của nhánh feature.",
          "Sai ở cờ `--abort`. Cờ này dùng để hủy quá trình merge đang bị lỗi xung đột (conflict)."
        ],
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "Branching và Merging",
        "referenceSectionId": "branching-và-merging"
      },
      {
        "question": "Trong tệp cấu hình Terraform, cú pháp khai báo để tạo một máy chủ ảo AWS EC2 mới (aws_instance) có tên tham chiếu là 'web' là gì?",
        "options": [
          "resource \"aws_instance\" \"web\" { ... }",
          "provider \"aws_instance\" \"web\" { ... }",
          "module \"aws_instance\" \"web\" { ... }",
          "data \"aws_instance\" \"web\" { ... }"
        ],
        "correct": 0,
        "explanation": "Khối `resource` dùng để định nghĩa một tài nguyên ĐƯỢC TẠO MỚI. Cú pháp chuẩn là `resource \"<Loại_Tài_Nguyên>\" \"<Tên_Đại_Diện_Local>\"`.",
        "wrongExplanations": [
          "",
          "Sai ở từ khóa `provider`. Khối này dùng để khai báo kết nối đến đám mây (vd: provider \"aws\").",
          "Sai ở từ khóa `module`. Khối này dùng để gọi một module code có sẵn.",
          "Sai ở từ khóa `data`. Khối này dùng để ĐỌC thông tin một tài nguyên ĐÃ CÓ SẴN, không tạo mới."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Resources",
        "referenceSectionId": "resources"
      },
      {
        "question": "Trong quá trình chạy `terraform apply`, Terraform tạo ra một file state. Tên mặc định chuẩn của file này là gì?",
        "options": [
          "terraform.tfstate",
          "terraform.state",
          "terraform.tfstate.backup",
          "terraform.tfvars"
        ],
        "correct": 0,
        "explanation": "File trạng thái mặc định mà Terraform sinh ra luôn có tên chính xác là `terraform.tfstate` nằm ở thư mục root.",
        "wrongExplanations": [
          "",
          "Sai đuôi mở rộng. Terraform không dùng đuôi `.state`.",
          "Sai ở đuôi `.backup`. Đây là file sao lưu của trạng thái TRƯỚC ĐÓ, không phải file state hiện hành.",
          "Sai ở đuôi `.tfvars`. Đây là file chứa giá trị cấu hình cho các biến, không chứa trạng thái hạ tầng."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Terraform State",
        "referenceSectionId": "terraform-state"
      },
      {
        "question": "Để định dạng (format) lại tất cả các tệp `.tf` trong thư mục hiện tại theo đúng chuẩn thụt lề của Terraform, bạn dùng lệnh gì?",
        "options": [
          "terraform fmt",
          "terraform format",
          "terraform lint",
          "terraform validate"
        ],
        "correct": 0,
        "explanation": "Lệnh `terraform fmt` quét thư mục hiện hành và định dạng lại nội dung các tệp tin cấu hình HCL để chúng có sự nhất quán về khoảng trắng và căn lề.",
        "wrongExplanations": [
          "",
          "Sai ở chữ `format`. Terraform viết tắt lệnh này là `fmt`.",
          "Sai ở chữ `lint`. Terraform không có lệnh build-in tên là lint.",
          "Sai ở chữ `validate`. Lệnh này dùng kiểm tra đúng sai cú pháp (semantics), không làm chức năng thụt lề format."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Các lệnh cơ bản",
        "referenceSectionId": "các-lệnh-cơ-bản"
      },
      {
        "question": "Khái niệm `Provisioner` trong Terraform dùng để làm gì?",
        "options": [
          "Chạy script trên máy ảo cục bộ hoặc từ xa SAU KHI tài nguyên vừa được tạo",
          "Quản lý vòng đời lưu trữ file trạng thái (State) trên đám mây",
          "Tính toán số lượng tài nguyên cần tạo thông qua tham số count",
          "Tải về các plugin kết nối API cần thiết cho nền tảng đám mây"
        ],
        "correct": 0,
        "explanation": "Provisioner (vd: `local-exec`, `remote-exec`) giúp thực thi các lệnh bash/powershell ngay sau khi Terraform tạo xong server (vd: cài apache, copy file). Tuy nhiên, Terraform khuyên nên hạn chế dùng và thay bằng Ansible hoặc cloud-init.",
        "wrongExplanations": [
          "",
          "Sai vì việc quản lý State là chức năng của `Backend`.",
          "Sai vì `count` hoặc `for_each` là Meta-arguments để vòng lặp, không phải Provisioner.",
          "Sai vì việc tải plugin là chức năng của khối `provider` và lệnh `terraform init`."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "Provisioners",
        "referenceSectionId": "provisioners"
      },
      {
        "question": "Trong Jenkins, chức năng 'Poll SCM' khác với 'Webhook' ở điểm cốt lõi nào?",
        "options": [
          "Jenkins chủ động kiểm tra Git định kỳ thay vì chờ Git gửi thông báo đến",
          "Jenkins gửi thông báo đến Git định kỳ thay vì chờ Git kiểm tra",
          "Jenkins chủ động chạy build định kỳ bất chấp có code mới hay không",
          "Jenkins tự động bỏ qua kiểm tra lỗi thay vì đợi người dùng xác nhận"
        ],
        "correct": 0,
        "explanation": "Poll SCM là cơ chế 'Pull' (Jenkins tự lên lịch cứ mỗi x phút đi hỏi Git: 'Có code mới không?'). Webhook là cơ chế 'Push' (Git chủ động gõ cửa Jenkins: 'Tôi có code mới này!'). Webhook nhanh và tốn ít tài nguyên hơn Poll SCM.",
        "wrongExplanations": [
          "",
          "Sai logic. Jenkins lấy code từ Git chứ không gửi thông báo code cho Git.",
          "Sai. Chạy định kỳ bất chấp có code hay không là tính năng `Build periodically` (cron job), không phải `Poll SCM`.",
          "Hoàn toàn sai khái niệm. SCM là Source Control Management."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Triggering Pipeline",
        "referenceSectionId": "triggering-pipeline"
      },
      {
        "question": "Cú pháp đúng để khai báo môi trường chạy Docker trong Jenkins Declarative Pipeline là gì?",
        "options": [
          "agent { docker { image 'node:14' } }",
          "agent { container { image 'node:14' } }",
          "node { docker { image 'node:14' } }",
          "pipeline { docker { image 'node:14' } }"
        ],
        "correct": 0,
        "explanation": "Trong Declarative Pipeline, nếu muốn chạy pipeline bên trong một container, ta khai báo trong khối `agent` sử dụng directive `docker` và truyền tên `image`.",
        "wrongExplanations": [
          "",
          "Sai ở từ khóa `container`. Phải dùng `docker`.",
          "Sai ở từ khóa `node`. `node` dùng trong Scripted Pipeline, nhưng cú pháp chuẩn bên trong cũng không như vậy.",
          "Sai vì khối `pipeline` là khối ngoài cùng, `docker` phải nằm trong `agent`."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Docker in Pipeline",
        "referenceSectionId": "docker-in-pipeline"
      },
      {
        "question": "Thành phần 'Jenkinsfile' theo best practice nên được lưu trữ ở đâu?",
        "options": [
          "Bên trong thư mục gốc (Root) của mã nguồn ứng dụng trên Git",
          "Nằm cục bộ trong thư mục cài đặt của Jenkins Controller",
          "Lưu trữ trong dịch vụ Amazon S3 hoặc Azure Blob",
          "Lưu trong thư mục Workspace của Jenkins Agent"
        ],
        "correct": 0,
        "explanation": "Jenkinsfile đại diện cho 'Pipeline as Code', nên nó cần được lưu cùng với source code (ở Root directory) để đảm bảo mọi sự thay đổi code đều đi kèm định nghĩa pipeline tương ứng.",
        "wrongExplanations": [
          "",
          "Sai. Nếu lưu cục bộ trên Controller, nó mất đi tính năng quản lý phiên bản (Version Control) và dễ mất dữ liệu.",
          "Sai. S3 để lưu file lớn, không phải nơi quản lý luồng CI/CD cho source code.",
          "Sai. Workspace liên tục bị xóa và tạo mới mỗi lần build."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Jenkinsfile",
        "referenceSectionId": "jenkinsfile"
      },
      {
        "question": "Để tái sử dụng một thông tin nhạy cảm (như mật khẩu) trong Jenkins Pipeline một cách an toàn mà không bị in ra log, ta dùng tính năng nào?",
        "options": [
          "Credentials Binding (withCredentials)",
          "Environment Variables (env.PASSWORD)",
          "Global Variables (global.PASSWORD)",
          "Parameters (params.PASSWORD)"
        ],
        "correct": 0,
        "explanation": "Hàm `withCredentials` của plugin Credentials Binding giúp đưa mật khẩu vào pipeline an toàn và tự động che giấu (mask) bằng ký tự `****` nếu vô tình bị in ra console log.",
        "wrongExplanations": [
          "",
          "Sai. Nếu gán Environment Variables thuần túy, lệnh `echo` sẽ in toàn bộ mật khẩu ra log rõ ràng.",
          "Sai. Global Variables không hỗ trợ cơ chế che giấu mật khẩu (masking).",
          "Sai. Parameter có dạng Password Parameter nhưng `withCredentials` là công cụ chuẩn và an toàn nhất để gọi các secret đã lưu sẵn trong Jenkins."
        ],
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Quản lý Secret",
        "referenceSectionId": "quản-lý-secret"
      },
      {
        "question": "Dịch vụ mạng cốt lõi của AWS cho phép bạn cô lập tài nguyên đám mây trong một mạng nội bộ riêng tư ảo là gì?",
        "options": [
          "Amazon VPC",
          "Amazon Route 53",
          "Amazon CloudFront",
          "Amazon API Gateway"
        ],
        "correct": 0,
        "explanation": "Amazon VPC (Virtual Private Cloud) cho phép bạn khởi tạo tài nguyên AWS vào một mạng ảo do bạn định nghĩa, có khả năng cô lập bảo mật cao.",
        "wrongExplanations": [
          "",
          "Sai. Route 53 là dịch vụ quản lý phân giải tên miền (DNS).",
          "Sai. CloudFront là mạng phân phối nội dung (CDN) để tăng tốc độ tải web.",
          "Sai. API Gateway dùng để định tuyến và quản lý API."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "AWS Network",
        "referenceSectionId": "aws-network"
      },
      {
        "question": "Dịch vụ Elastic Kubernetes Service (EKS) trên AWS có tính chất nào sau đây?",
        "options": [
          "AWS quản lý hoàn toàn Control Plane, người dùng chỉ cần quản lý Worker Nodes",
          "Người dùng phải tự cài đặt toàn bộ Control Plane và Worker Nodes",
          "AWS quản lý hoàn toàn Worker Nodes, người dùng tự cài Control Plane",
          "AWS chỉ cung cấp image Kubernetes, người dùng phải thuê máy ảo EC2 để tự chạy"
        ],
        "correct": 0,
        "explanation": "EKS là dịch vụ Managed Kubernetes. AWS chịu trách nhiệm đảm bảo tính khả dụng cao của bộ não (Control Plane gồm API Server, etcd...), bạn chỉ cần cung cấp máy tính (Node) để chạy ứng dụng.",
        "wrongExplanations": [
          "",
          "Sai. Nếu tự cài đặt toàn bộ thì đó là tự triển khai K8s trên EC2 (Kops/Kubeadm), không phải dùng dịch vụ EKS.",
          "Sai logic. Quản lý Control Plane khó hơn nhiều nên các Cloud Provider thường nhận làm phần này.",
          "Sai. AWS quản lý cả cụm Control Plane chứ không chỉ cung cấp image."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "Managed Services",
        "referenceSectionId": "managed-services"
      },
      {
        "question": "Dịch vụ thư mục chủ chốt trên Azure để quản lý danh tính (Identity), xác thực người dùng và phân quyền là gì?",
        "options": [
          "Azure Active Directory (Azure AD / Entra ID)",
          "Azure Key Vault",
          "Azure Policy",
          "Azure Role-Based Access Control (RBAC)"
        ],
        "correct": 0,
        "explanation": "Azure Active Directory (nay đổi tên thành Microsoft Entra ID) là dịch vụ cốt lõi quản lý thông tin đăng nhập, bảo mật danh tính cho toàn bộ hệ sinh thái Microsoft Cloud.",
        "wrongExplanations": [
          "",
          "Sai. Key Vault dùng để quản lý mã hóa, lưu trữ mật khẩu và SSL Certificates, không phải danh sách User.",
          "Sai. Azure Policy dùng để ép buộc các quy tắc cấu hình hạ tầng (VD: Không cho phép tạo máy ảo ở châu Á).",
          "Sai. RBAC là hệ thống phân quyền của Azure, nhưng nó cần Azure AD chứa thông tin người dùng để gán quyền."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "Azure Security",
        "referenceSectionId": "azure-security"
      },
      {
        "question": "So với máy ảo truyền thống (VM), Container sử dụng công nghệ ảo hóa ở tầng nào?",
        "options": [
          "Ảo hóa ở tầng Hệ điều hành (OS-Level Virtualization)",
          "Ảo hóa ở tầng Phần cứng (Hardware-Level Virtualization)",
          "Ảo hóa ở tầng Mạng (Network-Level Virtualization)",
          "Ảo hóa ở tầng Ứng dụng (Application-Level Virtualization)"
        ],
        "correct": 0,
        "explanation": "Container dùng chung nhân Kernel của máy Host (Ảo hóa hệ điều hành), nhờ đó nó không cần Guest OS nặng nề như VM (Ảo hóa phần cứng).",
        "wrongExplanations": [
          "",
          "Sai. Ảo hóa tầng phần cứng là công nghệ của Virtual Machine (Sử dụng Hypervisor).",
          "Sai. Ảo hóa tầng mạng là khái niệm của SDN (Software Defined Networking) hoặc VPC.",
          "Sai. Không có khái niệm ảo hóa tầng ứng dụng trong bối cảnh so sánh Container và VM."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "So sánh VM và Container",
        "referenceSectionId": "so-sánh-vm-và-container"
      },
      {
        "question": "Trong Docker Swarm, để xuất port của Service ra ngoài cho người dùng có thể truy cập, bạn sử dụng cờ nào trong lệnh `docker service create`?",
        "options": [
          "-p hoặc --publish",
          "-e hoặc --expose",
          "-n hoặc --network",
          "-l hoặc --label"
        ],
        "correct": 0,
        "explanation": "Cờ `-p` (publish) dùng để gắn (map) một port của máy chủ Host với port của Container bên trong, cho phép luồng truy cập đi từ ngoài Internet vào Service thông qua Routing Mesh.",
        "wrongExplanations": [
          "",
          "Sai. Cờ `--expose` chỉ mở port nội bộ cho các container khác CÙNG MẠNG nhìn thấy, không mở ra ngoài Host.",
          "Sai. Cờ `--network` dùng để đưa Service vào một mạng overlay cụ thể.",
          "Sai. Cờ `--label` dùng để dán nhãn metadata phân loại cho service."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Publish Port",
        "referenceSectionId": "publish-port"
      },
      {
        "question": "Tính năng 'Ingress Routing Mesh' của Docker Swarm hoạt động dựa trên cơ chế nào dưới đây?",
        "options": [
          "Mọi Node trong cụm đều lắng nghe trên Port được publish và chuyển tiếp yêu cầu (forward) đến Node thực sự chứa container",
          "Chỉ duy nhất Node Manager mới có thể nhận truy cập mạng và chuyển cho các Node Worker",
          "Một Load Balancer vật lý bên ngoài phân chia đều truy cập vào các container",
          "Mỗi container tự động xin một IP Public độc lập trên Internet"
        ],
        "correct": 0,
        "explanation": "Khi xuất port 8080. Cả 10 Node trong cụm đều sẽ mở port 8080. Dù bạn gọi vào IP của Node không có container nào chạy, Routing Mesh vẫn sẽ tự động forward traffic đó tới đúng Node có container thực thi.",
        "wrongExplanations": [
          "",
          "Sai. Swarm thiết kế phi tập trung, bất kỳ Worker Node nào cũng có thể nhận traffic đầu vào.",
          "Sai. Định tuyến này là Load Balancer nội bộ (L4) của Docker thực hiện (IPVS), không phải phần cứng ngoài.",
          "Sai. Container thường nhận IP ảo nội bộ, không tốn IP Public."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Routing Mesh",
        "referenceSectionId": "routing-mesh"
      },
      {
        "question": "Để kiểm tra trạng thái các bản sao (task/container) của một Service có tên là `web` đang chạy trên các Node nào trong Docker Swarm, bạn dùng lệnh gì?",
        "options": [
          "docker service ps web",
          "docker service ls web",
          "docker service inspect web",
          "docker service logs web"
        ],
        "correct": 0,
        "explanation": "Lệnh `docker service ps <tên_service>` liệt kê danh sách các task (container) con thuộc về Service đó, hiển thị trạng thái và Node hiện đang chạy nó.",
        "wrongExplanations": [
          "",
          "Sai. Lệnh `docker service ls` liệt kê TẤT CẢ các service trong cụm, không đi sâu vào task của 1 service.",
          "Sai. Lệnh `inspect` trả về cấu hình JSON chi tiết của Service, khó nhìn bằng mắt thường.",
          "Sai. Lệnh `logs` dùng để in ra console output của các container."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Quản lý Service",
        "referenceSectionId": "quản-lý-service"
      },
      {
        "question": "Nếu một Manager Node trong Docker Swarm bị hỏng, thuật toán Raft yêu cầu điều kiện gì để cụm vẫn tiếp tục hoạt động và duy trì Quorum (Đồng thuận)?",
        "options": [
          "Số lượng Manager còn sống phải lớn hơn một nửa tổng số Manager ban đầu (N/2 + 1)",
          "Chỉ cần còn sống ít nhất 1 Manager Node duy nhất",
          "Phải có ít nhất 2 Worker Node thăng cấp lên thay thế",
          "Tất cả các Node còn lại phải khởi động lại mạng Overlay"
        ],
        "correct": 0,
        "explanation": "Theo nguyên lý Quorum của thuật toán Raft, cụm chỉ duy trì được trạng thái khi có đa số Manager hoạt động `(N/2)+1`. Ví dụ: Cụm 3 Manager chịu được lỗi 1 node. Cụm 5 chịu lỗi 2. Nếu mất Quorum, cụm không thể thêm mới/cập nhật service.",
        "wrongExplanations": [
          "",
          "Sai. Nếu cụm có 5 Manager mà chết 3 (còn 2), dù vẫn còn Manager nhưng đã mất Quorum -> Cụm treo chức năng quản lý.",
          "Sai. Worker không tự động thăng cấp thành Manager, phải thao tác tay lệnh `docker node promote`.",
          "Sai. Các ứng dụng hiện tại trên Worker vẫn chạy bình thường, mạng Overlay không bị sập."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Thuật toán Raft",
        "referenceSectionId": "thuật-toán-raft"
      },
      {
        "question": "Thành phần nào của Kubernetes Control Plane chịu trách nhiệm theo dõi tài nguyên của các Node (CPU, RAM) và quyết định sẽ đặt một Pod mới lên Node nào?",
        "options": [
          "kube-scheduler",
          "kube-apiserver",
          "kube-controller-manager",
          "etcd"
        ],
        "correct": 0,
        "explanation": "Scheduler có nhiệm vụ tìm kiếm các Pod chưa được gán Node, lọc và đánh giá các Node xem Node nào thỏa mãn điều kiện (tài nguyên, ràng buộc nodeSelector) rồi đưa ra quyết định lập lịch.",
        "wrongExplanations": [
          "",
          "Sai. `kube-apiserver` là cổng giao tiếp duy nhất (API), nó không tự suy luận tìm Node.",
          "Sai. `kube-controller-manager` duy trì trạng thái hệ thống (tạo ra số bản sao Pod), nhưng không xếp chỗ cho Pod.",
          "Sai. `etcd` chỉ là kho dữ liệu dạng Key-Value để lưu trữ cấu hình."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Kiến trúc Kubernetes",
        "referenceSectionId": "kiến-trúc-kubernetes"
      },
      {
        "question": "Trong Kubernetes, một 'DaemonSet' có đặc tính gì nổi bật nhất so với Deployment?",
        "options": [
          "Đảm bảo có chính xác một bản sao Pod chạy trên MỖI Node trong cụm",
          "Đảm bảo có tổng cộng một số lượng bản sao Pod cụ thể phân tán ngẫu nhiên trên cụm",
          "Đảm bảo mỗi Pod được gắn một ổ cứng lưu trữ cố định không đổi",
          "Đảm bảo các Pod sẽ chạy xong tác vụ rồi tự động ngừng (Terminated)"
        ],
        "correct": 0,
        "explanation": "DaemonSet tự động sinh ra Pod trên tất cả các Node (hoặc Node thỏa mãn điều kiện). Khi có một Node mới được thêm vào cụm, DaemonSet tự động đặt 1 Pod lên đó. Rất lý tưởng để chạy phần mềm Log/Monitoring.",
        "wrongExplanations": [
          "",
          "Sai. Đây là đặc tính của Deployment (duy trì X bản sao).",
          "Sai. Đây là đặc tính của StatefulSet (gắn kết dữ liệu trạng thái).",
          "Sai. Đây là đặc tính của Job (chạy một lần rồi kết thúc)."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "DaemonSet",
        "referenceSectionId": "daemonset"
      },
      {
        "question": "Lệnh `kubectl apply -f deployment.yaml` có sự khác biệt gì về hành vi so với lệnh `kubectl create -f deployment.yaml`?",
        "options": [
          "`apply` có thể dùng để tạo mới VÀ cập nhật resource đã tồn tại, còn `create` sẽ báo lỗi nếu resource đã tồn tại",
          "`apply` bắt buộc phải tạo mới resource, còn `create` chỉ dùng để cập nhật resource đã có",
          "`apply` không lưu lịch sử thay đổi cấu hình, còn `create` tự động lưu lịch sử",
          "`apply` chỉ kiểm tra tính hợp lệ của file yaml mà không tạo ra resource thật"
        ],
        "correct": 0,
        "explanation": "`kubectl apply` hoạt động theo mô hình Khai báo (Declarative) - tự động so sánh file cấu hình với trạng thái thực để sửa đổi. Còn `create` là mô hình Mệnh lệnh (Imperative) - ra lệnh tạo mới, nếu trùng tên sẽ văng lỗi.",
        "wrongExplanations": [
          "",
          "Sai hoàn toàn. Ngược lại với định nghĩa.",
          "Sai. `apply` lưu giữ file cấu hình cuối cùng dưới dạng Annotation (`kubectl.kubernetes.io/last-applied-configuration`), `create` thì không.",
          "Sai. Lệnh kiểm tra tính hợp lệ mà không thực thi là cờ `--dry-run=client`."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Quản lý bằng YAML",
        "referenceSectionId": "quản-lý-bằng-yaml"
      },
      {
        "question": "Để Service trong Kubernetes biết chính xác cần định tuyến (route) mạng đến các Pod nào, nó sử dụng cơ chế liên kết nào?",
        "options": [
          "Label Selector (So khớp nhãn)",
          "Pod IP Address (Địa chỉ IP Pod)",
          "Container Name (Tên Container)",
          "Node Hostname (Tên máy chủ)"
        ],
        "correct": 0,
        "explanation": "Kubernetes là hệ thống quản lý lỏng lẻo. Service định tuyến vào Pod bằng cách so khớp các nhãn (Label) được định nghĩa trong khối `selector`. (VD: Service tìm các Pod có nhãn `app: backend`).",
        "wrongExplanations": [
          "",
          "Sai. IP của Pod thay đổi liên tục mỗi khi bị xóa/tạo lại, Service không liên kết bằng IP.",
          "Sai. Tên container chỉ dùng trong nội bộ Pod.",
          "Sai. Tên Node không giúp Service xác định được Pod của ứng dụng nằm ở đâu."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Service",
        "referenceSectionId": "service"
      },
      {
        "question": "Trong cấu hình Kubernetes Ingress, chức năng chính của Ingress Controller là gì?",
        "options": [
          "Thực thi các luật (rules) định tuyến đã khai báo trong Ingress Resource (như NGINX)",
          "Cung cấp địa chỉ IP ảo nội bộ (ClusterIP) cho các Pod giao tiếp",
          "Tự động khởi động lại các Container khi có truy cập vượt quá tải",
          "Lưu trữ các chứng chỉ bảo mật SSL trong etcd"
        ],
        "correct": 0,
        "explanation": "Ingress Resource chỉ là file khai báo YAML. Để các luật đó chạy được (ví dụ: gõ /api -> vào backend, gõ / -> vào frontend), cụm cần cài đặt 1 phần mềm thực thi gọi là Ingress Controller (như Nginx, Traefik, HAProxy).",
        "wrongExplanations": [
          "",
          "Sai. Cung cấp IP ảo là nhiệm vụ của Service Type: ClusterIP.",
          "Sai. Giới hạn tải và khởi động lại là việc của Kubelet thông qua Liveness Probe.",
          "Sai. Lưu trữ chứng chỉ là nhiệm vụ của K8s Secret, Ingress chỉ lôi ra sử dụng."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Ingress",
        "referenceSectionId": "ingress"
      },
      {
        "question": "Khi bạn xóa một Pod được quản lý bởi một Deployment, Kubernetes sẽ phản ứng như thế nào?",
        "options": [
          "Controller Manager sẽ nhận ra thiếu hụt và tự động tạo ra một Pod mới để duy trì đúng số lượng replicas",
          "Deployment sẽ bị chuyển sang trạng thái Degraded và chờ người dùng tạo lại Pod thủ công",
          "Toàn bộ Deployment sẽ tự động bị xóa theo để đảm bảo tính nhất quán",
          "Pod đó sẽ biến mất hoàn toàn và Deployment giảm số lượng replicas xuống 1"
        ],
        "correct": 0,
        "explanation": "Sức mạnh cốt lõi của Deployment (thông qua ReplicaSet) là tính Self-healing. Nó liên tục giám sát trạng thái thực (Actual state) so với trạng thái mong muốn (Desired state). Mất 1 Pod, lập tức tạo bù 1 Pod.",
        "wrongExplanations": [
          "",
          "Sai. K8s tự động sửa lỗi, không bắt người dùng làm thủ công.",
          "Sai. Việc xóa 1 Pod con không ảnh hưởng đến cha (Deployment).",
          "Sai. Deployment không tự giảm replicas mong muốn nếu bạn không cấu hình lại nó."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Deployment",
        "referenceSectionId": "deployment"
      },
      {
        "question": "Để ứng dụng trong Pod lấy được giá trị Mật khẩu Database (từ đối tượng Secret) và sử dụng như biến môi trường, bạn phải làm gì trong file YAML của Pod?",
        "options": [
          "Sử dụng env với giá trị valueFrom -> secretKeyRef trỏ đến tên Secret",
          "Ghi trực tiếp chuỗi mã hóa Base64 vào mục env",
          "Mở một port riêng để ứng dụng gọi API đến Kubernetes hỏi mật khẩu",
          "Cấu hình Label của Pod trùng với Label của Secret"
        ],
        "correct": 0,
        "explanation": "Khai báo `valueFrom: secretKeyRef` sẽ tự động giải mã Base64 của Secret và bơm vào thành 1 biến môi trường cho Container lúc khởi động. Rất an toàn và tiêu chuẩn.",
        "wrongExplanations": [
          "",
          "Sai. Ghi trực tiếp Base64 vào khối ENV sẽ lộ mật khẩu nếu có ai xem file cấu hình Deployment.",
          "Sai. Rất phức tạp và phá vỡ quy chuẩn độc lập của container.",
          "Sai. Label không liên quan đến việc truyền dữ liệu cấu hình."
        ],
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Secret",
        "referenceSectionId": "secret"
      },
      {
        "question": "Điểm yếu lớn nhất của phương pháp triển khai 'Mệnh lệnh' (Imperative - ví dụ: gõ từng lệnh kubectl) so với phương pháp 'Khai báo' (Declarative - dùng GitOps) là gì?",
        "options": [
          "Không lưu lại lịch sử cấu hình (Version Control), khó khăn khi muốn Rollback nếu hệ thống lỗi",
          "Thời gian thực thi lệnh chậm hơn nhiều so với chạy file YAML",
          "Bắt buộc phải có mạng Internet tốc độ cao để lệnh không bị timeout",
          "Không thể tạo được một số đối tượng phức tạp như Deployment"
        ],
        "correct": 0,
        "explanation": "Gõ lệnh trực tiếp trên terminal sẽ không ai biết bạn đã gõ gì, không có file lưu trữ trên Git để review (Audit), và nếu lỗi thì không biết hệ thống trạng thái cũ trông như thế nào để quay lại (Rollback).",
        "wrongExplanations": [
          "",
          "Sai. Thực tế gõ lệnh thường có tốc độ thực thi tương đương (đều gọi qua API).",
          "Sai. Không liên quan đến tốc độ mạng.",
          "Sai. Bạn hoàn toàn có thể dùng lệnh `kubectl create deployment` để tạo."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Triết lý GitOps",
        "referenceSectionId": "triết-lý-gitops"
      },
      {
        "question": "Thành phần 'Application' (App) trong cấu hình của ArgoCD định nghĩa 2 nguồn thông tin chính nào để đối chiếu đồng bộ?",
        "options": [
          "Nguồn (Source Git) và Đích đến (Destination Kubernetes Cluster)",
          "Tên Image Docker và Số lượng Replicas",
          "Thông tin Database và Mật khẩu cấu hình",
          "Nguồn (Source Jenkins) và Đích đến (Destination AWS EC2)"
        ],
        "correct": 0,
        "explanation": "Mỗi ArgoCD Application cần phải biết nó lấy Code cấu hình từ Repository nào, nhánh nào (Source) và triển khai áp dụng cấu hình đó vào Cluster/Namespace cụ thể nào (Destination).",
        "wrongExplanations": [
          "",
          "Sai. Những thông tin này nằm BÊN TRONG file YAML do Git quản lý, ArgoCD quản lý toàn cục file.",
          "Sai. Secret cũng nằm trong Git/K8s, ArgoCD không cấu hình cứng cái này.",
          "Sai. ArgoCD là công cụ chuyên dụng cho Kubernetes, không dùng cho EC2 thuần túy."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "ArgoCD Application",
        "referenceSectionId": "argocd-application"
      },
      {
        "question": "Nếu một ứng dụng trong ArgoCD báo trạng thái 'Degraded', điều này phản ánh tình trạng gì?",
        "options": [
          "Mã cấu hình YAML trên Git hoàn toàn khớp với K8s, nhưng Pod bên trong K8s đang bị lỗi Crash hoặc không khởi động được",
          "ArgoCD không thể kết nối tới Git Repository để kéo cấu hình mới",
          "Có người đã xóa ứng dụng đó trên Kubernetes bằng tay",
          "Phiên bản Git của bạn đã cũ và cần được nâng cấp"
        ],
        "correct": 0,
        "explanation": "Sync Status (InSync) là trạng thái cấu hình. Còn Health Status (Degraded, Healthy) là trạng thái ứng dụng. 'Degraded' báo hiệu file YAML đã ném vào cluster thành công nhưng Container bên trong chết liên tục (VD: Lỗi image, CrashLoopBackOff).",
        "wrongExplanations": [
          "",
          "Sai. Không kết nối được Git sẽ báo trạng thái Sync Status là `Unknown`.",
          "Sai. Nếu xóa tay, ArgoCD sẽ báo Sync Status là `OutOfSync`.",
          "Sai. Không liên quan đến phiên bản phần mềm Git."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Health Status",
        "referenceSectionId": "health-status"
      },
      {
        "question": "Kiến trúc 'Pull Model' của ArgoCD mang lại ưu điểm Bảo mật nào so với 'Push Model' của Jenkins?",
        "options": [
          "ArgoCD cài trong nội mạng K8s tự kéo code, không cần mở cổng tường lửa (Firewall) cho máy chủ bên ngoài truy cập vào cụm K8s",
          "ArgoCD tự động quét mã độc và chặn mọi hành vi cài virus vào image",
          "ArgoCD mã hóa toàn bộ dữ liệu database bằng thuật toán AES-256",
          "ArgoCD ẩn địa chỉ IP của cụm K8s trên mạng Internet toàn cầu"
        ],
        "correct": 0,
        "explanation": "Mô hình Push (Jenkins) bắt buộc bạn phải cung cấp mật khẩu K8s (kubeconfig) cho Jenkins và mở port Firewall K8s để Jenkins đẩy vào. Mô hình Pull (ArgoCD) thì chiều ngược lại, ArgoCD từ bên trong cụm tự gọi ra ngoài Git, an toàn tuyệt đối.",
        "wrongExplanations": [
          "",
          "Sai. Quét mã độc là nhiệm vụ của SonarQube hoặc Trivy.",
          "Sai. ArgoCD không phải phần mềm quản lý Database mã hóa.",
          "Sai. Ẩn IP do cơ chế VPC/NAT Gateway, không phải tính năng của ArgoCD."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Bảo mật GitOps",
        "referenceSectionId": "bảo-mật-gitops"
      },
      {
        "question": "Định dạng dữ liệu mà các ứng dụng phải phơi bày (expose) ở endpoint `/metrics` để Prometheus có thể đọc được (scrape) trông như thế nào?",
        "options": [
          "Dạng văn bản thuần túy (Plain text), mỗi dòng là một metric và giá trị",
          "Dạng đối tượng JavaScript chuẩn (JSON)",
          "Dạng thẻ mở/đóng ngôn ngữ đánh dấu (XML)",
          "Dạng mã nhị phân nén tốc độ cao (Protobuf)"
        ],
        "correct": 0,
        "explanation": "Prometheus yêu cầu chuẩn hóa dữ liệu Metric theo dạng Text (key-value) rất đơn giản (ví dụ: `http_requests_total{method=\"get\"} 25`). Cách này tiêu tốn ít tài nguyên và dễ dàng tự in ra bằng code.",
        "wrongExplanations": [
          "",
          "Sai. Ban đầu Prometheus dùng JSON nhưng sau đó bỏ qua vì parse JSON liên tục rất tốn CPU.",
          "Sai. XML quá rườm rà và cồng kềnh cho giám sát thời gian thực.",
          "Sai. Dù Prometheus hỗ trợ nhận Protobuf nội bộ, nhưng endpoint public từ ứng dụng bắt buộc là Plain Text."
        ],
        "referenceFile": "11_Prometheus_Grafana.md",
        "referenceSection": "Prometheus Metrics Format",
        "referenceSectionId": "prometheus-metrics-format"
      },
      {
        "question": "Để theo dõi thông tin tài nguyên sử dụng phần cứng của các Pod trong Kubernetes (CPU/Memory usage), Prometheus kết hợp với thành phần nào sau đây để thu thập dữ liệu?",
        "options": [
          "kube-state-metrics",
          "node-exporter",
          "blackbox-exporter",
          "cAdvisor"
        ],
        "correct": 3,
        "explanation": "cAdvisor (Container Advisor) là một công cụ mã nguồn mở chạy ẩn bên trong Kubelet, chuyên giám sát, phân tích và xuất dữ liệu tài nguyên phần cứng (CPU, RAM) mà từng container đang sử dụng.",
        "wrongExplanations": [
          "Sai ở `kube-state-metrics`. Nó dùng để lắng nghe API lấy trạng thái ảo (VD: Có bao nhiêu Pod Ready, Deployment lỗi không), không đo phần cứng.",
          "Sai ở `node-exporter`. Công cụ này thu thập phần cứng của MÁY CHỦ (Linux Host/Node), không đi sâu vào từng Container.",
          "Sai ở `blackbox-exporter`. Dùng để ping HTTP/DNS từ xa xem web có sống không.",
          ""
        ],
        "referenceFile": "11_Prometheus_Grafana.md",
        "referenceSection": "Các Exporter",
        "referenceSectionId": "các-exporter"
      },
      {
        "question": "Thách thức lớn nhất khi áp dụng quy trình DevOps vào một công ty mang nặng tính truyền thống (Traditional IT) là gì?",
        "options": [
          "Sự thiếu thốn các công cụ và phần mềm miễn phí trên thị trường",
          "Thay đổi văn hóa (Culture), tư duy bảo thủ và cách làm việc tách biệt giữa các phòng ban (Silo)",
          "Hệ thống mạng vật lý và băng thông cáp quang không đủ đáp ứng tốc độ DevOps",
          "Sự thiếu kinh phí để mua các máy chủ ảo đắt tiền trên nền tảng đám mây"
        ],
        "correct": 1,
        "explanation": "DevOps là 80% Văn hóa, 20% Công cụ. Bức tường lớn nhất là 'Văn hóa đổ lỗi' (Silo) giữa đội Code và đội Vận hành. Nếu không thay đổi được tư duy lãnh đạo và con người, việc mua tool xịn cũng vô ích.",
        "wrongExplanations": [
          "Sai. Thế giới mã nguồn mở ngập tràn công cụ DevOps miễn phí (Git, Jenkins, Docker).",
          "",
          "Sai. DevOps không yêu cầu băng thông mạng khổng lồ chuyên biệt.",
          "Sai. Bạn hoàn toàn có thể chạy DevOps bằng các máy chủ ảo giá rẻ nội bộ."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "Văn hóa DevOps",
        "referenceSectionId": "văn-hóa-devops"
      },
      {
        "question": "Khái niệm 'Pipeline as Code' (Mã hóa đường ống) mang lại điều gì cho quy trình DevOps?",
        "options": [
          "Biến định nghĩa các bước Build, Test, Deploy thành một file văn bản lưu trong Git để quản lý thay đổi và tái sử dụng",
          "Che giấu các dòng mã nguồn của dự án thành dạng mã hóa để tránh bị ăn cắp bởi hacker",
          "Chuyển ngôn ngữ lập trình của dự án từ Java sang ngôn ngữ kịch bản Bash Shell",
          "Buộc lập trình viên phải viết tài liệu giải thích từng dòng code (Comment) trong ứng dụng"
        ],
        "correct": 0,
        "explanation": "Ví dụ như Jenkinsfile hay GitHub Actions (.yml). Thay vì bấm chuột cấu hình giao diện UI dễ quên, ta dùng Code để viết ra các bước đó. Dễ lưu trữ, kiểm tra lỗi và đồng bộ hóa qua Git.",
        "wrongExplanations": [
          "",
          "Sai. 'Mã hóa' ở đây mang ý nghĩa Code-hóa (dùng code định nghĩa) chứ không phải Mã hóa bảo mật (Encryption).",
          "Sai. Ngôn ngữ dự án ứng dụng hoàn toàn không liên quan.",
          "Sai. Pipeline không ép buộc việc comment code ứng dụng."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "Pipeline as Code",
        "referenceSectionId": "pipeline-as-code"
      },
      {
        "question": "Sự khác biệt rõ ràng nhất giữa Continuous Delivery (CD - Chuyển giao) và Continuous Deployment (CD - Triển khai) là gì?",
        "options": [
          "Delivery yêu cầu sự phê duyệt thủ công (nhấn nút) trước khi lên Production, Deployment thì tự động đẩy thẳng lên 100%",
          "Delivery dùng cho ứng dụng Web, Deployment dùng cho phần mềm Mobile (iOS/Android)",
          "Delivery chỉ chạy trên môi trường Linux, Deployment hỗ trợ hệ thống Windows",
          "Delivery sử dụng phần mềm Jenkins, Deployment sử dụng công cụ ArgoCD"
        ],
        "correct": 0,
        "explanation": "Trong Continuous Delivery, hệ thống Build và Test xong sẽ tự đứng chờ ở cửa (sẵn sàng lên Production). Việc mở cửa (Deploy) cần có Quản lý bấm duyệt. Trong Continuous Deployment, mọi thứ từ Code -> Production tự động hoàn toàn (không có ai xét duyệt).",
        "wrongExplanations": [
          "",
          "Sai. Hai khái niệm không phụ thuộc vào nền tảng thiết bị đầu cuối.",
          "Sai. Môi trường hệ điều hành không quyết định định nghĩa này.",
          "Sai. Jenkins và ArgoCD đều có thể làm cả hai kiểu CD nếu cấu hình đúng."
        ],
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "CI/CD Pipeline",
        "referenceSectionId": "cicd-pipeline"
      },
      {
        "question": "Lợi ích quan trọng của việc đóng gói hệ thống dưới dạng Container Image (như Docker Image) là gì?",
        "options": [
          "Tính bất biến (Immutability), đảm bảo hệ thống chạy giống y hệt nhau trên cả máy Dev, máy Test và Production",
          "Tự động sinh ra các đoạn mã lệnh logic cho ứng dụng nếu Dev viết thiếu",
          "Nâng cao tốc độ kết nối băng thông Internet cho người dùng truy cập web",
          "Tính bảo mật tuyệt đối 100%, không thể bị can thiệp bởi mã độc ransomware"
        ],
        "correct": 0,
        "explanation": "Image chứa toàn bộ ứng dụng, thư viện, biến môi trường. Điều này tiêu diệt dứt điểm câu nói 'Code chạy ngon trên máy em mà lên server bị lỗi' (It works on my machine).",
        "wrongExplanations": [
          "",
          "Sai. Container không tự viết code logic thay con người.",
          "Sai. Container không can thiệp vào tầng mạng vật lý ISP.",
          "Sai. Mặc dù cô lập nhưng Container nếu cấu hình sai (VD: chạy quyền root) vẫn có thể dính mã độc."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Tính bất biến (Immutability)",
        "referenceSectionId": "tính-bất-biến-immutability"
      }
    ]
  },
  "on_tap_9": {
    "title": "Đề Ôn Tập Số 09",
    "description": "35 Câu trắc nghiệm tinh hoa, kết hợp hỏi lệnh thực chiến và các câu lý thuyết cài bẫy siêu kỹ.",
    "questions": [
      {
        "question": "Lệnh nào dùng để gộp nhánh `feature` vào nhánh `main` nhưng vẫn giữ nguyên tất cả các commit lịch sử của `feature` thành một khối liền mạch (tạo ra 1 commit gộp riêng biệt)?",
        "options": [
          "git merge --no-ff feature",
          "git merge --squash feature",
          "git merge --rebase feature",
          "git merge --fast-forward feature"
        ],
        "correct": 0,
        "explanation": "Cờ `--no-ff` (No Fast Forward) luôn tạo ra một merge commit mới, bất kể việc gộp có thể diễn ra dưới dạng tua đi nhanh (fast-forward) hay không. Nhờ vậy, lịch sử nhóm các commit của nhánh feature được bảo tồn rõ ràng.",
        "wrongExplanations": [
          "",
          "Sai ở `--squash`. Cờ này nén tất cả commit của nhánh feature thành đúng 1 commit duy nhất (xóa lịch sử chi tiết).",
          "Sai. Lệnh `merge` không có cờ `--rebase`.",
          "Sai. Fast-forward sẽ gắn thẳng commit vào nhánh hiện tại mà không tạo ra merge commit (nếu không có phân nhánh)."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Để lưu trữ file trạng thái (state file) của Terraform lên Amazon S3 một cách an toàn và khóa trạng thái (state locking) bằng DynamoDB, bạn khai báo khối nào?",
        "options": [
          "Khối backend 's3' nằm bên trong khối terraform",
          "Khối provider 's3' nằm bên trong khối terraform",
          "Khối resource 's3' nằm bên trong khối terraform",
          "Khối module 's3' nằm bên trong khối terraform"
        ],
        "correct": 0,
        "explanation": "Terraform sử dụng Backend để xác định vị trí lưu trữ file State. Amazon S3 kết hợp DynamoDB là giải pháp Backend phổ biến nhất.",
        "wrongExplanations": [
          "",
          "Sai ở `provider`. Provider (như `aws`) định nghĩa API kết nối với Cloud, không phải để lưu State.",
          "Sai ở `resource`. Resource dùng để tạo tài nguyên mới, không dùng để khai báo nơi lưu State hiện tại.",
          "Sai ở `module`. Module dùng để đóng gói và tái sử dụng code Terraform."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Trong kiến trúc Jenkins, nút nào chịu trách nhiệm lưu trữ cấu hình hệ thống, quản lý người dùng và lên lịch (schedule) các tác vụ Build?",
        "options": [
          "Jenkins Controller (Master)",
          "Jenkins Agent (Worker/Slave)",
          "Jenkins Executor (Runner)",
          "Jenkins Pipeline (Job)"
        ],
        "correct": 0,
        "explanation": "Controller là bộ não của hệ thống Jenkins, nơi chứa UI, quản lý các tác vụ và phân phối công việc cho các Agents thực thi.",
        "wrongExplanations": [
          "",
          "Sai ở `Agent`. Agent chỉ là những con robot bù nhìn được cấp phát để chạy công việc nặng, không quản lý gì cả.",
          "Sai ở `Executor`. Executor là số luồng (threads) chạy song song bên trong một Agent.",
          "Sai. Pipeline là luồng công việc, không phải một Node."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Câu nào dưới đây mô tả ĐÚNG NHẤT về sự khác biệt giữa Cung cấp máy chủ (Provisioning) và Quản lý cấu hình (Configuration Management)?",
        "options": [
          "Provisioning dùng Terraform để tạo ra xác máy chủ vật lý/ảo; Configuration Management dùng Ansible để cài đặt ứng dụng vào trong máy đó",
          "Provisioning dùng Ansible để tạo ra xác máy chủ vật lý/ảo; Configuration Management dùng Terraform để cài đặt ứng dụng vào trong máy đó",
          "Provisioning dùng Terraform để cấu hình mã mạng ảo; Configuration Management dùng Ansible để tạo máy chủ AWS",
          "Provisioning và Configuration Management đều là chức năng dùng chung của Docker Compose"
        ],
        "correct": 0,
        "explanation": "Terraform (IaC - Infrastructure Provisioning) chuyên lo việc 'xây nhà' (mua đất, tạo mạng, tạo máy ảo). Ansible (Configuration Management) chuyên lo việc 'lắp nội thất' (cài phần mềm, thiết lập firewall bên trong HĐH).",
        "wrongExplanations": [
          "",
          "Sai. Ngược lại hoàn toàn về chức năng của Terraform và Ansible.",
          "Sai. Ansible không mạnh trong việc tạo máy chủ AWS từ con số 0 (Dù có module nhưng không quản lý State tốt).",
          "Sai. Docker Compose chỉ dùng để chạy Multi-container, không phải công cụ Provisioning máy ảo Cloud."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Thành phần nào trong Kubernetes đóng vai trò như 'bộ nhớ trong', lưu trữ toàn bộ thông tin về trạng thái cấu hình của Cluster dưới dạng Key-Value?",
        "options": [
          "Thành phần etcd lưu trữ cấu hình",
          "Thành phần kube-scheduler lưu trữ cấu hình",
          "Thành phần kube-apiserver lưu trữ cấu hình",
          "Thành phần kube-proxy lưu trữ cấu hình"
        ],
        "correct": 0,
        "explanation": "etcd là kho dữ liệu Key-Value bền vững và nhất quán (Highly-available) duy nhất mà Kubernetes dùng để lưu mọi dữ liệu của Control Plane.",
        "wrongExplanations": [
          "",
          "Sai ở `kube-scheduler`. Đây là bộ lập lịch (tìm Node cho Pod), không lưu trữ cấu hình.",
          "Sai ở `kube-apiserver`. Đây là cổng kết nối API giao tiếp trung gian, không tự lưu dữ liệu.",
          "Sai ở `kube-proxy`. Đây là thành phần định tuyến mạng chạy trên Worker Node."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Lệnh nào sau đây trong Docker dùng để dọn dẹp và xóa TẤT CẢ các containers đang dừng, networks không dùng, hình ảnh (images) rác vô thừa nhận?",
        "options": [
          "docker system prune -a",
          "docker system clear -a",
          "docker system clean -a",
          "docker system delete -a"
        ],
        "correct": 0,
        "explanation": "Lệnh `prune` là lệnh đặc trưng của Docker để xóa rác. Cờ `-a` (all) sẽ xóa sạch sành sanh mọi thứ không được tham chiếu bởi một container đang chạy nào.",
        "wrongExplanations": [
          "",
          "Sai. Lệnh hệ thống Docker không dùng chữ `clear`.",
          "Sai. Lệnh hệ thống Docker không dùng chữ `clean`.",
          "Sai. Mặc dù `rm/rmi` dùng để xóa, nhưng lệnh tổng thì không có `delete`."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Để theo dõi log của một Pod K8s theo thời gian thực (giống lệnh `tail -f` trong Linux), bạn thêm cờ (flag) nào vào lệnh `kubectl logs`?",
        "options": [
          "kubectl logs -f <pod-name>",
          "kubectl logs -w <pod-name>",
          "kubectl logs -t <pod-name>",
          "kubectl logs --live <pod-name>"
        ],
        "correct": 0,
        "explanation": "Cờ `-f` (hoặc `--follow`) cho phép bạn bám theo log stream liên tục. Khi Pod sinh ra dòng log mới, màn hình terminal sẽ cập nhật ngay lập tức.",
        "wrongExplanations": [
          "",
          "Sai. Cờ `-w` (watch) thường dùng cho lệnh `kubectl get pods -w` chứ không dùng cho logs.",
          "Sai. Cờ `-t` (timestamps) dùng để in thêm thời gian vào mỗi dòng log.",
          "Sai. Cờ `--live` không tồn tại."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Dịch vụ mạng cung cấp tính năng phân giải tên miền (DNS Service) có tính sẵn sàng cao của AWS được gọi là gì?",
        "options": [
          "Dịch vụ Amazon Route 53",
          "Dịch vụ Amazon CloudFront",
          "Dịch vụ Amazon API Gateway",
          "Dịch vụ Amazon VPC"
        ],
        "correct": 0,
        "explanation": "Route 53 là dịch vụ DNS đám mây có thể mở rộng cao và đáng tin cậy. (53 là số Port tiêu chuẩn của giao thức DNS).",
        "wrongExplanations": [
          "",
          "Sai ở `CloudFront`. Đây là dịch vụ mạng lưới phân phối nội dung (CDN) giúp tăng tốc độ tải file.",
          "Sai ở `API Gateway`. Dùng để xuất API ra ngoài cho ứng dụng web/mobile gọi vào.",
          "Sai ở `VPC`. Đây là mạng nội bộ ảo, không phải dịch vụ quản lý tên miền toàn cầu."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Nếu một Workflow trong GitHub Actions được kích hoạt khi có ai đó đẩy mã nguồn lên GitHub, nó được cấu hình bởi sự kiện (trigger) nào?",
        "options": [
          "on: push",
          "on: pull_request",
          "on: workflow_dispatch",
          "on: schedule"
        ],
        "correct": 0,
        "explanation": "Sự kiện `push` kích hoạt tự động mỗi khi có commit mới được đẩy (push) lên một nhánh nào đó (có thể lọc theo nhánh cụ thể).",
        "wrongExplanations": [
          "",
          "Sai. Sự kiện này kích hoạt khi có người tạo Yêu cầu gộp code (Pull Request) để review.",
          "Sai. Sự kiện này dùng để thêm một nút bấm Run thủ công trên giao diện Web của Github.",
          "Sai. Sự kiện này chạy theo thời gian định kỳ (Cronjob)."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Để triển khai một ứng dụng web Node.js lên Azure mà nhà phát triển KHÔNG muốn phải tự quản lý máy chủ ảo hay hệ điều hành cơ sở (Platform as a Service), dịch vụ nào là phù hợp nhất?",
        "options": [
          "Sử dụng dịch vụ Azure App Service",
          "Sử dụng dịch vụ Azure Virtual Machines",
          "Sử dụng dịch vụ Azure Blob Storage",
          "Sử dụng dịch vụ Azure SQL Database"
        ],
        "correct": 0,
        "explanation": "Azure App Service là giải pháp PaaS điển hình. Bạn chỉ cần thả code (Node.js, Python, Java...) vào, Azure sẽ tự động lo khâu chạy ứng dụng, cân bằng tải và scaling.",
        "wrongExplanations": [
          "",
          "Sai ở `Virtual Machines`. Đây là giải pháp IaaS, bạn phải tự cài Linux, cài Node.js, cài Nginx rất cực.",
          "Sai ở `Blob Storage`. Đây là kho lưu trữ file tĩnh (như ảnh, mp4), không chạy được code backend Node.js.",
          "Sai ở `SQL Database`. Đây là cơ sở dữ liệu quan hệ, không chạy code Node.js."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Cơ chế 'Self-Healing' (Tự phục hồi) của ArgoCD hoạt động dựa trên nguyên tắc nào?",
        "options": [
          "Tự động ghi đè mọi cấu hình bị thay đổi trên K8s sao cho khớp với trạng thái định nghĩa trên Git",
          "Tự động ghi đè mọi cấu hình bị thay đổi trên Git sao cho khớp với trạng thái định nghĩa trên K8s",
          "Tự động gửi email cảnh báo cho quản trị viên khi cụm K8s gặp sự cố lỗi bộ nhớ phần cứng",
          "Tự động sao lưu dữ liệu toàn bộ cụm K8s mỗi đêm phòng trường hợp mất dữ liệu"
        ],
        "correct": 0,
        "explanation": "Tính năng Auto-Sync kết hợp Self-Heal của ArgoCD biến Git thành Vị thần Tối cao. Bất kỳ ai tự ý chọc phá, sửa lệnh trên K8s bằng Web UI sẽ bị ArgoCD tát ngược lại (ghi đè K8s bằng file Git).",
        "wrongExplanations": [
          "",
          "Sai hoàn toàn định hướng. Git mới là 'Single Source of Truth', ArgoCD không bao giờ sửa đổi Git.",
          "Sai. Cảnh báo lỗi phần cứng là tính năng của Prometheus/Grafana.",
          "Sai. Backup dữ liệu cụm K8s là việc của Velero, ArgoCD chỉ làm CI/CD."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Lệnh kubectl nào dùng để hiển thị mức độ tiêu thụ CPU và Memory hiện tại của các máy chủ (Nodes) trong cụm K8s?",
        "options": [
          "kubectl top nodes",
          "kubectl get nodes",
          "kubectl describe nodes",
          "kubectl status nodes"
        ],
        "correct": 0,
        "explanation": "Lệnh `kubectl top nodes` (hoặc `kubectl top pods`) lấy số liệu thống kê hiện tại thông qua metrics-server chạy ẩn bên trong Kubernetes.",
        "wrongExplanations": [
          "",
          "Sai. Lệnh `get nodes` chỉ liệt kê danh sách Node và trạng thái Ready hay không, không hiển thị RAM/CPU.",
          "Sai. Lệnh `describe nodes` hiển thị chi tiết mọi cấu hình và Events của Node, rất dài dòng.",
          "Sai. Lệnh `status` không tồn tại trong Kubernetes."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Lợi ích cốt lõi của việc sử dụng 'Secret' thay vì 'ConfigMap' trong Kubernetes là gì?",
        "options": [
          "Dùng Secret để bảo vệ thông tin nhạy cảm (như mật khẩu, khóa API) bằng cách mã hóa Base64 trước khi lưu vào etcd",
          "Dùng Secret để gia tăng tốc độ đọc dữ liệu tĩnh (như cấu hình Nginx) bằng cách mã hóa Base64 trước khi lưu vào etcd",
          "Dùng Secret để chia sẻ cấu hình mạng cho tất cả các Pod bằng cách mã hóa Base64 trước khi lưu vào etcd",
          "Dùng Secret để khởi động các tiến trình ẩn (Daemon) bằng cách mã hóa Base64 trước khi lưu vào etcd"
        ],
        "correct": 0,
        "explanation": "Mặc định, ConfigMap lưu văn bản thô (Plain Text), ai có quyền xem là thấy được chuỗi. Secret mặc định áp dụng mã hóa Base64 (dù dễ giải mã nhưng vẫn an toàn hơn plain text), và thường được K8s mã hóa thêm ở tầng etcd (Encryption at Rest) trong các cụm xịn.",
        "wrongExplanations": [
          "",
          "Sai ở `gia tăng tốc độ`. Secret không sinh ra để làm công cụ Cache tăng tốc.",
          "Sai ở `chia sẻ cấu hình mạng`. Mạng không phải dữ liệu nhạy cảm, người ta dùng ConfigMap cho mạng.",
          "Sai ở `khởi động tiến trình ẩn`. Nhiệm vụ đó là của DaemonSet."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Trong cấu trúc của Ansible, file 'Inventory' chứa thông tin gì?",
        "options": [
          "Chứa danh sách địa chỉ IP hoặc Hostname của các máy chủ mà Ansible sẽ quản lý",
          "Chứa danh sách các công việc (tasks) bằng ngôn ngữ YAML mà Ansible sẽ thực thi",
          "Chứa danh sách mật khẩu truy cập cơ sở dữ liệu mà Ansible sẽ sử dụng",
          "Chứa danh sách các module Python bổ sung mà Ansible sẽ tự động tải về"
        ],
        "correct": 0,
        "explanation": "Inventory (như kho hàng) là nơi Ansible đọc để biết: 'Tôi cần phải SSH vào bao nhiêu máy chủ, IP của chúng là gì, nằm ở nhóm (group) web hay db?'.",
        "wrongExplanations": [
          "",
          "Sai. File chứa các công việc YAML gọi là Playbook.",
          "Sai. File chứa mật khẩu nhạy cảm thường lưu bằng Ansible Vault.",
          "Sai. File chứa thư viện phụ thuộc thường nằm trong `requirements.yml` (Ansible Galaxy)."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Để lưu dữ liệu dài hạn trên Cloud với chi phí cực kỳ rẻ, nhưng chấp nhận việc mất từ 3-5 tiếng đồng hồ mới truy xuất lại được dữ liệu (khi cần), bạn chọn dịch vụ nào của AWS?",
        "options": [
          "Dịch vụ lưu trữ Amazon S3 Glacier",
          "Dịch vụ lưu trữ Amazon S3 Standard",
          "Dịch vụ lưu trữ Amazon Elastic Block Store (EBS)",
          "Dịch vụ lưu trữ Amazon Elastic File System (EFS)"
        ],
        "correct": 0,
        "explanation": "S3 Glacier là dịch vụ 'kho lưu trữ lạnh' (Archive). Phù hợp để ném các file sao lưu (backup log, database cũ) vào đó để tích trữ nhiều năm với giá rẻ mạt, vì bình thường chả bao giờ thèm xem lại.",
        "wrongExplanations": [
          "",
          "Sai ở `S3 Standard`. Loại này đắt tiền nhưng cho phép truy cập liên tục, tức thì (mili giây).",
          "Sai ở `EBS`. Đây là ổ cứng cắm vào máy ảo EC2, chạy hệ điều hành, giá rất đắt.",
          "Sai ở `EFS`. Đây là mạng chia sẻ file (như NFS) dùng chung cho nhiều EC2, không phải lưu trữ lạnh."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Biểu thức PromQL: `up == 0` có ý nghĩa gì khi bạn truy vấn trên Grafana?",
        "options": [
          "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG BỊ SẬP (không thể kết nối được)",
          "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG HOẠT ĐỘNG (có thể kết nối được)",
          "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG KHỞI ĐỘNG (chưa sẵn sàng phục vụ)",
          "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG BẢO TRÌ (bị quản trị viên khóa)"
        ],
        "correct": 0,
        "explanation": "Metric `up` là metric mặc định của Prometheus. Nếu nó kéo (scrape) dữ liệu thành công từ 1 đối tượng, giá trị trả về là 1. Nếu không kết nối được (máy chết, mạng đứt), giá trị trả về là 0.",
        "wrongExplanations": [
          "",
          "Sai. Máy chủ đang hoạt động (UP) sẽ có giá trị là 1.",
          "Sai. Prometheus chỉ có nhị phân 0 (chết) hoặc 1 (sống), không có trạng thái Đang Khởi Động.",
          "Sai. Trạng thái bảo trì cũng không được định nghĩa mặc định bởi metric `up`."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Trong Terraform, nếu bạn muốn một tài nguyên phải phụ thuộc và chỉ được tạo ra sau khi một tài nguyên khác đã tạo xong (ví dụ: Tạo máy chủ trước rồi mới tạo ổ cứng cho nó), bạn khai báo tham số gì?",
        "options": [
          "Khai báo tham số depends_on",
          "Khai báo tham số count_on",
          "Khai báo tham số wait_for",
          "Khai báo tham số link_to"
        ],
        "correct": 0,
        "explanation": "Mặc định Terraform chạy tạo tài nguyên song song cực nhanh. Nếu muốn thiết lập thứ tự bắt buộc tuần tự A xong mới tới B, ta bỏ tham số `depends_on = [A]` vào trong block của B.",
        "wrongExplanations": [
          "",
          "Sai. Terraform không có tham số `count_on` (Chỉ có tham số `count` để tạo nhiều bản sao).",
          "Sai. Terraform không dùng `wait_for` (Đó thường là cơ chế của Docker Compose hoặc Ansible).",
          "Sai. Tham số `link_to` không tồn tại trong Terraform."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Cơ chế 'Rolling Update' trong Kubernetes giúp đảm bảo tính khả dụng (High Availability) như thế nào khi bạn thay đổi phiên bản (image) của một Deployment?",
        "options": [
          "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách tạo dần Pod mới và xóa dần Pod cũ một cách nhịp nhàng",
          "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách xóa ngay toàn bộ Pod cũ rồi mới bắt đầu tạo Pod mới",
          "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách nhân đôi sức mạnh phần cứng của máy chủ lên ngay lập tức",
          "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách chuyển hướng 100% người dùng sang một cụm K8s hoàn toàn mới"
        ],
        "correct": 0,
        "explanation": "Đó là thuật toán mặc định của K8s: Tạo ra 1 Pod phiên bản v2 -> Đợi nó Ready -> Chuyển một chút khách hàng sang -> Tắt 1 Pod v1. Cứ thế 'lăn' (rolling) dần cho đến hết 100%.",
        "wrongExplanations": [
          "",
          "Sai ở `xóa ngay toàn bộ`. Cách này gọi là 'Recreate', sẽ gây ra thời gian chết (Downtime) vì phải chờ Pod mới khởi động lên.",
          "Sai. Kubernetes là ảo hóa ứng dụng, không tự động đi hàn thêm thanh RAM hay chíp CPU vật lý vào máy chủ được.",
          "Sai. Chuyển sang cụm mới hoàn toàn gọi là Blue/Green Deployment hoặc Disaster Recovery, không phải Rolling Update."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Tại sao nên dùng Terraform Cloud hoặc AWS S3 + DynamoDB để lưu file `terraform.tfstate` thay vì lưu cục bộ trên máy tính cá nhân?",
        "options": [
          "Để đảm bảo nhiều kỹ sư trong team có thể TƯƠNG TÁC CHUNG với hạ tầng mà không bị xung đột, ghi đè file của nhau",
          "Để đảm bảo file code Terraform (.tf) được TƯƠNG TÁC CHUNG với các công cụ kiểm thử bảo mật của AWS",
          "Để đảm bảo máy tính của lập trình viên TƯƠNG TÁC CHUNG được với giao diện Web Console của hệ thống đám mây",
          "Để đảm bảo mã nguồn ứng dụng web được TƯƠNG TÁC CHUNG với hạ tầng phân phối nội dung CDN"
        ],
        "correct": 0,
        "explanation": "Nếu hai ông kỹ sư A và B đều gõ `terraform apply` cùng một lúc trên máy tính riêng của họ, hạ tầng AWS sẽ bị tạo trùng lặp hoặc nát bét. Lưu State lên mây có tính năng khóa (State Locking), A đang chạy thì B phải đợi.",
        "wrongExplanations": [
          "",
          "Sai ở `công cụ kiểm thử`. Lưu State không liên quan đến kiểm thử bảo mật mã code .tf (Việc đó dùng Tfsec).",
          "Sai ở `giao diện Web Console`. Không lưu State lên mây bạn vẫn đăng nhập và thao tác Web Cloud bình thường.",
          "Sai. State file chứa hạ tầng, không chứa mã nguồn (HTML/JS) của ứng dụng."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Câu lệnh nào của Docker giúp bạn tạo ra một bản đóng gói (image) từ một file cấu hình mang tên `Dockerfile` nằm trong thư mục hiện tại?",
        "options": [
          "docker build -t <tên-image> .",
          "docker create -t <tên-image> .",
          "docker run -t <tên-image> .",
          "docker compile -t <tên-image> ."
        ],
        "correct": 0,
        "explanation": "Lệnh `docker build` đọc từng dòng trong Dockerfile để xây dựng nên Image. Dấu chấm `.` ở cuối cùng cực kỳ quan trọng, nó báo cho Docker biết đường dẫn chứa các file mã nguồn hiện tại.",
        "wrongExplanations": [
          "",
          "Sai ở lệnh `create`. Lệnh này dùng để tạo ra một container từ Image có sẵn (nhưng chưa khởi động nó).",
          "Sai ở lệnh `run`. Lệnh này dùng để tạo VÀ chạy một container từ Image có sẵn.",
          "Sai ở lệnh `compile`. Docker không có lệnh compile."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Trong cấu hình Pipeline của Jenkins, `stages` khác với `steps` như thế nào?",
        "options": [
          "Stages là các CHẶNG LỚN (ví dụ: Build, Test, Deploy); Steps là CÁC BƯỚC NHỎ thực thi mã lệnh bên trong một chặng",
          "Stages là CÁC BƯỚC NHỎ thực thi mã lệnh bên trong một chặng; Steps là các CHẶNG LỚN (ví dụ: Build, Test, Deploy)",
          "Stages là CÁC NHÁNH ĐIỀU KIỆN rẽ nhánh trong pipeline; Steps là CÁC BƯỚC NHỎ thực thi mã lệnh bên trong một chặng",
          "Stages là CÁC CHẶNG LỚN (ví dụ: Build, Test, Deploy); Steps là CÁC CÔNG CỤ cài đặt từ bên ngoài vào Jenkins"
        ],
        "correct": 0,
        "explanation": "Pipeline bao gồm nhiều Stage (Giai đoạn). Ví dụ Stage 'Test' sẽ chứa nhiều Step như 'chạy npm run test', 'xuất báo cáo coverage'.",
        "wrongExplanations": [
          "",
          "Sai hoàn toàn vì khái niệm bị đảo ngược với nhau.",
          "Sai ở `nhánh điều kiện`. Stages tuôn chảy theo đường thẳng tuần tự, để rẽ nhánh ta dùng khối lệnh `when`.",
          "Sai ở `các công cụ`. Steps thực thi lệnh Bash/PowerShell, công cụ cài đặt là Plugins."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Nếu lệnh `terraform destroy` quá nguy hiểm và có thể đánh sập cả hệ thống công ty, một Kỹ sư DevOps tốt nên làm gì với hạ tầng Production?",
        "options": [
          "Bật tính năng Khóa bảo vệ (prevent_destroy = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)",
          "Bật tính năng Ẩn danh (hide_resources = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)",
          "Bật tính năng Phục hồi (auto_recover = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)",
          "Bật tính năng Chuyển hướng (forward_destroy = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)"
        ],
        "correct": 0,
        "explanation": "Khối `lifecycle { prevent_destroy = true }` là một chốt an toàn (safe-guard). Nếu vô tình ai đó gõ lệnh hủy, Terraform sẽ bắn ra lỗi từ chối thực thi đối với những block resource này.",
        "wrongExplanations": [
          "",
          "Sai. Terraform không có tính năng ẩn danh tài nguyên để chống destroy.",
          "Sai. Terraform không có tính năng auto_recover, nếu đã xóa là mất trắng (trừ khi có backup database riêng).",
          "Sai. Không tồn tại tham số forward_destroy."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Lệnh `git clone` thực hiện thao tác gì?",
        "options": [
          "Tạo một bản sao ĐẦY ĐỦ của remote repository (gồm code, lịch sử, các nhánh) về máy tính cá nhân",
          "Tạo một bản sao TRỐNG RỖNG của remote repository (không code, không lịch sử) về máy tính cá nhân",
          "Tạo một bản sao CHỈ CHỨA LỊCH SỬ của remote repository (không code, chỉ logs) về máy tính cá nhân",
          "Tạo một bản sao LIÊN KẾT của remote repository (code để trên mạng, không tải về) trên máy tính cá nhân"
        ],
        "correct": 0,
        "explanation": "Lệnh `clone` tải toàn bộ kho chứa (Repository) về máy bạn. Do tính phân tán của Git, máy bạn lúc này cũng là một kho chứa độc lập hoàn chỉnh như trên mạng.",
        "wrongExplanations": [
          "",
          "Sai. Tải về nguyên cục mã nguồn chứ không phải bản trống rỗng.",
          "Sai. Nó tải cả mã nguồn hiện tại, không chỉ tải log.",
          "Sai. Nó tải vật lý về ổ cứng, có thể làm việc không cần Internet."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Đặc tính 'Độ linh hoạt (Agility)' mà Điện toán đám mây (Cloud) mang lại được định nghĩa tốt nhất là gì?",
        "options": [
          "Giúp nhóm lập trình viên THÍCH NGHI NHANH CHÓNG với thị trường bằng cách khởi tạo hàng trăm máy chủ mới chỉ trong vòng vài phút",
          "Giúp nhóm lập trình viên TIẾT KIỆM TIỀN MẶT với thị trường bằng cách khấu hao dần thiết bị vật lý trong vòng vài phút",
          "Giúp nhóm lập trình viên LÀM CHỦ PHẦN CỨNG với thị trường bằng cách truy cập trực tiếp vào dây cáp mạng trong vòng vài phút",
          "Giúp nhóm lập trình viên GIẤU KÍN MÃ NGUỒN với thị trường bằng cách tắt toàn bộ tường lửa của Cloud trong vòng vài phút"
        ],
        "correct": 0,
        "explanation": "Ngày xưa để mua 1 server cần họp báo giá, chờ 2 tháng ship hàng, cắm cáp. Ngày nay lên Cloud, 1 click chuột có ngay server để code thử nghiệm ý tưởng mới ngay lập tức. Đó là tính Nhanh nhẹn/Linh hoạt.",
        "wrongExplanations": [
          "",
          "Sai ở `khấu hao dần thiết bị`. Đó là bài toán về Tối ưu chi phí (Variable vs Capital Expense), không mô tả chữ Agility.",
          "Sai ở `làm chủ phần cứng`. Lên Cloud là bạn thuê máy ảo, bạn KHÔNG ĐƯỢC PHÉP can thiệp vào máy vật lý và cáp mạng.",
          "Sai ở `tắt tường lửa`. Tắt tường lửa sẽ làm hệ thống bị hack ngay lập tức."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Dịch vụ Elastic Load Balancing (ELB) của AWS kết hợp hoàn hảo nhất với dịch vụ nào để tự động đối phó với những ngày siêu sale như Black Friday?",
        "options": [
          "Amazon EC2 Auto Scaling",
          "Amazon RDS Multi-AZ",
          "Amazon S3 Glacier",
          "Amazon Virtual Private Cloud (VPC)"
        ],
        "correct": 0,
        "explanation": "Khi người dùng đổ dồn vào mua hàng, Auto Scaling tự động tạo thêm 5 máy ảo EC2 mới. Bộ cân bằng tải ELB sẽ phát hiện các máy mới này và tự động chia đều khách hàng vào 5 máy đó để không máy nào bị chết.",
        "wrongExplanations": [
          "",
          "Sai. RDS Multi-AZ là cơ chế đồng bộ Database sang khu vực khác để dự phòng lỗi, không đối phó trực tiếp lượng người truy cập Web.",
          "Sai. Glacier là kho lưu trữ lạnh.",
          "Sai. VPC chỉ là ranh giới mạng riêng tư."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Sự khác biệt căn bản giữa một nhánh (Branch) và một thẻ (Tag) trong Git là gì?",
        "options": [
          "Nhánh là một con trỏ có thể DI CHUYỂN TIẾP lên khi có commit mới; Thẻ là một điểm đánh dấu CỐ ĐỊNH đóng băng tại một commit cụ thể",
          "Nhánh là một điểm đánh dấu CỐ ĐỊNH đóng băng tại một commit cụ thể; Thẻ là một con trỏ có thể DI CHUYỂN TIẾP lên khi có commit mới",
          "Nhánh là một tập tin nén LƯU TRỮ SOURCE CODE cục bộ; Thẻ là một tập tin nén LƯU TRỮ SOURCE CODE trên máy chủ mạng",
          "Nhánh là một phiên bản phần mềm ĐÃ PHÁT HÀNH; Thẻ là một phiên bản phần mềm ĐANG PHÁT TRIỂN dở dang"
        ],
        "correct": 0,
        "explanation": "Ví dụ: Nhánh `main` sẽ liên tục dài ra thêm mỗi ngày. Nhưng Thẻ `v1.0.0` được đính vào commit lúc 8h sáng thứ Hai, thì 1 năm sau thẻ `v1.0.0` vẫn chỉ đứng im ở đúng cái commit đó (Snapshot bất biến).",
        "wrongExplanations": [
          "",
          "Sai hoàn toàn vì định nghĩa bị ngược 100%.",
          "Sai. Cả nhánh và thẻ đều là những con trỏ tham chiếu siêu nhẹ, không phải file nén .zip.",
          "Sai. Thường người ta dùng Nhánh (như `feature`, `dev`) để phát triển dở dang, còn dùng Thẻ (như `v1.0.0`) để đánh dấu phiên bản ĐÃ phát hành."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Tại sao trong file cấu hình Kubernetes YAML, trường `apiVersion` lại cực kỳ quan trọng?",
        "options": [
          "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định MẪU CẤU TRÚC chuẩn mà cụm K8s phải dùng để đọc hiểu file",
          "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định SỐ LƯỢNG BẢN SAO chuẩn mà cụm K8s phải dùng để đọc hiểu file",
          "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định ĐỊA CHỈ IP chuẩn mà cụm K8s phải dùng để đọc hiểu file",
          "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định NỀN TẢNG PHẦN CỨNG chuẩn mà cụm K8s phải dùng để đọc hiểu file"
        ],
        "correct": 0,
        "explanation": "K8s thay đổi rất nhanh (vd: `apps/v1beta1` bị xóa bỏ và thay bằng `apps/v1`). Nếu apiVersion sai, K8s sẽ từ chối đọc file YAML của bạn vì cấu trúc schema bên dưới không còn khớp nữa.",
        "wrongExplanations": [
          "",
          "Sai ở `số lượng bản sao`. Số lượng là tham số `replicas` trong khối spec.",
          "Sai ở `địa chỉ IP`. File YAML hiếm khi ghi cứng địa chỉ IP tĩnh.",
          "Sai ở `nền tảng phần cứng`. File YAML không quan tâm phần cứng ở dưới là x86 hay ARM."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Đâu là vòng đời lưu trữ điển hình của một file ít truy cập trên Amazon S3 (S3 Lifecycle) nhằm tối ưu chi phí cho Doanh nghiệp?",
        "options": [
          "Lưu ở S3 Standard (30 ngày) -> Chuyển sang S3 Standard-IA (90 ngày) -> Đóng băng tại S3 Glacier",
          "Lưu ở S3 Glacier (30 ngày) -> Chuyển sang S3 Standard-IA (90 ngày) -> Đóng băng tại S3 Standard",
          "Lưu ở S3 Standard (30 ngày) -> Chuyển sang S3 Glacier (90 ngày) -> Rã đông tại S3 Standard-IA",
          "Lưu ở S3 Standard-IA (30 ngày) -> Chuyển sang S3 Standard (90 ngày) -> Xóa toàn bộ khỏi Glacier"
        ],
        "correct": 0,
        "explanation": "Tháng đầu tiên file vừa tạo sẽ được truy cập nhiều (S3 Standard - đắt nhất). Sau vài tháng không ai thèm đọc, đưa về dạng ít truy cập (IA - rẻ hơn). Quá 1 năm đưa vào kho lạnh (Glacier - rẻ như bèo).",
        "wrongExplanations": [
          "",
          "Sai hoàn toàn vì quy trình đi ngược từ kho lạnh (Glacier) lên vùng nóng.",
          "Sai vì đã đóng băng Glacier thì phải lưu luôn, nếu rã đông về lại thì tốn tiền băng thông.",
          "Sai vì đi ngược từ IA lên Standard làm tăng chi phí bất hợp lý."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Tính năng 'Bất biến (Immutability)' của Docker Container mang ý nghĩa gì trong quy trình CI/CD?",
        "options": [
          "Sau khi Build thành Image, bản thân nó ĐÓNG BĂNG, đảm bảo test thành công trên máy Dev thì sẽ chạy giống y hệt 100% trên Production",
          "Sau khi Build thành Image, bản thân nó LINH HOẠT, tự động tùy chỉnh logic code khi phát hiện chạy trên môi trường Production",
          "Sau khi Build thành Image, bản thân nó TỰ SAO CHÉP, liên tục tạo ra hàng trăm máy ảo dự phòng trên Production",
          "Sau khi Build thành Image, bản thân nó TỰ MÃ HÓA, không cho phép quản trị viên xem cấu hình bên trong máy Production"
        ],
        "correct": 0,
        "explanation": "Immutability (Bất biến) có nghĩa là không bao giờ thay đổi. Nhờ đóng băng toàn bộ từ Hệ điều hành, Nodejs, NPM đến Source Code, rủi ro lệch pha môi trường (Môi trường Test chạy được, Môi trường Thật lỗi tè le) bị tiêu diệt hoàn toàn.",
        "wrongExplanations": [
          "",
          "Sai ở `Linh hoạt/tùy chỉnh`. Container không bao giờ tự ý sửa đổi code logic.",
          "Sai ở `Tự sao chép`. Tính năng nhân bản hàng loạt là của Kubernetes, không phải bản chất 1 container gốc.",
          "Sai ở `Tự mã hóa`. Image Docker có thể dễ dàng giải phẫu (inspect) bên trong."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Lệnh `terraform apply -auto-approve` giúp ích gì trong quá trình tự động hóa CI/CD Pipeline (như Jenkins)?",
        "options": [
          "Bỏ qua bước nhắc nhở người dùng gõ chữ 'yes' xác nhận, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng trên Cloud",
          "Bỏ qua bước tải plugin giao tiếp với Cloud, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng trên ổ cứng cục bộ",
          "Bỏ qua bước kiểm tra định dạng khoảng trắng của file, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng trên Cloud",
          "Bỏ qua bước khóa file trạng thái State, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng vào ban đêm"
        ],
        "correct": 0,
        "explanation": "Khi chạy trong Jenkins (môi trường không có người ngồi giám sát - Non-interactive), nếu Terraform dừng lại hỏi 'Bạn có chắc chắn muốn tạo 5 máy ảo không? Gõ yes để tiếp tục', pipeline sẽ bị treo vĩnh viễn chờ nhập phím.",
        "wrongExplanations": [
          "",
          "Sai. Terraform bắt buộc phải tải plugin qua lệnh `init` mới kết nối Cloud được.",
          "Sai. Kiểm tra định dạng là lệnh `fmt`, hoàn toàn không liên quan đến lệnh `apply`.",
          "Sai. Vẫn bị khóa file State bình thường để đảm bảo an toàn."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Thành phần cốt lõi của Azure quản lý cấu trúc phân cấp Quyền truy cập (RBAC), Quản lý người dùng, Danh tính được Microsoft sử dụng là gì?",
        "options": [
          "Microsoft Azure Active Directory (nay đổi tên là Entra ID)",
          "Microsoft Azure SQL Database (nay đổi tên là Cosmos DB)",
          "Microsoft Azure Virtual Network (nay đổi tên là VNet)",
          "Microsoft Azure Storage Account (nay đổi tên là Data Lake)"
        ],
        "correct": 0,
        "explanation": "Azure AD (hoặc Entra ID) là con át chủ bài của hệ sinh thái Microsoft, xử lý đăng nhập, bảo mật danh tính, cấp quyền 2 lớp (MFA) cho mọi dịch vụ.",
        "wrongExplanations": [
          "",
          "Sai. Đây là mảng cơ sở dữ liệu.",
          "Sai. Đây là hạ tầng mạng riêng ảo.",
          "Sai. Đây là kho lưu trữ file dữ liệu lớn."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Việc ứng dụng chia nhỏ thành các 'Microservices' kết hợp với công nghệ Docker Container giải quyết triệt để bài toán nào sau đây của mô hình phần mềm cũ (Monolithic)?",
        "options": [
          "Không thể mở rộng (Scale) CỤC BỘ một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Thanh toán bị nghẽn nhưng phải nâng cấp RAM cho toàn bộ app)",
          "Không thể quản lý (Manage) TOÀN BỘ một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Đăng nhập bị nghẽn nhưng phải tắt điện toàn bộ server)",
          "Không thể thiết kế (Design) GIAO DIỆN một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Tìm kiếm bị nghẽn nhưng phải đổi màu nút bấm của toàn bộ app)",
          "Không thể thu nhỏ (Shrink) BĂNG THÔNG một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Tải file bị nghẽn nhưng phải đổi gói cáp quang của toàn bộ app)"
        ],
        "correct": 0,
        "explanation": "Ứng dụng Monolithic (nguyên khối) giống như 1 chiếc thuyền dính liền. Nếu khu bếp bị nặng, bạn phải làm cái vỏ thuyền to ra. Microservices tách biệt hoàn toàn, tính năng nào tải nặng thì ta mở rộng đúng 1 cụm tính năng đó (dùng K8s nhân bản Docker của nó).",
        "wrongExplanations": [
          "",
          "Sai. Bạn vẫn có thể quản lý được, chỉ là tốn kém tiền bạc mua phần cứng dư thừa.",
          "Sai. Thiết kế giao diện Front-end không liên quan trực tiếp đến kiến trúc hệ thống Back-end.",
          "Sai. Vấn đề nghẽn cổ chai nằm ở sức mạnh tính toán (CPU/RAM/DB Connections), không phải mua gói cước mạng Internet lớn hơn."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Trong Kubernetes, sự khác biệt giữa `Liveness Probe` và `Readiness Probe` là gì?",
        "options": [
          "Liveness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ khởi động lại). Readiness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì chặn không cho người dùng kết nối tới)",
          "Liveness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì chặn không cho người dùng kết nối tới). Readiness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ khởi động lại)",
          "Liveness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ xóa toàn bộ Cluster). Readiness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì sẽ chuyển App sang Node khác)",
          "Liveness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì tự động tăng RAM). Readiness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ tự động mở thêm băng thông mạng)"
        ],
        "correct": 0,
        "explanation": "Liveness giống như nhịp tim (còn đập không? Chết rồi thì hồi sinh). Readiness giống như cửa hàng mở cửa nhưng nhân viên đang lau sàn (Sống nhưng chưa phục vụ được khách hàng, tạm thời đóng cổng mạng đi vào).",
        "wrongExplanations": [
          "",
          "Sai hoàn toàn vì khái niệm bị đảo ngược.",
          "Sai. Việc xóa cụm hay chuyển Node là sai thẩm quyền, Probe chỉ khởi động lại hoặc ngắt kết nối mạng tại chỗ.",
          "Sai. Probe không tự ý can thiệp vào tài nguyên vật lý phần cứng của máy chủ."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Sự phân chia mô hình triển khai đám mây (Cloud Delivery Models) thành IaaS, PaaS, SaaS phụ thuộc hoàn toàn vào yếu tố nào?",
        "options": [
          "Mức độ TRÁCH NHIỆM quản lý và bảo trì hệ thống được chia sẻ giữa nhà cung cấp Cloud và khách hàng",
          "Mức độ CHI PHÍ hàng tháng mà khách hàng phải đóng cho các nhà mạng cung cấp Cloud",
          "Mức độ BẢO MẬT dữ liệu cao hay thấp được cấu hình bởi các nhà cung cấp Cloud và khách hàng",
          "Mức độ BĂNG THÔNG tốc độ tải file của hệ thống được giới hạn bởi các nhà cung cấp Cloud"
        ],
        "correct": 0,
        "explanation": "Trong IaaS, bạn quản lý từ hệ điều hành (OS) trở lên. Trong PaaS, bạn chỉ lo viết Code, nhà mạng lo quản lý máy chủ. Trong SaaS, bạn chỉ là người thụ hưởng (User), nhà mạng lo từ A-Z. Đó chính là Shared Responsibility Model.",
        "wrongExplanations": [
          "",
          "Sai. Tiền không quy định bản chất mô hình dịch vụ (SaaS đôi khi đắt hơn mua IaaS về tự cài).",
          "Sai. AWS bảo mật ngang nhau cho mọi lớp hạ tầng vật lý của họ, rủi ro bảo mật sinh ra do lập trình viên cấu hình kém.",
          "Sai. Băng thông chỉ là 1 thông số phần cứng."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Một Lập trình viên đang than phiền: 'Code chạy ngon trên máy Local Windows của tôi, nhưng đẩy lên Server Linux là bị sập do khác phiên bản thư viện'. Công nghệ DevOps nào sinh ra để tiêu diệt bài toán đau đầu này?",
        "options": [
          "Công nghệ đóng gói Docker Container",
          "Công nghệ quản lý máy chủ Ansible",
          "Công nghệ đồng bộ hóa GitHub Actions",
          "Công nghệ quản lý dự án Jira Software"
        ],
        "correct": 0,
        "explanation": "Docker đóng gói luôn Môi trường HĐH + Thư Viện + Mã Nguồn thành 1 cục Image duy nhất. Chỉ cần server cài Docker Engine, image kéo về chạy sẽ đúng hệt 100% như trên máy Local.",
        "wrongExplanations": [
          "",
          "Sai. Ansible cài đặt server có thể vẫn bị lỗi khác biệt nhân hệ điều hành (CentOS vs Ubuntu).",
          "Sai. Github Actions tự động hóa luồng chạy, không trực tiếp giải quyết sự khác biệt về HĐH ảo hóa ứng dụng.",
          "Sai. Jira để quản lý task/bug, không liên quan đến Code."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      }
    ]
  },
  "on_tap_10": {
    "title": "Đề Ôn Tập Số 10",
    "description": "35 Câu trắc nghiệm bám sát định dạng thi thực tế.",
    "questions": [
      {
        "question": "Lệnh nào được sử dụng để hiển thị tất cả các containers đang chạy và đã dừng trong Docker?",
        "options": [
          "docker ps -a",
          "docker ps -q",
          "docker ps -l",
          "docker ps -f"
        ],
        "correct": 0,
        "explanation": "Cờ `-a` (all) hiển thị toàn bộ container bất kể trạng thái.",
        "wrongExplanations": [
          "",
          "Sai. Cờ `-q` chỉ in ra mã ID của container.",
          "Sai. Cờ `-l` hiển thị container được tạo gần nhất.",
          "Sai. Cờ `-f` dùng để lọc kết quả theo điều kiện."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Lợi ích tuyệt đối của việc áp dụng cơ chế 'Cấu hình khai báo' (Declarative) so với 'Mệnh lệnh' (Imperative) trong Kubernetes là gì?",
        "options": [
          "Chỉ cần mô tả TRẠNG THÁI CUỐI CÙNG mong muốn, hệ thống sẽ tự động tính toán các bước thực thi để đạt được",
          "Chỉ cần mô tả TRẠNG THÁI HIỆN TẠI mong muốn, hệ thống sẽ tự động tính toán các bước thực thi để đạt được",
          "Chỉ cần mô tả TỪNG BƯỚC CHI TIẾT mong muốn, hệ thống sẽ tự động tính toán các trạng thái để đạt được",
          "Chỉ cần mô tả TỪNG BƯỚC BẢO MẬT mong muốn, hệ thống sẽ tự động tính toán các trạng thái để đạt được"
        ],
        "correct": 0,
        "explanation": "Declarative cho phép bạn định nghĩa 'Tôi muốn 3 con Nginx', thay vì 'Tạo Nginx 1, tạo Nginx 2...'. K8s sẽ tự so khớp và tạo thêm nếu thiếu.",
        "wrongExplanations": [
          "",
          "Sai ở `Trạng thái hiện tại`. Mục tiêu của cấu hình là mô tả tương lai (mong muốn) chứ không phải hiện tại.",
          "Sai ở `Từng bước chi tiết`. Đó là định nghĩa của mô hình Imperative.",
          "Sai ở `Từng bước bảo mật`. Cấu hình Declarative áp dụng cho mọi tài nguyên, không chỉ bảo mật."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Khi làm việc với Git, lệnh nào được dùng để tạm cất các thay đổi chưa được commit đi, làm sạch nhánh hiện tại để chuyển sang nhánh khác?",
        "options": [
          "git stash",
          "git clean",
          "git revert",
          "git drop"
        ],
        "correct": 0,
        "explanation": "Lệnh `stash` (cất giấu) lưu tạm các code đang sửa dở vào một ngăn xếp (stack), giúp thư mục làm việc trở nên sạch sẽ.",
        "wrongExplanations": [
          "",
          "Sai. `git clean` sẽ xóa VĨNH VIỄN các file untracked, không thể lấy lại.",
          "Sai. `git revert` tạo một commit mới để đảo ngược commit cũ.",
          "Sai. Git không có lệnh `drop` trực tiếp ở cấp cao nhất (chỉ có `git stash drop`)."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Trong kiến trúc Master-Worker của Jenkins, quá trình phân bổ (dispatch) các công việc (jobs) được diễn ra như thế nào?",
        "options": [
          "Controller chỉ Quản lý và Điều phối luồng công việc, còn việc thực thi chạy code biên dịch được giao cho các Agents",
          "Controller chỉ Thực thi và Chạy code biên dịch, còn việc điều phối luồng công việc được giao cho các Agents",
          "Controller chỉ Giám sát và Lưu trữ nhật ký hệ thống, còn việc điều phối luồng công việc được giao cho các Agents",
          "Controller chỉ Tải các Plugin từ internet về, còn việc điều phối luồng công việc được giao cho các Agents"
        ],
        "correct": 0,
        "explanation": "Controller là 'não' (UI, lập lịch), Agent là 'tay chân' (chạy lệnh build).",
        "wrongExplanations": [
          "",
          "Sai. Controller không nên tự chạy code biên dịch để tránh bị quá tải hoặc lộ bảo mật.",
          "Sai. Việc điều phối (Schedule) bắt buộc phải do Controller làm.",
          "Sai. Controller quản lý mọi thứ, kể cả Plugin và luồng công việc."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Sự khác biệt cốt lõi giữa mô hình giám sát PULL và giám sát PUSH là gì?",
        "options": [
          "PULL: Máy chủ trung tâm CHỦ ĐỘNG đi lấy dữ liệu từ các ứng dụng; PUSH: Ứng dụng tự động BẮN dữ liệu về trung tâm",
          "PULL: Ứng dụng tự động BẮN dữ liệu về trung tâm; PUSH: Máy chủ trung tâm CHỦ ĐỘNG đi lấy dữ liệu từ các ứng dụng",
          "PULL: Quản trị viên CHỦ ĐỘNG bấm nút lấy dữ liệu từ các ứng dụng; PUSH: Ứng dụng tự động BẮN cảnh báo về màn hình",
          "PULL: Các ứng dụng CHỦ ĐỘNG sao chép dữ liệu cho nhau; PUSH: Các ứng dụng tự động BẮN sao lưu về máy chủ lưu trữ"
        ],
        "correct": 0,
        "explanation": "Ví dụ: Prometheus (Pull) sẽ đứng gõ cửa từng nhà để hỏi 'Khỏe không?'. Còn InfluxDB/Telegraf (Push) thì bắt các nhà tự động nhắn tin báo cáo tình hình về tổng đài.",
        "wrongExplanations": [
          "",
          "Sai. Định nghĩa bị đảo ngược.",
          "Sai. Quá trình lấy dữ liệu diễn ra tự động theo chu kỳ (scrape_interval), không phải quản trị viên tự bấm.",
          "Sai. Giám sát hệ thống không phải là copy dữ liệu lẫn nhau."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Để Terraform tiến hành đồng bộ hóa (refresh) file State hiện tại và tính toán ra các thay đổi sắp thực thi lên Cloud, bạn chạy lệnh nào?",
        "options": [
          "terraform plan",
          "terraform sync",
          "terraform validate",
          "terraform update"
        ],
        "correct": 0,
        "explanation": "Lệnh `plan` so sánh file code `.tf` với file `terraform.tfstate`, và đối chiếu với tình trạng Cloud hiện tại để đưa ra kế hoạch thực thi (Execution Plan).",
        "wrongExplanations": [
          "",
          "Sai. Terraform không có lệnh `sync`.",
          "Sai. Lệnh `validate` chỉ kiểm tra lỗi cú pháp (Syntax error), không kết nối với Cloud hay State.",
          "Sai. Terraform không có lệnh `update` ở cấp hạ tầng gốc."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Trong Ansible, file cấu hình mặc định (nằm ở /etc/ansible/ansible.cfg) có thể bị ghi đè bởi file nào nếu file đó nằm trong thư mục gốc của dự án hiện tại?",
        "options": [
          "ansible.cfg",
          "config.yml",
          "settings.ini",
          "ansible.yml"
        ],
        "correct": 0,
        "explanation": "Thứ tự ưu tiên của Ansible: Biến môi trường > `ansible.cfg` ở thư mục hiện tại > `~/.ansible.cfg` > `/etc/ansible/ansible.cfg`.",
        "wrongExplanations": [
          "",
          "Sai. Tên file cấu hình Ansible chuẩn là .cfg, không phải .yml.",
          "Sai. Tên file phải là ansible.cfg.",
          "Sai. Ansible không nhận file tên ansible.yml làm cấu hình gốc."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Chức năng chính của 'Multi-AZ Deployment' trên dịch vụ Amazon RDS (Relational Database Service) là gì?",
        "options": [
          "Tạo ra một bản sao ĐỒNG BỘ của database sang một Availability Zone khác để phục vụ cho việc chống sự cố phần cứng",
          "Tạo ra một bản sao BẤT ĐỒNG BỘ của database sang một Availability Zone khác để phục vụ cho việc tăng tốc độ đọc",
          "Tạo ra một bản sao ĐỒNG BỘ của database sang một Region hoàn toàn khác để phục vụ cho việc sao lưu dài hạn",
          "Tạo ra một bản sao BẤT ĐỒNG BỘ của database sang một Region hoàn toàn khác để phục vụ cho việc giảm chi phí"
        ],
        "correct": 0,
        "explanation": "Multi-AZ (Multiple Availability Zones) trong RDS dùng cơ chế sao chép đồng bộ (Synchronous replication). Nếu AZ A bị cúp điện, AZ B sẽ tự động lên nắm quyền Primary ngay lập tức mà không mất dữ liệu.",
        "wrongExplanations": [
          "",
          "Sai ở `Bất đồng bộ` và `Tăng tốc độ đọc`. Bản sao Multi-AZ bị ẩn, bạn KHÔNG THỂ kết nối vào để đọc dữ liệu (Muốn tăng tốc đọc phải dùng Read Replica).",
          "Sai ở `Region hoàn toàn khác`. AZ (Availability Zone) nằm trong CÙNG MỘT Region.",
          "Sai ở `Region hoàn toàn khác`."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Trong quá trình xây dựng Dockerfile, sự khác biệt giữa chỉ thị `CMD` và `ENTRYPOINT` là gì?",
        "options": [
          "ENTRYPOINT định nghĩa lệnh CHÍNH luôn luôn được chạy; CMD định nghĩa tham số MẶC ĐỊNH (có thể bị ghi đè dễ dàng)",
          "CMD định nghĩa lệnh CHÍNH luôn luôn được chạy; ENTRYPOINT định nghĩa tham số MẶC ĐỊNH (có thể bị ghi đè dễ dàng)",
          "ENTRYPOINT định nghĩa biến MÔI TRƯỜNG luôn luôn được chạy; CMD định nghĩa cổng MẠNG (có thể bị ghi đè dễ dàng)",
          "CMD định nghĩa thư mục GỐC luôn luôn được chạy; ENTRYPOINT định nghĩa người DÙNG (có thể bị ghi đè dễ dàng)"
        ],
        "correct": 0,
        "explanation": "Nếu bạn dùng `ENTRYPOINT ['ping']` và `CMD ['8.8.8.8']`. Khi chạy `docker run myimg`, nó chạy `ping 8.8.8.8`. Nếu bạn gõ `docker run myimg google.com`, nó chạy `ping google.com` (Ghi đè CMD).",
        "wrongExplanations": [
          "",
          "Sai hoàn toàn. Khái niệm bị đảo ngược.",
          "Sai. Biến môi trường là ENV, cổng mạng là EXPOSE.",
          "Sai. Thư mục gốc là WORKDIR, người dùng là USER."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Nếu một Workflow Github Actions cần một biến bí mật (như Password) để deploy lên AWS, thực hành tốt nhất (Best Practice) là gì?",
        "options": [
          "Lưu biến bí mật trong phần cấu hình Repository Secrets của Github, sau đó gọi ra bằng cú pháp ${{ secrets.MY_PASSWORD }}",
          "Lưu biến bí mật trong phần cấu hình Repository Variables của Github, sau đó gọi ra bằng cú pháp ${{ vars.MY_PASSWORD }}",
          "Lưu biến bí mật ngay trong file YAML của Github Actions, sau đó gọi ra bằng cú pháp ${{ env.MY_PASSWORD }}",
          "Lưu biến bí mật ngay trong file mã nguồn của Github Repository, sau đó gọi ra bằng cú pháp ${{ code.MY_PASSWORD }}"
        ],
        "correct": 0,
        "explanation": "Tính năng Github Secrets sẽ mã hóa giá trị của bạn. Ngay cả khi in log trong lúc chạy CI/CD, chuỗi Password sẽ tự động bị bôi đen thành dấu `***`.",
        "wrongExplanations": [
          "",
          "Sai. Variables (Biến môi trường) dùng cho dữ liệu công khai không nhạy cảm (như Tên dự án, Region AWS).",
          "Sai. Viết cứng (Hardcode) password vào file YAML sẽ làm lộ mật khẩu cho bất kỳ ai đọc được code.",
          "Sai. Tương tự, lưu password vào code là một lỗ hổng bảo mật nghiêm trọng (như vụ lộ mã nguồn Uber)."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Công cụ 'Kube-proxy' chạy trên tất cả các Worker Nodes có nhiệm vụ gì yếu nhất?",
        "options": [
          "Quản lý các quy tắc tường lửa IPTables và duy trì kết nối mạng nội bộ giữa các Pod với nhau thông qua Service",
          "Quản lý các bản ghi DNS toàn cầu và duy trì kết nối mạng Internet bên ngoài vào các Pod thông qua Ingress",
          "Quản lý các quy tắc bảo mật IAM và duy trì kết nối mạng nội bộ giữa các Container với nhau thông qua Docker",
          "Quản lý các bản ghi cân bằng tải và duy trì kết nối phần cứng vật lý giữa các Nodes với nhau thông qua Switch"
        ],
        "correct": 0,
        "explanation": "Kube-proxy giống như anh cảnh sát giao thông đứng ở mỗi Node. Mỗi khi bạn tạo một Service (ảo), kube-proxy lập tức cấu hình IPTables (quy tắc định tuyến) trên Linux để hướng luồng gói tin đi đúng vào các Pod thực tế.",
        "wrongExplanations": [
          "",
          "Sai. Kube-proxy không quản lý tên miền DNS toàn cầu (Việc đó của CoreDNS hoặc ExternalDNS).",
          "Sai. IAM là khái niệm của Cloud, kube-proxy không quản lý bảo mật danh tính người dùng.",
          "Sai. Kube-proxy là phần mềm chạy mạng ảo hóa, không can thiệp vào Switch vật lý của trung tâm dữ liệu."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Thuật ngữ 'Idempotency' (Tính lũy đẳng) trong Ansible ám chỉ điều gì?",
        "options": [
          "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng chỉ sửa đổi nếu trạng thái hiện tại bị LỆCH so với mô tả ban đầu",
          "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng sẽ cài đặt LẠI TOÀN BỘ từ đầu giống như một lệnh Bash Script",
          "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng sẽ từ chối GHI ĐÈ dữ liệu nếu tài khoản không có quyền Admin",
          "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng chỉ sửa đổi nếu máy chủ nằm trong DANH SÁCH ưu tiên cấu hình"
        ],
        "correct": 0,
        "explanation": "Idempotent là linh hồn của Ansible. Nếu bạn viết task 'Tạo thư mục /data', chạy lần 1 nó tạo. Chạy lần 2, nó thấy có rồi thì báo 'OK' (không làm gì cả), không văng lỗi như khi chạy lệnh `mkdir /data` trong bash.",
        "wrongExplanations": [
          "",
          "Sai. Cài lại toàn bộ từ đầu (không kiểm tra trạng thái cũ) là tính chất yếu kém của shell script truyền thống.",
          "Sai. Tính lũy đẳng nói về trạng thái thực thi an toàn, không nói về quyền truy cập (Permission).",
          "Sai. Nó áp dụng cho MỌI máy chủ trong Inventory, không phân biệt danh sách ưu tiên."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Trong hệ sinh thái GitOps, tại sao người ta lại khuyên tách riêng kho chứa Mã Nguồn (App Code) và kho chứa Cấu hình (Config Repo)?",
        "options": [
          "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động chạy lại toàn bộ quy trình Biên Dịch Mã Nguồn nặng nề",
          "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động xóa bỏ toàn bộ Cụm Máy Chủ Kubernetes",
          "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động gửi Cảnh Báo Spam đến khách hàng",
          "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động tăng cấp Quyền Admin cho toàn bộ nhân viên"
        ],
        "correct": 0,
        "explanation": "Việc thay đổi số lượng Pod từ 3 lên 5 không đòi hỏi bạn phải build lại Docker Image (rất tốn thời gian). Tách 2 repo giúp luồng CI (Build Code) và CD (Deploy Config) độc lập hoàn toàn.",
        "wrongExplanations": [
          "",
          "Sai. Không có cấu hình nào tự động xóa cụm K8s chỉ vì bạn push code cả.",
          "Sai. Việc gửi email cảnh báo cấu hình do Alertmanager quản lý, tách repo không giải quyết vấn đề spam.",
          "Sai. Phân quyền do Role-Based Access Control (RBAC) trên Git lo, không liên quan đến việc tách hay gộp repo."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Lệnh nào trong Kubernetes giúp bạn đưa một máy chủ Worker ra khỏi cụm một cách an toàn (dời toàn bộ Pod đang chạy sang Node khác) để bảo trì phần cứng?",
        "options": [
          "kubectl drain <node-name>",
          "kubectl cordon <node-name>",
          "kubectl delete node <node-name>",
          "kubectl taint <node-name>"
        ],
        "correct": 0,
        "explanation": "Lệnh `drain` (rút cạn) sẽ đuổi toàn bộ Pods ra khỏi Node một cách nhẹ nhàng (Graceful Termination), cho phép Node trống rỗng để bạn tắt máy tính đi lau bụi.",
        "wrongExplanations": [
          "",
          "Sai. Lệnh `cordon` chỉ đánh dấu 'Cấm cho Pod mới vào đây', nhưng KHÔNG ĐUỔI các Pod ĐANG chạy ra ngoài.",
          "Sai. `delete node` xóa thẳng Node ra khỏi K8s, nhưng không kịp rút các Pod ra an toàn gây gián đoạn dịch vụ.",
          "Sai. `taint` tạo ra các vết nhơ để xua đuổi Pod, nhưng phải tùy thuộc vào việc Pod có dung nạp (Toleration) hay không."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Một trong 6 ưu điểm lớn nhất của Điện toán Đám mây (Cloud Computing) là 'Economies of Scale' có nghĩa là gì?",
        "options": [
          "Khách hàng được hưởng MỨC GIÁ THẤP hơn vì nhà cung cấp Cloud mua máy chủ với quy mô siêu lớn nên tối ưu được chi phí",
          "Khách hàng được hưởng MỨC BĂNG THÔNG rộng hơn vì nhà cung cấp Cloud mua cáp quang với quy mô siêu lớn nên tối ưu được tín hiệu",
          "Khách hàng được hưởng TỐC ĐỘ TẢI nhanh hơn vì nhà cung cấp Cloud mua máy chủ với quy mô siêu lớn nên tối ưu được độ trễ mạng",
          "Khách hàng được hưởng BẢO MẬT TỐT hơn vì nhà cung cấp Cloud thuê chuyên gia với quy mô siêu lớn nên tối ưu được an toàn"
        ],
        "correct": 0,
        "explanation": "Lợi thế nhờ quy mô (Economies of Scale) ám chỉ việc AWS/Azure mua hàng trăm ngàn ổ cứng, CPU từ nhà sản xuất với giá sỉ cực rẻ, sau đó chia nhỏ bán lẻ cho bạn rẻ hơn rất nhiều so với bạn tự mua.",
        "wrongExplanations": [
          "",
          "Sai. Cáp quang rộng hơn (Băng thông) không phản ánh trực tiếp nguyên lý kinh tế về mặt giá cả trong định nghĩa này.",
          "Sai. Tốc độ tải nhanh/Độ trễ thấp là ưu điểm của 'Go Global in Minutes' (Phủ sóng toàn cầu) thông qua các khu vực (Region) gần khách hàng.",
          "Sai. Thuê nhiều chuyên gia an ninh phản ánh sự mạnh mẽ về bảo mật, nhưng định nghĩa 'Economies of Scale' tập trung thuần túy vào chi phí."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Jenkinsfile (Declarative Pipeline) được định nghĩa cấu trúc gốc bắt buộc bằng khối lệnh nào đầu tiên?",
        "options": [
          "pipeline { ... }",
          "stage { ... }",
          "node { ... }",
          "job { ... }"
        ],
        "correct": 0,
        "explanation": "Cú pháp chuẩn của Declarative Pipeline luôn bắt đầu bằng khối `pipeline {}` bao bọc mọi thứ.",
        "wrongExplanations": [
          "",
          "Sai. Stage nằm bên trong block `stages`, và `stages` nằm trong `pipeline`.",
          "Sai. `node {}` là cấu trúc của Scripted Pipeline kiểu cũ.",
          "Sai. Không tồn tại block `job {}`."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Lợi ích nổi bật nhất của việc sử dụng biến (Variables) trong Ansible (ví dụ: `{{ mysql_port }}`) là gì?",
        "options": [
          "Tăng TÍNH TÁI SỬ DỤNG của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường (Dev/Prod) chỉ bằng cách đổi giá trị đầu vào",
          "Tăng TÍNH BẢO MẬT của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường bằng cách mã hóa các đoạn mã nhạy cảm",
          "Tăng TỐC ĐỘ CHẠY của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường bằng cách bỏ qua các bước kiểm tra kết nối",
          "Tăng DUNG LƯỢNG LƯU TRỮ của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường bằng cách nén file YAML lại"
        ],
        "correct": 0,
        "explanation": "Thay vì ghi cứng cổng 3306, ta dùng biến. Khi chạy ở Dev ta truyền 3306, chạy ở Prod truyền 3307. Rất linh hoạt.",
        "wrongExplanations": [
          "",
          "Sai. Biến thông thường không mã hóa dữ liệu (Mã hóa phải dùng Ansible Vault).",
          "Sai. Biến không can thiệp vào thuật toán tăng tốc độ thực thi của Ansible.",
          "Sai. Biến không liên quan đến việc nén file YAML."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Trong Prometheus, loại Metric (chỉ số) nào chuyên dùng để đếm TỔNG SỐ LƯỢNG một sự kiện chỉ tăng lên chứ không bao giờ giảm xuống (ví dụ: Số lượng HTTP requests đã nhận, tổng số lỗi)?",
        "options": [
          "Counter",
          "Gauge",
          "Histogram",
          "Summary"
        ],
        "correct": 0,
        "explanation": "Counter (Bộ đếm) là loại số liệu cơ bản nhất, chỉ tăng dần theo thời gian (hoặc reset về 0 nếu máy khởi động lại).",
        "wrongExplanations": [
          "",
          "Sai. Gauge là chỉ số có thể TĂNG HOẶC GIẢM (ví dụ: RAM đang dùng, nhiệt độ CPU).",
          "Sai. Histogram dùng để đo sự phân bố (ví dụ: đo 95% request chạy dưới 0.1s).",
          "Sai. Summary cũng dùng để tính toán phân vị (percentile) giống Histogram nhưng nhẹ hơn."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Dịch vụ Elastic Beanstalk của AWS thuộc mô hình Cloud Computing nào?",
        "options": [
          "Platform as a Service (PaaS)",
          "Infrastructure as a Service (IaaS)",
          "Software as a Service (SaaS)",
          "Function as a Service (FaaS)"
        ],
        "correct": 0,
        "explanation": "Elastic Beanstalk là PaaS. Bạn ném code Java/Node.js lên, AWS sẽ tự động tạo EC2, cấu hình Nginx, cài chứng chỉ mạng cho bạn.",
        "wrongExplanations": [
          "",
          "Sai. IaaS là mức thấp hơn (Ví dụ: EC2 trần trụi chưa cài gì).",
          "Sai. SaaS là ứng dụng hoàn thiện cho End-User (Ví dụ: Gmail, Office365).",
          "Sai. FaaS (hoặc Serverless) trên AWS là dịch vụ Lambda."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Khi bạn tạo một nhánh mới trong Git (`git checkout -b new-branch`), thực chất Git sẽ tạo ra cái gì bên dưới cấu trúc thư mục `.git`?",
        "options": [
          "Tạo một CON TRỎ MỚI trỏ đến chính cái commit hiện tại mà bạn đang đứng, chiếm dung lượng vài chục byte",
          "Tạo một BẢN SAO CHÉP MỚI của toàn bộ các file mã nguồn hiện tại, chiếm dung lượng tùy theo kích thước dự án",
          "Tạo một THƯ MỤC ẨN MỚI để lưu trữ các file tải về từ trên mạng, chiếm dung lượng vài chục byte",
          "Tạo một CƠ SỞ DỮ LIỆU MỚI để lưu trữ các lịch sử của người dùng, chiếm dung lượng tùy theo kích thước dự án"
        ],
        "correct": 0,
        "explanation": "Bản chất Branch trong Git cực kỳ nhẹ. Nó chỉ là 1 file text nhỏ xíu chứa mã SHA (40 ký tự) của commit hiện tại.",
        "wrongExplanations": [
          "",
          "Sai. Việc sao chép vật lý 100% là cách hoạt động của hệ thống SVN cũ (rất chậm và nặng).",
          "Sai. Branch không phải là thư mục để chứa file tải về.",
          "Sai. Branch không phải là DB quản lý lịch sử."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Trong Docker Swarm, thuật ngữ 'Manager Node' đóng vai trò gì?",
        "options": [
          "Chịu trách nhiệm quản lý TRẠNG THÁI cụm, phân bổ (dispatch) các Tasks xuống cho các máy tính khác",
          "Chịu trách nhiệm quản lý DUNG LƯỢNG ổ cứng, lưu trữ (store) các Image trên các máy tính khác",
          "Chịu trách nhiệm quản lý TƯỜNG LỬA mạng, cấu hình (config) các VPN cho các máy tính khác",
          "Chịu trách nhiệm quản lý MÃ NGUỒN dự án, biên dịch (build) các Container trên các máy tính khác"
        ],
        "correct": 0,
        "explanation": "Manager Node là bộ não của Swarm. Nó giữ Swarm State, giám sát số lượng Replica của Service và sai khiến các Worker Node.",
        "wrongExplanations": [
          "",
          "Sai. Lưu trữ Image là việc của Docker Registry.",
          "Sai. Firewall VPN là do hạ tầng mạng vật lý Cloud quản lý.",
          "Sai. Build container là việc của CI Pipeline, Manager Node chỉ chạy lệnh Run Image có sẵn."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Sự kiện (Event) nào của Github Actions chuyên dùng để cấu hình việc chạy Workflow một cách CÓ ĐỊNH KỲ (Ví dụ: Chạy kiểm tra mã nguồn mỗi 12h đêm)?",
        "options": [
          "on: schedule",
          "on: cronjob",
          "on: timer",
          "on: dispatch"
        ],
        "correct": 0,
        "explanation": "Sự kiện `schedule` cho phép sử dụng cú pháp POSIX cron (ví dụ: `cron: '0 0 * * *'`).",
        "wrongExplanations": [
          "",
          "Sai. Cú pháp chuẩn của Github không dùng chữ cronjob.",
          "Sai. Github Actions không dùng từ khóa timer.",
          "Sai. `workflow_dispatch` dùng để chạy thủ công bằng tay."
        ],
        "referenceFile": "06_GitHub_Actions.md"
      },
      {
        "question": "Lệnh `terraform init` KHÔNG thực hiện thao tác nào dưới đây?",
        "options": [
          "Lên KẾ HOẠCH (Plan) so sánh các tệp lệnh và xóa bỏ các tài nguyên dư thừa trên AWS",
          "Tải KHO LƯU TRỮ (Provider) dạng plugin kết nối về thư mục .terraform ẩn",
          "Khởi TẠO KẾT NỐI (Backend) với dịch vụ lưu trữ State từ xa như Amazon S3",
          "Tải CÁC MÔ-ĐUN (Modules) từ các kho nguồn mở về bộ nhớ đệm cục bộ"
        ],
        "correct": 0,
        "explanation": "Lệnh `init` chỉ là bước chuẩn bị nguyên liệu (download plugin aws, download module). Việc tính toán so sánh để tạo/xóa thuộc về lệnh `terraform plan`.",
        "wrongExplanations": [
          "",
          "Đúng. Init sẽ tự tải plugin aws/azure tương ứng.",
          "Đúng. Init sẽ xác thực cấu hình Backend S3.",
          "Đúng. Mọi module `source = \"...\"` đều được kéo về ở bước Init."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Khi khai báo một Service trong Kubernetes, nếu bạn muốn Service này ĐƯỢC CẤP MỘT IP CÔNG CỘNG (Public IP) từ nhà mạng AWS/Azure để truy cập từ ngoài Internet, bạn phải chọn `type` gì?",
        "options": [
          "LoadBalancer",
          "NodePort",
          "ClusterIP",
          "ExternalName"
        ],
        "correct": 0,
        "explanation": "Loại LoadBalancer sẽ yêu cầu Cloud Provider (AWS/Azure) cấp cho cụm một bộ cân bằng tải thực tế (như ELB) có chứa IP Public.",
        "wrongExplanations": [
          "",
          "Sai. NodePort chỉ mở port (30000-32767) trên địa chỉ IP của Node (Thường là IP Nội bộ Private).",
          "Sai. ClusterIP là IP ảo chỉ gọi được từ bên trong nội bộ cụm K8s.",
          "Sai. ExternalName dùng để map một Service nội bộ ra một tên miền bên ngoài (DNS CNAME)."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Trong cấu hình Ansible Playbook, từ khóa `become: yes` mang ý nghĩa gì?",
        "options": [
          "Cho phép Ansible leo thang đặc quyền (leo lên quyền root/admin) để thực thi lệnh trên máy chủ từ xa",
          "Cho phép Ansible bỏ qua các lỗi (ignore errors) để thực thi lệnh liên tục trên máy chủ từ xa",
          "Cho phép Ansible kết nối song song (parallel) để thực thi lệnh nhanh hơn trên máy chủ từ xa",
          "Cho phép Ansible giải mã mật khẩu (vault decrypt) để thực thi lệnh ẩn trên máy chủ từ xa"
        ],
        "correct": 0,
        "explanation": "Tương đương với việc gõ lệnh `sudo` trong Linux. Rất nhiều thao tác như cài đặt package (`apt`, `yum`) bắt buộc phải có `become: yes`.",
        "wrongExplanations": [
          "",
          "Sai. Để bỏ qua lỗi, dùng tham số `ignore_errors: yes`.",
          "Sai. Việc kết nối song song quản lý bởi tham số `forks` trong file ansible.cfg.",
          "Sai. Giải mã mật khẩu phải truyền cờ `--ask-vault-pass` lúc chạy lệnh."
        ],
        "referenceFile": "08_Ansible.md"
      },
      {
        "question": "Tại sao công cụ Terraform thường được DevOps sử dụng ĐỂ KẾT HỢP (dùng chung) với Ansible thay vì dùng độc lập?",
        "options": [
          "Bởi vì Terraform vô đối ở khoản QUẢN LÝ TÀI NGUYÊN CLOUD (tạo phần cứng nhanh), còn Ansible vô đối ở khoản CẤU HÌNH BÊN TRONG (cài phần mềm mượt)",
          "Bởi vì Terraform vô đối ở khoản QUẢN LÝ DỰ ÁN CODE (nhóm làm chung), còn Ansible vô đối ở khoản BẢO MẬT MẠNG CLOUD (chặn truy cập xấu)",
          "Bởi vì Terraform vô đối ở khoản QUẢN LÝ VÒNG ĐỜI DOCKER (tạo image nhẹ), còn Ansible vô đối ở khoản GIÁM SÁT HỆ THỐNG (cảnh báo lỗi sớm)",
          "Bởi vì Terraform vô đối ở khoản QUẢN LÝ ĐỊNH TUYẾN K8S (tạo mạng ảo), còn Ansible vô đối ở khoản BẢO MẬT VÙNG CHỨA (quét virus)"
        ],
        "correct": 0,
        "explanation": "Đó là Combo vàng (Golden Combo). Terraform tạo EC2, tạo IP. Sau đó lấy IP đó truyền qua cho Ansible. Ansible nhảy vào IP đó để cài Nginx, cài Node.js, cài cấu hình Database.",
        "wrongExplanations": [
          "",
          "Sai. Quản lý dự án code là Git, chặn IP là Security Group/Firewall.",
          "Sai. Tạo image Docker là Dockerfile, Giám sát lỗi là Prometheus.",
          "Sai. Định tuyến K8s là Ingress/Kube-proxy, Quét virus là Trivy."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      },
      {
        "question": "Grafana khác biệt cốt lõi như thế nào so với Prometheus?",
        "options": [
          "Grafana không lưu trữ hay thu thập dữ liệu gốc, nó chỉ KẾT NỐI VÀ VẼ BIỂU ĐỒ (Dashboard) tuyệt đẹp dựa trên dữ liệu do Prometheus cấp",
          "Grafana không lưu trữ hay vẽ biểu đồ dữ liệu gốc, nó chỉ KẾT NỐI VÀ GỬI EMAIL cảnh báo tuyệt đẹp dựa trên dữ liệu do Prometheus cấp",
          "Grafana không thu thập hay truy xuất dữ liệu gốc, nó chỉ KẾT NỐI VÀ XÓA BỎ rác tuyệt đẹp dựa trên dữ liệu do Prometheus cấp",
          "Grafana không hiển thị hay xử lý dữ liệu gốc, nó chỉ KẾT NỐI VÀ SAO LƯU an toàn dựa trên dữ liệu do Prometheus cấp"
        ],
        "correct": 0,
        "explanation": "Grafana là công cụ Trực quan hóa (Visualization). Nó hỗ trợ kết nối Data Source (Prometheus, MySQL, ElasticSearch...) và hiển thị bằng các Chart rất trực quan.",
        "wrongExplanations": [
          "",
          "Sai. Dù Grafana có chức năng Alerting, nhưng bản chất gốc rễ của nó vẫn là vẽ Biểu đồ (Dashboard).",
          "Sai. Việc dọn rác dữ liệu không liên quan đến Grafana.",
          "Sai. Việc backup dữ liệu TSDB do cơ chế Snapshot của Prometheus lo."
        ],
        "referenceFile": "11_Prometheus_Grafana.md"
      },
      {
        "question": "Một trong những rủi ro bảo mật LỚN NHẤT khi người dùng cấu hình nhầm Amazon S3 Bucket là gì?",
        "options": [
          "Đặt Policy thành Public Read (Cho phép mọi người đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của khách hàng ra Internet",
          "Đặt Policy thành Private Read (Cho phép nhân viên đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của nhân viên ra máy trạm",
          "Đặt Policy thành Encrypted Read (Cho phép mã hóa đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của hệ thống ra bộ nhớ RAM",
          "Đặt Policy thành Archived Read (Cho phép đóng băng đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của dự án ra kho Glacier"
        ],
        "correct": 0,
        "explanation": "Rất nhiều vụ rò rỉ dữ liệu (Data Breach) trên thế giới xảy ra do lập trình viên tiện tay mở quyền Public cho S3 bucket để dễ test, rồi quên đóng lại.",
        "wrongExplanations": [
          "",
          "Sai. Private là an toàn, chỉ nội bộ nhân viên có quyền IAM mới đọc được.",
          "Sai. Mã hóa dữ liệu là phương pháp Tăng cường bảo mật, không phải tạo ra rủi ro lộ lọt.",
          "Sai. Lưu vào Glacier (Archived) là để cất đi, không liên quan đến lỗi bảo mật lộ tin."
        ],
        "referenceFile": "12_Cloud_AWS_Azure.md"
      },
      {
        "question": "Khái niệm 'Downtime' trong DevOps và hệ thống mạng ám chỉ điều gì?",
        "options": [
          "Khoảng thời gian mà hệ thống phần mềm BỊ SẬP (Không thể truy cập) do lỗi phần cứng hoặc bảo trì",
          "Khoảng thời gian mà hệ thống phần mềm BỊ TĂNG (Cần được nâng cấp) do lượng người dùng tăng cao",
          "Khoảng thời gian mà hệ thống phần mềm BỊ CHẬM (Tốc độ giảm đi) do quá trình cập nhật mã nguồn",
          "Khoảng thời gian mà hệ thống phần mềm BỊ KHÓA (Cấm người lạ) do đang phát hiện sự cố bảo mật"
        ],
        "correct": 0,
        "explanation": "Downtime = Thời gian chết. Mục tiêu tối thượng của DevOps là Zero-Downtime Deployment (Triển khai code mới mà không có 1 giây nào bị chết web).",
        "wrongExplanations": [
          "",
          "Sai. Hiện tượng quá tải được xử lý bằng Auto Scaling, không gọi là Downtime nếu web chưa chết.",
          "Sai. Chậm thì gọi là Latency/Degraded Performance, chỉ khi đứt kết nối hoàn toàn mới tính là Downtime.",
          "Sai. Bị khóa do Admin cấu hình chặn mạng không phải khái niệm cốt lõi của Downtime phần cứng/phần mềm."
        ],
        "referenceFile": "01_DevOps_Introduction.md"
      },
      {
        "question": "Lệnh `git push -f` (force push) được coi là con dao hai lưỡi bởi vì?",
        "options": [
          "Nó ép buộc GHI ĐÈ toàn bộ lịch sử trên máy chủ từ xa (Remote) bằng lịch sử máy Local của bạn, có thể vô tình XÓA sạch code của đồng nghiệp",
          "Nó ép buộc TẢI VỀ toàn bộ lịch sử trên máy chủ từ xa (Remote) xuống lịch sử máy Local của bạn, có thể vô tình XÓA sạch code của chính bạn",
          "Nó ép buộc NÉN NHỎ toàn bộ lịch sử trên máy chủ từ xa (Remote) cho nhẹ bộ nhớ, có thể vô tình XÓA sạch các phiên bản mã nguồn đã cũ",
          "Nó ép buộc GỘP NHÁNH toàn bộ lịch sử trên máy chủ từ xa (Remote) thành một tệp duy nhất, có thể vô tình XÓA sạch các nhánh phụ đang có"
        ],
        "correct": 0,
        "explanation": "Nếu bạn đã lỡ dùng `git commit --amend` hoặc `git rebase` để làm thay đổi lịch sử cũ, Git sẽ từ chối Push. Dùng `-f` sẽ tát thẳng vào mặt Server 'Tao luôn đúng, hãy nghe theo tao', và lịch sử của đồng nghiệp push lên hôm qua sẽ bốc hơi.",
        "wrongExplanations": [
          "",
          "Sai. Tải về (Download) và ghi đè máy local là lệnh `git fetch` kết hợp `git reset --hard`.",
          "Sai. Lệnh nén rác trong Git là `git gc`.",
          "Sai. Gộp nhánh làm một gọi là `git merge --squash`."
        ],
        "referenceFile": "02_Git_va_GitHub.md"
      },
      {
        "question": "Docker Registry (như Docker Hub) có điểm tương đồng lớn nhất với dịch vụ nào sau đây của giới Lập trình?",
        "options": [
          "Giống như GITHUB, nhưng thay vì lưu trữ mã nguồn dạng Text, nó lưu trữ các gói phần mềm đã biên dịch (Images)",
          "Giống như NETFLIX, nhưng thay vì lưu trữ phim ảnh video, nó lưu trữ các gói phần mềm đã biên dịch (Images)",
          "Giống như MYSQL, nhưng thay vì lưu trữ bảng dữ liệu Text, nó lưu trữ các gói phần mềm đã biên dịch (Images)",
          "Giống như JENKINS, nhưng thay vì lưu trữ kịch bản Pipeline, nó lưu trữ các gói phần mềm đã biên dịch (Images)"
        ],
        "correct": 0,
        "explanation": "Docker Hub giống hệt Github. Có public, có private, có commit (layer), có push, có pull, có gắn thẻ version (tag). Điểm khác duy nhất là nó chứa cục nhị phân (Image) chứ không chứa code thô.",
        "wrongExplanations": [
          "",
          "Sai. Netflix là hệ thống stream video, không liên quan đến cơ chế quản lý version phần mềm.",
          "Sai. Database MySQL lưu data người dùng, không cung cấp cơ chế kho lưu trữ phần mềm.",
          "Sai. Jenkins là công cụ CI/CD, không sinh ra để làm kho chứa (Registry)."
        ],
        "referenceFile": "03_Docker_va_Docker_Swarm.md"
      },
      {
        "question": "Trong tệp Deployment YAML của Kubernetes, khối lệnh `matchLabels` được đặt dưới mục `selector` nhằm mục đích gì?",
        "options": [
          "Bảo cho Deployment biết chính xác các POD nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng",
          "Bảo cho Deployment biết chính xác các NODE nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng",
          "Bảo cho Deployment biết chính xác các DỊCH VỤ nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng",
          "Bảo cho Deployment biết chính xác các VÙNG NHỚ nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng"
        ],
        "correct": 0,
        "explanation": "Label giống như 'biển số xe'. Deployment sẽ khai báo `matchLabels: { app: nginx }`. Nghĩa là 'tất cả Pod nào ngoài kia đang đeo thẻ app: nginx đều thuộc về sự bảo kê của tao'.",
        "wrongExplanations": [
          "",
          "Sai ở `các Node`. Việc chọn Node (máy chủ vật lý/ảo) dùng tham số `nodeSelector`.",
          "Sai ở `các Dịch vụ`. Deployment đẻ ra Pod, Service thì đi tìm Pod, chứ Deployment không tìm Service.",
          "Sai ở `Vùng nhớ`. Quản lý vùng nhớ dùng PVC (Persistent Volume Claim)."
        ],
        "referenceFile": "04_Kubernetes.md"
      },
      {
        "question": "Lệnh CLI cơ bản nào để kích hoạt luồng Pipeline của Jenkins theo cách thủ công thông qua một công cụ dòng lệnh (như Jenkins CLI / cURL)?",
        "options": [
          "java -jar jenkins-cli.jar build <job-name>",
          "java -jar jenkins-cli.jar run <job-name>",
          "java -jar jenkins-cli.jar apply <job-name>",
          "java -jar jenkins-cli.jar trigger <job-name>"
        ],
        "correct": 0,
        "explanation": "Từ khóa chuẩn mực của Jenkins để khởi động một công việc luôn là `build`.",
        "wrongExplanations": [
          "",
          "Sai. Lệnh `run` thường thấy ở Docker.",
          "Sai. Lệnh `apply` thường thấy ở Kubernetes và Terraform.",
          "Sai. Lệnh `trigger` không phải là lệnh trực tiếp chạy job qua CLI."
        ],
        "referenceFile": "05_Jenkins_CICD.md"
      },
      {
        "question": "Thành phần 'Application Controller' trong kiến trúc GitOps ArgoCD đảm nhận công việc gì?",
        "options": [
          "Chịu trách nhiệm SO SÁNH trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi",
          "Chịu trách nhiệm LƯU TRỮ trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi",
          "Chịu trách nhiệm BIÊN DỊCH trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi",
          "Chịu trách nhiệm XÓA BỎ trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi"
        ],
        "correct": 0,
        "explanation": "Application Controller là trái tim của ArgoCD. Nó luôn hỏi: Tình hình Git thế nào? Tình hình K8s ra sao? Nếu lệch pha (Out of Sync), nó sẽ thi hành lệnh đồng bộ (Sync).",
        "wrongExplanations": [
          "",
          "Sai. Việc Lưu trữ là nhiệm vụ của Git và K8s etcd. ArgoCD không tạo Database riêng.",
          "Sai. Việc biên dịch mã nguồn (Build) là của CI (Github Actions).",
          "Sai. Xóa bỏ không phải hành vi mặc định liên tục của nó."
        ],
        "referenceFile": "09_ArgoCD_GitOps.md"
      },
      {
        "question": "Nếu lệnh `terraform apply` bị văng lỗi ở một thiết lập IP mạng trên AWS, điều gì sẽ xảy ra với các tài nguyên đã được tạo ra thành công trước đó (Ví dụ đã tạo thành công 1 máy chủ EC2)?",
        "options": [
          "Terraform SẼ GIỮ NGUYÊN trạng thái của máy ảo EC2 đó, đồng thời ghi lại sự tồn tại của nó vào file tfstate",
          "Terraform SẼ XÓA SẠCH trạng thái của máy ảo EC2 đó, tự động khôi phục toàn bộ (Rollback) như lúc đầu",
          "Terraform SẼ TẠO LẠI trạng thái của máy ảo EC2 đó, ép buộc cụm chạy lại luồng cấp phát từ số 0",
          "Terraform SẼ GỬI EMAIL trạng thái của máy ảo EC2 đó, yêu cầu đội ngũ kĩ thuật vào tắt nó thủ công"
        ],
        "correct": 0,
        "explanation": "Mặc định Terraform KHÔNG CÓ CƠ CHẾ TỰ ĐỘNG ROLLBACK (Hoàn tác). Những gì đã tạo ra thành công sẽ bị tính phí trên AWS và được ghi nhận vào file State. Bạn phải sửa lỗi mạng rồi gõ `apply` lại để nó chạy nốt đoạn chưa chạy.",
        "wrongExplanations": [
          "",
          "Sai. Khác với Database Transaction, Terraform không tự động Rollback những gì đã xây.",
          "Sai. Lệnh apply tiếp theo sẽ thông minh bỏ qua EC2 cũ đã tạo (Tính lũy đẳng - Idempotency).",
          "Sai. Terraform không tự động gửi Email."
        ],
        "referenceFile": "10_Terraform_CloudFormation.md"
      }
    ]
  }
};

const essaySets = {
  "essay_mock_exam_2": {
    "title": "Tự Luận - Bộ Câu Hỏi Tổng Hợp (Tình Huống Thực Tế)",
    "description": "Bộ câu hỏi tổng hợp các tình huống thực tế thường gặp trong DevOps, bao phủ toàn diện 12 chủ đề từ Git, Docker, K8s, CI/CD đến Cloud và Monitoring.",
    "questions": [
      {
        "question": "Tình huống: Đội dự án của bạn thường xuyên gặp cảnh code đưa lên production bị lỗi dù đã test kỹ ở local. Quá trình triển khai tốn nhiều giờ đồng hồ thao tác thủ công.\nDựa trên triết lý DevOps, hãy đề xuất một quy trình CI/CD hoàn chỉnh để giải quyết vấn đề này. Liệt kê các công cụ bạn sẽ sử dụng ở từng bước.",
        "answer": "<p><strong>Quy trình CI/CD đề xuất:</strong></p><p><strong>1. Continuous Integration (CI):</strong> Khi developer push code lên nhánh chính, hệ thống tự động kích hoạt quá trình Build và chạy Unit Test. Điều này giúp phát hiện lỗi sớm ngay khi code vừa gộp. <em>Công cụ: Git (GitHub/GitLab), Jenkins hoặc GitHub Actions.</em></p><p><strong>2. Continuous Delivery (CD):</strong> Sau khi Build thành công, tạo Docker image và đẩy lên Container Registry. Tự động deploy code lên môi trường Staging giống hệt Prod để QA kiểm tra. <em>Công cụ: Docker, Docker Hub, ArgoCD.</em></p><p><strong>3. Continuous Deployment (Tùy chọn):</strong> Tự động deploy thẳng lên Production nếu pass mọi quy trình tự động. <em>Công cụ: Kubernetes, Terraform.</em></p><p><strong>Lợi ích:</strong> Loại bỏ yếu tố con người (human error) khi triển khai, phát hiện lỗi sớm ở môi trường giống Prod, giảm thời gian deploy từ hàng giờ xuống vài phút.</p>",
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "⭐ Các khái niệm cốt lõi",
        "referenceSectionId": "1-các-khái-niệm-cốt-lõi"
      },
      {
        "question": "Tình huống: Công ty triển khai một ứng dụng e-commerce bằng Docker Compose trên một máy chủ duy nhất. Vào ngày siêu sale, lượng truy cập tăng đột biến gấp 10 lần khiến máy chủ quá tải và sập.\nHãy giải thích tại sao kiến trúc hiện tại thất bại và đề xuất một giải pháp sử dụng Kubernetes (K8s) để khắc phục triệt để.",
        "answer": "<p><strong>Nguyên nhân thất bại:</strong> Kiến trúc Docker Compose trên một máy chủ vật lý không có khả năng tự động mở rộng theo chiều ngang (Auto-scaling). Toàn bộ hệ thống tạo ra một điểm nghẽn duy nhất (Single Point of Failure - SPOF).</p><p><strong>Giải pháp với Kubernetes:</strong></p><p>• <strong>Horizontal Pod Autoscaler (HPA):</strong> K8s sẽ tự động theo dõi và tăng số lượng bản sao (replica) của ứng dụng khi CPU/Memory vượt ngưỡng (ví dụ: >80%) để đáp ứng traffic tăng vọt.</p><p>• <strong>Load Balancer & Service:</strong> K8s tự động phân bổ đều lượng truy cập đến các Pod mới được sinh ra, tránh tình trạng 1 Pod gánh toàn bộ tải.</p><p>• <strong>Tính sẵn sàng cao (High Availability):</strong> Các Pod sẽ được K8s phân bổ trên nhiều Node (máy chủ) khác nhau. Nếu một Node phần cứng bị hỏng, K8s sẽ lập tức dời Pod sang Node khác mà không gây gián đoạn hệ thống (Self-healing).</p>",
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "⭐ Tại sao cần Kubernetes?",
        "referenceSectionId": "tại-sao-cần-kubernetes"
      },
      {
        "question": "Tình huống: Khi cấu hình môi trường cho Dev, Staging và Production trên AWS, người quản trị hệ thống thường tạo máy chủ và mạng bằng thao tác click chuột thủ công trên giao diện web. Việc này dẫn đến môi trường Dev chạy được nhưng Prod lại báo lỗi do lệch cấu hình.\nKhái niệm 'Infrastructure as Code' (IaC) giải quyết vấn đề này như thế nào? Nêu 3 lợi ích cụ thể.",
        "answer": "<p><strong>Cách giải quyết:</strong> IaC thay thế việc thao tác thủ công dễ xảy ra lỗi bằng cách định nghĩa toàn bộ hạ tầng (Server, Network, Database) dưới dạng mã nguồn (Code) và thực thi tự động thông qua phần mềm. <em>Công cụ tiêu biểu: Terraform, Ansible.</em></p><p><strong>3 lợi ích cụ thể:</strong></p><p><strong>1. Tính nhất quán (Consistency):</strong> Cùng một đoạn mã nguồn sẽ tạo ra môi trường Dev, Staging và Prod giống hệt nhau 100%, loại bỏ hoàn toàn rủi ro sai sót do con người thao tác lệch.</p><p><strong>2. Quản lý phiên bản (Version Control):</strong> Code hạ tầng được lưu trữ trên Git. Đội ngũ có thể review code trước khi apply, theo dõi ai đã thay đổi gì, khi nào, và cực kỳ dễ dàng rollback (khôi phục) về bản hạ tầng cũ nếu cấu hình mới gây sập web.</p><p><strong>3. Tự động hóa và Tốc độ:</strong> Có thể tạo, phá hủy hoặc nâng cấp hàng trăm tài nguyên điện toán đám mây cùng lúc chỉ trong vài phút thay vì click chuột hàng giờ đồng hồ.</p>",
        "referenceFile": "10_Terraform_CloudFormation.md",
        "referenceSection": "⭐ Infrastructure as Code (IaC) là gì?",
        "referenceSectionId": "infrastructure-as-code-iac-là-gì"
      },
      {
        "question": "Tình huống: Hai lập trình viên cùng sửa đổi một file code và thực hiện lệnh `git push` lên repository. Lập trình viên thứ hai gặp lỗi 'Merge conflict' và hệ thống từ chối cho push. Bạn hãy giải thích tại sao lỗi này xảy ra và mô tả các bước cụ thể bằng lệnh Git để giải quyết xung đột (conflict) này.",
        "answer": "<p><strong>Nguyên nhân:</strong> Lỗi 'Merge conflict' xảy ra khi hai người cùng sửa trên cùng một dòng của một file hoặc một người sửa file trong khi người kia đã xóa nó. Hệ thống Git không thể tự động quyết định nên giữ lại phần code của ai nên yêu cầu can thiệp thủ công.</p><p><strong>Cách giải quyết:</strong></p><p><strong>Bước 1:</strong> Chạy lệnh <code>git pull</code> để kéo code mới nhất từ remote về máy (để lấy phần code đang bị xung đột).</p><p><strong>Bước 2:</strong> Mở file bị lỗi (Git sẽ đánh dấu bằng các ký hiệu <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>). Lập trình viên tự quyết định xóa, sửa và giữ lại đoạn code đúng.</p><p><strong>Bước 3:</strong> Lưu file, sau đó chạy lệnh <code>git add &lt;tên_file&gt;</code> để đánh dấu đã xử lý xong conflict.</p><p><strong>Bước 4:</strong> Chạy <code>git commit -m \"Resolve merge conflict\"</code> và cuối cùng là <code>git push</code> lên server.</p>",
        "referenceFile": "02_Git_va_GitHub.md",
        "referenceSection": "⭐ Giải quyết Xung đột (Merge Conflict)",
        "referenceSectionId": "2-giải-quyết-xung-đột-merge-conflict"
      },
      {
        "question": "Tình huống: Đội dự án muốn chuyển đổi từ mô hình Push-based (dùng Jenkins đẩy thẳng code lên server) sang mô hình Pull-based (GitOps) sử dụng ArgoCD cho hệ thống Kubernetes. Hãy giải thích cơ chế hoạt động của ArgoCD và nêu 2 lợi ích vượt trội của mô hình Pull-based so với Push-based truyền thống.",
        "answer": "<p><strong>Cơ chế hoạt động của ArgoCD:</strong> ArgoCD hoạt động như một agent chạy liên tục bên trong cluster Kubernetes. Nó liên tục 'lắng nghe' (pull) sự thay đổi cấu hình từ một Git repository. Nếu phát hiện cấu hình thực tế trên K8s đang lệch (Out of sync) so với cấu hình mong muốn trên Git, ArgoCD sẽ tự động đồng bộ (sync) để K8s khớp hoàn toàn với Git.</p><p><strong>Lợi ích vượt trội của Pull-based (GitOps):</strong></p><p><strong>1. Tăng cường bảo mật:</strong> Không cần cấp quyền cho công cụ CI (như Jenkins) truy cập trực tiếp vào Production Cluster. Chỉ ArgoCD nằm bên trong cluster mới có quyền pull từ Git.</p><p><strong>2. Phục hồi thảm họa cực nhanh (Disaster Recovery):</strong> Vì 'Git is the Single Source of Truth', nếu toàn bộ hệ thống bị sập, chỉ cần tạo cluster mới và trỏ ArgoCD về Git repo, toàn bộ hệ thống sẽ được phục hồi lại trạng thái cũ trong vài phút.</p>",
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "⭐ Mô hình Push-based vs Pull-based",
        "referenceSectionId": "2-mô-hình-push-based-vs-pull-based"
      },
      {
        "question": "Tình huống: Một ứng dụng microservices bị chậm đi đột ngột lúc nửa đêm. Đội vận hành (Ops) rất vất vả đăng nhập vào từng container để đọc log và tìm nguyên nhân. Theo tiêu chuẩn của DevOps, quy trình này không tối ưu. Bạn hãy đề xuất một kiến trúc giám sát và quản lý log tập trung (sử dụng Prometheus, Grafana, và ELK Stack) để khắc phục tình trạng này.",
        "answer": "<p><strong>Giải pháp đề xuất:</strong> Thay vì SSH thủ công vào từng container để kiểm tra rải rác, cần xây dựng một hệ thống Observability (Khả năng quan sát) tập trung gồm 2 nhánh: Giám sát (Monitoring) và Quản lý Log (Log Management).</p><p><strong>1. Giám sát bằng Prometheus & Grafana:</strong></p><p>• <strong>Prometheus:</strong> Sẽ thu thập (pull) các thông số (metrics) của server và container (như % CPU, RAM, số lượng request/giây, độ trễ API).</p><p>• <strong>Grafana:</strong> Kết nối với Prometheus để vẽ biểu đồ trực quan và thiết lập cảnh báo (Alert). Nếu CPU quá 90%, Grafana tự động gửi thông báo qua Slack/Email cho Ops.</p><p><strong>2. Quản lý Log tập trung bằng ELK Stack (Elasticsearch, Logstash, Kibana):</strong></p><p>Các container sẽ đẩy toàn bộ log về Logstash để xử lý, sau đó lưu trữ tại Elasticsearch. Ops chỉ cần mở giao diện Kibana, gõ từ khóa tìm kiếm (như 'Error 500') là sẽ thấy ngay log của tất cả các dịch vụ tập trung tại một nơi, tiết kiệm tối đa thời gian gỡ lỗi.</p>",
        "referenceFile": "11_Prometheus_Grafana.md",
        "referenceSection": "⭐ Giám sát hệ thống (Monitoring) là gì?",
        "referenceSectionId": "giám-sát-hệ-thống-monitoring-là-gì"
      },
      {
        "question": "Tình huống: Công ty cần cài đặt bản vá bảo mật khẩn cấp cho 500 máy chủ Linux (Web server). Nếu làm thủ công sẽ mất nhiều ngày và dễ thiếu sót. Hãy giải thích tại sao công cụ Ansible là lựa chọn tối ưu trong trường hợp này, và chỉ ra ưu điểm lớn nhất của nó so với các công cụ quản lý cấu hình khác (như Chef, Puppet).",
        "answer": "<p><strong>Tại sao Ansible là lựa chọn tối ưu?</strong> Ansible là công cụ quản lý cấu hình tự động. Chỉ cần viết một file hướng dẫn (Playbook) bằng ngôn ngữ YAML đơn giản (ví dụ: yêu cầu cập nhật package 'openssl'), sau đó chạy lệnh, Ansible sẽ tự động kết nối và chạy bản vá trên cả 500 máy chủ cùng lúc chỉ trong vài phút.</p><p><strong>Ưu điểm lớn nhất (Agentless):</strong> Khác với Chef hay Puppet yêu cầu phải cài đặt một phần mềm 'Agent' (máy khách) chạy ngầm trên toàn bộ 500 máy chủ, Ansible hoạt động hoàn toàn <strong>Agentless</strong>. Nó chỉ sử dụng giao thức SSH có sẵn của hệ điều hành để kết nối và thực thi lệnh. Điều này giúp giảm thiểu rủi ro bảo mật, không tốn tài nguyên chạy ngầm và không cần bảo trì Agent.</p>",
        "referenceFile": "08_Ansible.md",
        "referenceSection": "⭐ Đặc điểm nổi bật của Ansible",
        "referenceSectionId": "2-đặc-điểm-nổi-bật-của-ansible"
      },
      {
        "question": "Tình huống: Một ứng dụng được triển khai trên máy chủ ảo (EC2 của AWS). Lập trình viên chạy ứng dụng ở port 8080. Khi truy cập từ bên trong máy chủ bằng lệnh `curl http://localhost:8080` thì thành công, nhưng khi người dùng truy cập bằng Public IP từ Internet thì bị trình duyệt báo 'Connection Timed Out'. Nêu 2 nguyên nhân phổ biến nhất gây ra lỗi này trên nền tảng AWS và Linux.",
        "answer": "<p><strong>Nguyên nhân 1: Chưa mở Security Group trên AWS (Firewall Cloud):</strong> Mặc định AWS chặn tất cả các kết nối từ Internet (Inbound traffic). Để cho phép truy cập, cần phải cấu hình Security Group gắn với EC2, thêm rule mở cổng (Port) 8080 cho phép dải IP 0.0.0.0/0 (bất kỳ ai) truy cập.</p><p><strong>Nguyên nhân 2: Bị chặn bởi Firewall của hệ điều hành Linux (iptables / ufw / firewalld):</strong> Ngay cả khi AWS Security Group đã mở, tường lửa bên trong bản thân hệ điều hành Linux (như UFW trên Ubuntu) vẫn có thể đang block cổng 8080. Cần sử dụng lệnh như <code>sudo ufw allow 8080</code> để cho phép kết nối xuyên qua hệ điều hành vào ứng dụng.</p>",
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "⭐ AWS (Amazon Web Services)",
        "referenceSectionId": "aws-amazon-web-services"
      },
      {
        "question": "Tình huống: Nhược điểm lớn của Jenkins là giao diện (UI) khá lỗi thời và việc cấu hình yêu cầu cài đặt, bảo trì server riêng. Nếu công ty muốn chuyển đổi sang một công cụ CI/CD hiện đại hơn, giao diện trực quan và không phải tự quản lý hạ tầng máy chủ, bạn nên đề xuất dùng công cụ nào? Phân tích ưu điểm của công cụ đó so với Jenkins.",
        "answer": "<p><strong>Đề xuất:</strong> Nên chuyển đổi sang các nền tảng CI/CD hiện đại được cung cấp dưới dạng dịch vụ đám mây (Managed Service) như <strong>GitHub Actions</strong> hoặc <strong>GitLab CI/CD</strong>.</p><p><strong>Ưu điểm vượt trội so với Jenkins:</strong></p><p><strong>1. Không cần quản lý hạ tầng (No Server Maintenance):</strong> Jenkins yêu cầu phải tự cài đặt trên một máy chủ riêng (như máy ảo EC2), tự cập nhật hệ điều hành, cài plugin, và tự lo bảo mật. Với GitHub Actions/GitLab CI, mọi thứ chạy trên máy chủ của nền tảng, bạn chỉ cần tập trung viết file cấu hình pipeline (bằng YAML).</p><p><strong>2. Giao diện (UI/UX) hiện đại:</strong> Jenkins có giao diện cũ kỹ từ nhiều năm trước. Các công cụ mới có giao diện rất trực quan, dễ dàng theo dõi trực tiếp luồng chạy của từng Job và xem log cập nhật theo thời gian thực rất mượt mà.</p><p><strong>3. Tích hợp sâu tự nhiên:</strong> Được gắn sẵn ngay bên trong nền tảng lưu trữ mã nguồn (GitHub/GitLab), giúp tự động kích hoạt tiến trình Build/Test ngay khi có code mới mà không cần phải thiết lập Webhook phức tạp như Jenkins.</p>",
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "⭐ Các nền tảng CI/CD hiện đại",
        "referenceSectionId": "các-nền-tảng-cicd-hiện-đại"
      },
      {
        "question": "Tình huống: Khi quyết định chọn công cụ CI/CD hiện đại cho dự án mới, giám đốc công nghệ phân vân giữa GitLab CI và GitHub Actions. Dưới góc độ một DevOps Engineer, bạn hãy phân tích khi nào nên xài GitLab CI và khi nào nên xài GitHub Actions?",
        "answer": "<p>Việc lựa chọn phụ thuộc lớn vào nhu cầu thực tế và quy mô kiểm soát của tổ chức:</p><p><strong>1. Khi nào nên dùng GitHub Actions?</strong></p><p>• <strong>Hệ sinh thái có sẵn trên GitHub:</strong> Khi công ty, dự án của bạn (đặc biệt là các dự án mã nguồn mở) đã và đang lưu trữ source code trên GitHub. Việc dùng GitHub Actions là lựa chọn tự nhiên và liền mạch nhất.</p><p>• <strong>Sử dụng Cộng đồng (Marketplace) khổng lồ:</strong> Khi bạn muốn tiết kiệm thời gian viết script bằng cách sử dụng lại hàng nghìn đoạn cấu hình 'Actions' đã được cộng đồng viết sẵn (ví dụ: action tự động deploy lên AWS, action tự động quét lỗi bảo mật SonarQube).</p><p><strong>2. Khi nào nên dùng GitLab CI?</strong></p><p>• <strong>Cần một giải pháp Toàn Diện (All-in-One):</strong> GitLab nổi tiếng vì cung cấp một hệ sinh thái DevOps từ A đến Z trong cùng một phần mềm duy nhất (từ quản lý code, bảng theo dõi tiến độ Jira, CI/CD, đến cả Container Registry lưu Docker Image), không cần cài thêm hàng tá công cụ phụ trợ khác.</p><p>• <strong>Yêu cầu bảo mật tối đa (Self-managed / On-Premises):</strong> Khi làm việc cho các ngân hàng, chính phủ yêu cầu bảo mật tuyệt đối. GitLab cho phép bạn tải mã nguồn của chính nó về và tự cài đặt toàn bộ nền tảng GitLab (cả tính năng CI/CD) trên cụm máy chủ nội bộ riêng của công ty, hoàn toàn cách ly với Internet bên ngoài.</p>",
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "⭐ Các nền tảng CI/CD hiện đại",
        "referenceSectionId": "các-nền-tảng-cicd-hiện-đại"
      }
    ]
  },
  "essay_1": {
    "title": "Tự Luận - Tổng Hợp Cơ Bản",
    "description": "Bộ đề tự luận gồm các câu hỏi hay gặp trong đề thi các năm trước.",
    "questions": [
      {
        "question": "Phân tích vòng đời phát triển phần mềm (SDLC) theo phương pháp Waterfall và Agile. Tại sao DevOps được xem là sự tiếp nối tất yếu của Agile?",
        "answer": "<p>• <strong>Waterfall</strong>: Tuyến tính, tuần tự, giai đoạn này xong mới tới giai đoạn kia. Nhược điểm: Phản hồi chậm, khó thay đổi yêu cầu.</p><p>• <strong>Agile</strong>: Lặp vòng (Iterative), phát triển từng phần nhỏ (Sprint), phản hồi nhanh, linh hoạt.</p><p>• <strong>DevOps tiếp nối Agile</strong>: Agile tập trung vào Dev (viết code nhanh, linh hoạt), nhưng khi Dev code xong thì Ops không thể theo kịp tốc độ triển khai. DevOps phá vỡ bức tường giữa Dev và Ops bằng tự động hóa (CI/CD), giúp phần mềm không chỉ code nhanh mà còn được release nhanh và an toàn.</p>"
      },
      {
        "question": "Trình bày sự khác biệt giữa Continuous Delivery và Continuous Deployment.",
        "answer": "<p>• <strong>Continuous Delivery (CD)</strong>: Mã nguồn sau khi build và test tự động sẽ luôn ở trạng thái sẵn sàng để đẩy lên Production. Nhưng bước đẩy (deploy) lên Production cuối cùng <strong>yêu cầu sự phê duyệt thủ công (Manual Approval)</strong>.</p><p>• <strong>Continuous Deployment</strong>: Tự động hóa hoàn toàn 100%. Nếu code pass mọi bài test, nó sẽ <strong>tự động chạy thẳng lên Production</strong> mà không cần con người can thiệp.</p>"
      },
      {
        "question": "Giải thích cơ chế hoạt động của Docker. Tại sao Docker nhẹ và khởi động nhanh hơn máy ảo (Virtual Machine)?",
        "answer": "<p>Cơ chế của Docker dựa trên Containerization ở mức Hệ điều hành (OS-level virtualization).</p><p>• Khác với VM phải ảo hóa toàn bộ phần cứng và cần một Guest OS riêng cồng kềnh.</p><p>• Docker sử dụng chung nhân (Kernel) của Host OS. Các container chỉ chứa ứng dụng và các thư viện/dependencies cần thiết, chạy như một tiến trình (process) cách ly thông qua namespace và cgroups của Linux.</p><p>• Nhờ không phải khởi động lại OS, container siêu nhẹ (vài MB) và khởi động tính bằng giây hoặc mili-giây.</p>"
      },
      {
        "question": "Kubernetes là gì? Tại sao hệ thống microservices quy mô lớn lại bắt buộc phải dùng Kubernetes thay vì chỉ dùng Docker thuần?",
        "answer": "<p>Kubernetes (K8s) là hệ thống điều phối container (Container Orchestration) mã nguồn mở.</p><p>Khi hệ thống lớn có hàng trăm/ngàn container, Docker thuần không thể quản lý nổi. K8s giải quyết các vấn đề:</p><p><strong>1. Tự động phục hồi (Self-healing)</strong>: Pod chết tự khởi động lại.</p><p><strong>2. Auto-scaling</strong>: Tự động tăng giảm số lượng container khi lượng truy cập thay đổi.</p><p><strong>3. Load Balancing & Service Discovery</strong>: Tự động cân bằng tải traffic.</p><p><strong>4. Zero-downtime Deployment</strong>: Cập nhật phiên bản mới không làm gián đoạn hệ thống (Rolling update).</p>"
      },
      {
        "question": "Infrastructure as Code (IaC) mang lại những lợi ích gì? Kể tên một công cụ IaC phổ biến.",
        "answer": "<p>IaC là quản lý và cung cấp cơ sở hạ tầng (server, network, db) thông qua các file code định dạng (như YAML, HCL, JSON) thay vì cấu hình thủ công bằng giao diện.</p><p><strong>Lợi ích:</strong></p><p><strong>1. Tự động hóa</strong>: Cài đặt hàng trăm server trong vài phút.</p><p><strong>2. Nhất quán (Consistency)</strong>: Tránh lỗi cấu hình sai do con người (Human error).</p><p><strong>3. Lưu trữ lịch sử (Version Control)</strong>: Code được đẩy lên Git, dễ dàng rollback nếu có lỗi.</p><p><strong>Công cụ phổ biến</strong>: Terraform, Ansible, AWS CloudFormation.</p>"
      }
    ]
  },
  "essay_exam_prev": {
    "title": "Đề Thi Kỳ Trước (Tham Khảo)",
    "description": "Đề ôn tập chính thức kỳ trước — 2 câu tự luận. Luyện trước để nắm format đề thi.",
    "icon": "📄",
    "questions": [
      {
        "question": "Tình trạng \"It works on my machine\" là một vấn đề phổ biến trong phát triển phần mềm.\n\na) Nêu và giải thích 3 nguyên nhân kỹ thuật dẫn đến sự khác biệt giữa môi trường Dev và môi trường Production.\n\nb) Đề xuất giải pháp để khắc phục vấn đề trên.",
        "answer": "<p><strong>a) 3 nguyên nhân kỹ thuật:</strong></p><p><strong>1. Khác biệt phiên bản phần mềm & dependencies:</strong> Dev dùng Node 18, Prod dùng Node 16 → lỗi syntax không tương thích. Hoặc thư viện khác version dẫn đến lỗi runtime.</p><p><strong>2. Khác biệt hệ điều hành & hạ tầng:</strong> Dev chạy Windows/macOS, Prod chạy Linux → file path khác nhau (\\\\ vs /), case-sensitivity, quyền truy cập file khác nhau.</p><p><strong>3. Khác biệt biến môi trường & cấu hình:</strong> Dev dùng database local + API keys test, Prod cần config riêng (SSL, cluster DB, secret keys). Thiếu biến môi trường → app crash.</p><br><p><strong>b) Giải pháp:</strong></p><p>• <strong>Docker (Containerization):</strong> Đóng gói app + toàn bộ dependencies vào container → môi trường nhất quán ở mọi stage.</p><p>• <strong>IaC (Terraform/Ansible):</strong> Định nghĩa hạ tầng bằng code → tái tạo môi trường giống nhau.</p><p>• <strong>CI/CD Pipeline:</strong> Tự động build → test → deploy, phát hiện lỗi sớm trước khi lên Prod.</p><p>• <strong>Quản lý cấu hình tập trung:</strong> Dùng .env files, Vault, AWS SSM để quản lý secrets.</p>",
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "⭐ Vấn đề \"It works on my machine\"",
        "referenceSectionId": "1-vấn-đề-it-works-on-my-machine"
      },
      {
        "question": "Trình bày về đồ án và đóng góp cá nhân của bạn trong dự án.",
        "answer": "<p><em>💡 Câu tự do — mỗi sinh viên trả lời theo đồ án của mình. Các ý nên có:</em></p><p>• Tên đồ án, mục tiêu, công nghệ sử dụng.</p><p>• Vai trò cá nhân trong nhóm.</p><p>• Các tác vụ DevOps đã thực hiện (VD: setup CI/CD pipeline, viết Dockerfile, deploy lên K8s, cấu hình monitoring...).</p><p>• Kết quả đạt được và bài học rút ra.</p>"
      }
    ]
  },
  "essay_docker_k8s": {
    "title": "Bộ Đề: Docker & Kubernetes",
    "description": "Câu hỏi tự luận về Container, Docker Compose và Kubernetes Orchestration.",
    "icon": "🐳",
    "questions": [
      {
        "question": "Giải thích cơ chế hoạt động của Docker. Tại sao Docker nhẹ và khởi động nhanh hơn Virtual Machine (VM)?",
        "answer": "<p><strong>Cơ chế:</strong> Docker dựa trên OS-level virtualization (Containerization). Container dùng chung Kernel của Host OS, chạy như tiến trình cách ly nhờ Linux <strong>namespace</strong> (cách ly PID, network) và <strong>cgroups</strong> (giới hạn CPU/RAM).</p><p><strong>Tại sao nhẹ hơn VM?</strong></p><p>• VM cần Guest OS riêng (cả GB) + Hypervisor → khởi động mất phút.</p><p>• Container chỉ chứa app + thư viện (vài MB) → khởi động mili-giây.</p><p>• Container chia sẻ Kernel → tiết kiệm tài nguyên, chạy được nhiều container hơn trên cùng 1 máy.</p>"
      },
      {
        "question": "Trình bày cách sử dụng Multi-stage Builds trong Dockerfile để tạo Image nhỏ gọn.",
        "answer": "<p><strong>Multi-stage builds</strong> = dùng nhiều lệnh <code>FROM</code> trong cùng 1 Dockerfile.</p><p>• <strong>Stage 1 (Builder):</strong> Cài build tools, biên dịch code.</p><p>• <strong>Stage 2 (Final):</strong> Chỉ <code>COPY --from=builder</code> file kết quả cần thiết.</p><p>→ Image cuối không chứa build tools → nhỏ gọn hơn nhiều lần.</p>"
      },
      {
        "question": "Trình bày kiến trúc Kubernetes Cluster: Control Plane vs Worker Node.",
        "answer": "<p><strong>Kubernetes (K8s)</strong> = hệ thống điều phối container mã nguồn mở.</p><br><p><strong>Control Plane (Master):</strong></p><p>• <strong>kube-apiserver:</strong> Cổng giao tiếp duy nhất, nhận mọi request từ kubectl.</p><p>• <strong>etcd:</strong> Database key-value lưu trạng thái cluster.</p><p>• <strong>kube-scheduler:</strong> Quyết định Pod chạy trên Node nào.</p><p>• <strong>controller-manager:</strong> Đảm bảo trạng thái thực tế = trạng thái mong muốn.</p><br><p><strong>Worker Node:</strong></p><p>• <strong>kubelet:</strong> Agent trên mỗi node, đảm bảo Pod hoạt động.</p><p>• <strong>kube-proxy:</strong> Xử lý network routing cho Service.</p><p>• <strong>Container Runtime:</strong> Chạy container thực tế (containerd).</p>"
      },
      {
        "question": "So sánh các loại Kubernetes Service: ClusterIP, NodePort, LoadBalancer.",
        "answer": "<p>• <strong>ClusterIP (mặc định):</strong> Tạo IP nội bộ, chỉ Pod trong cluster truy cập được. Dùng cho: backend ↔ database.</p><p>• <strong>NodePort:</strong> Mở port (30000-32767) trên mỗi Node. Truy cập từ ngoài qua NodeIP:Port. Dùng cho: dev/test.</p><p>• <strong>LoadBalancer:</strong> Tạo Cloud Load Balancer (AWS ELB / GCP LB). Truy cập qua IP public cố định. Dùng cho: production trên cloud.</p><br><p><strong>Tóm tắt:</strong> ClusterIP = nội bộ, NodePort = mở port thủ công, LoadBalancer = cloud tự cấp IP.</p>"
      }
    ]
  },
  "essay_cicd_gitops": {
    "title": "Bộ Đề: CI/CD & GitOps",
    "description": "Jenkins, GitHub Actions, ArgoCD và quy trình tự động hóa triển khai.",
    "icon": "🔄",
    "questions": [
      {
        "question": "Phân biệt Continuous Integration, Continuous Delivery và Continuous Deployment.",
        "answer": "<p>• <strong>CI (Continuous Integration):</strong> Merge code thường xuyên vào nhánh chính, tự động chạy build + test. → Phát hiện lỗi sớm.</p><p>• <strong>CD - Continuous Delivery:</strong> Code sau khi pass test luôn sẵn sàng deploy. Bước cuối lên Prod <strong>cần người duyệt</strong> (Manual Approval).</p><p>• <strong>CD - Continuous Deployment:</strong> Tự động 100%. Pass test → tự lên Prod, <strong>không cần ai duyệt</strong>.</p><br><p><strong>Khác biệt cốt lõi:</strong> Delivery = cần bấm nút duyệt, Deployment = hoàn toàn tự động.</p>"
      },
      {
        "question": "So sánh Jenkins và GitHub Actions. Khi nào nên dùng công cụ nào?",
        "answer": "<p><strong>Jenkins:</strong></p><p>• Self-hosted (phải tự quản lý server).</p><p>• Cấu hình bằng Jenkinsfile (Groovy). 1800+ plugins.</p><p>• Phù hợp: doanh nghiệp lớn, pipeline phức tạp, cần toàn quyền kiểm soát.</p><br><p><strong>GitHub Actions:</strong></p><p>• Cloud-hosted (GitHub lo server).</p><p>• Cấu hình bằng YAML trong .github/workflows/.</p><p>• Phù hợp: dự án trên GitHub, startup, open-source, setup nhanh.</p><br><p><strong>Kết luận:</strong> Jenkins = mạnh mẽ nhưng phải tự vận hành. GitHub Actions = tiện lợi, tích hợp sẵn với GitHub.</p>"
      },
      {
        "question": "GitOps là gì? Trình bày cơ chế hoạt động của ArgoCD.",
        "answer": "<p><strong>GitOps</strong> = phương pháp quản lý hạ tầng với Git là nguồn sự thật duy nhất (Single Source of Truth). Mọi thay đổi config đều commit lên Git.</p><br><p><strong>ArgoCD hoạt động (mô hình Pull):</strong></p><p>1. Developer push manifest YAML lên Git repo.</p><p>2. ArgoCD tự phát hiện thay đổi.</p><p>3. Application Controller so sánh trạng thái Git vs trạng thái thực tế trên K8s.</p><p>4. Nếu khác biệt (Out of Sync) → tự động Sync.</p><br><p><strong>Pull vs Push:</strong></p><p>• Push (Jenkins): CI tool gọi API vào K8s → phải mở port → kém bảo mật.</p><p>• Pull (ArgoCD): K8s agent tự gọi ra Git → không cần mở port → an toàn hơn.</p>"
      },
      {
        "question": "Trình bày cấu trúc file workflow của GitHub Actions.",
        "answer": "<p>File YAML nằm trong <code>.github/workflows/</code>. Các keyword chính:</p><br><p>• <strong>on:</strong> Sự kiện trigger (push, pull_request, schedule...).</p><p>• <strong>jobs:</strong> Nhóm các job — mặc định chạy song song. Dùng <code>needs</code> để chạy tuần tự.</p><p>• <strong>runs-on:</strong> Chọn runner (ubuntu-latest, windows, macos).</p><p>• <strong>steps:</strong> Các bước trong 1 job.</p><p>• <strong>uses:</strong> Gọi Action có sẵn từ Marketplace (VD: actions/checkout@v3).</p><p>• <strong>run:</strong> Chạy lệnh shell (VD: npm install, npm test).</p>"
      }
    ]
  },
  "essay_iac_monitoring": {
    "title": "Bộ Đề: IaC & Monitoring",
    "description": "Terraform, Ansible, Prometheus, Grafana — quản lý hạ tầng và giám sát.",
    "icon": "📊",
    "questions": [
      {
        "question": "IaC là gì? Trình bày quy trình Terraform: init → plan → apply → destroy.",
        "answer": "<p><strong>IaC (Infrastructure as Code)</strong> = quản lý hạ tầng (server, network, DB) bằng file code thay vì click chuột thủ công.</p><br><p><strong>Quy trình Terraform:</strong></p><p>1. <code>terraform init</code> → Tải provider plugins (AWS, Azure, GCP).</p><p>2. <code>terraform plan</code> → Xem trước những gì sẽ tạo/sửa/xóa (dry-run).</p><p>3. <code>terraform apply</code> → Thực thi tạo tài nguyên thật.</p><p>4. <code>terraform destroy</code> → Xóa toàn bộ tài nguyên.</p><br><p><strong>State File (.tfstate):</strong> Lưu mapping giữa code ↔ tài nguyên thực. Cần bảo mật (chứa secrets) → dùng Remote Backend (S3 + mã hóa KMS).</p>"
      },
      {
        "question": "So sánh Ansible và Terraform. Tại sao thường dùng cả hai?",
        "answer": "<p><strong>Terraform:</strong> Provisioning — tạo hạ tầng cloud (EC2, VPC, S3). Ngôn ngữ HCL. Agentless (gọi API).</p><p><strong>Ansible:</strong> Configuration Management — cài phần mềm, cấu hình server. Ngôn ngữ YAML. Agentless (SSH).</p><br><p><strong>Tại sao dùng cả hai?</strong></p><p>1. Terraform <strong>tạo server</strong> trên cloud.</p><p>2. Ansible <strong>cấu hình server</strong> đó (cài Docker, Nginx, deploy app).</p><p>→ Bổ sung nhau, tạo quy trình IaC hoàn chỉnh từ tạo hạ tầng → cấu hình → deploy.</p>"
      },
      {
        "question": "Prometheus thu thập metrics theo cơ chế nào? Vai trò của Exporter, Alertmanager, Grafana.",
        "answer": "<p>Prometheus dùng cơ chế <strong>Pull</strong>: chủ động gọi HTTP GET tới <code>/metrics</code> của target theo chu kỳ.</p><br><p>• <strong>Exporter:</strong> Bộ chuyển đổi metrics. Hệ thống không hỗ trợ sẵn (MySQL, Linux) → Exporter chuyển sang format Prometheus. VD: Node Exporter thu thập CPU/RAM.</p><p>• <strong>Alertmanager:</strong> Nhận alert rules từ Prometheus → gửi cảnh báo qua Slack/Email/PagerDuty.</p><p>• <strong>Grafana:</strong> Trực quan hóa dữ liệu bằng Dashboard (biểu đồ, gauge). Kết nối Prometheus làm data source.</p>"
      },
      {
        "question": "Giải thích tính Idempotence trong Ansible. Tại sao quan trọng?",
        "answer": "<p><strong>Idempotence (Lũy đẳng)</strong> = chạy playbook nhiều lần vẫn cho cùng kết quả, không gây tác dụng phụ.</p><br><p><strong>Ví dụ:</strong> Task cài Nginx — nếu Nginx đã có → Ansible bỏ qua, không cài lại. Trạng thái: <code>ok</code> thay vì <code>changed</code>.</p><br><p><strong>Tại sao quan trọng?</strong></p><p>• An toàn khi chạy lại: config không bị đè, service không restart vô cớ.</p><p>• Đảm bảo hệ thống luôn đúng trạng thái mong muốn (Desired State).</p><p>• Giảm rủi ro downtime trong production.</p>"
      }
    ]
  },
  "essay_cloud": {
    "title": "Bộ Đề: Cloud Computing (AWS & Azure)",
    "description": "Các dịch vụ AWS, Azure, kiến trúc VPC và mô hình Cloud.",
    "icon": "☁️",
    "questions": [
      {
        "question": "Phân biệt 3 mô hình dịch vụ Cloud: IaaS, PaaS, SaaS.",
        "answer": "<p>• <strong>IaaS (Infrastructure as a Service):</strong> Cung cấp hạ tầng ảo (VM, network, storage). User quản lý: OS, runtime, app, data. VD: AWS EC2, Azure VM.</p><p>• <strong>PaaS (Platform as a Service):</strong> Nền tảng có sẵn, dev chỉ cần ném code vào. User quản lý: app + data. VD: Heroku, AWS Elastic Beanstalk.</p><p>• <strong>SaaS (Software as a Service):</strong> Phần mềm hoàn chỉnh dùng qua web. User chỉ dùng, không quản lý gì. VD: Gmail, Office 365, Slack.</p><br><p><strong>Tóm tắt:</strong> IaaS = tự build từ đầu, PaaS = chỉ viết code, SaaS = chỉ xài.</p>"
      },
      {
        "question": "Trình bày kiến trúc mạng cơ bản trên AWS: VPC, Subnet, IGW, NAT, SG, NACL.",
        "answer": "<p>• <strong>VPC:</strong> Mạng ảo riêng biệt trên AWS. Có dải CIDR (VD: 10.0.0.0/16).</p><p>• <strong>Public Subnet:</strong> Có route tới Internet Gateway → EC2 truy cập được Internet. Đặt web server.</p><p>• <strong>Private Subnet:</strong> Không có route ra Internet trực tiếp. Đặt DB, backend. Ra ngoài qua NAT Gateway.</p><p>• <strong>Internet Gateway (IGW):</strong> Cổng kết nối VPC ↔ Internet.</p><p>• <strong>NAT Gateway:</strong> Cho Private Subnet gọi ra ngoài (download package) nhưng ngoài không gọi vào được.</p><p>• <strong>Security Group:</strong> Firewall mức Instance. Chỉ có Allow rules. Stateful.</p><p>• <strong>NACL:</strong> Firewall mức Subnet. Có cả Allow + Deny rules. Stateless.</p>"
      },
      {
        "question": "Azure DevOps gồm những dịch vụ gì? Nêu chức năng từng dịch vụ.",
        "answer": "<p>Azure DevOps là bộ công cụ cho toàn bộ vòng đời phần mềm:</p><br><p>• <strong>Azure Boards:</strong> Quản lý dự án Agile (Kanban, Sprint, Backlog). ≈ Jira.</p><p>• <strong>Azure Repos:</strong> Lưu trữ mã nguồn, hỗ trợ cả Git và TFVC. ≈ GitHub.</p><p>• <strong>Azure Pipelines:</strong> CI/CD tự động (build, test, deploy). ≈ Jenkins, GitHub Actions.</p><p>• <strong>Azure Test Plans:</strong> Quản lý test cases, chạy test thủ công/tự động. ≈ TestRail.</p><p>• <strong>Azure Artifacts:</strong> Host packages nội bộ (NuGet, npm, Maven). ≈ Nexus.</p>"
      }
    ]
  },
  "essay_on_tap_6": {
    "title": "Tự Luận - Đề Ôn Tập Số 06",
    "description": "2 Câu tự luận dựa trên cấu trúc đề thi thực tế.",
    "questions": [
      {
        "question": "Trong quy trình CI/CD sử dụng Jenkins và Docker, hãy giải thích vai trò của Docker Image Registry (ví dụ: Docker Hub) và tại sao nó lại cần thiết trong bước Deploy lên môi trường Production (hoặc Kubernetes).",
        "answer": "<h3>1. Vai trò của Docker Image Registry:</h3><ul><li><b>Nơi lưu trữ trung tâm:</b> Đóng vai trò như một kho (kho lưu trữ) tập trung để lưu trữ và phân phối các bản build (Docker Image) đã được đóng gói thành công ở giai đoạn Build/CI.</li><li><b>Quản lý phiên bản (Versioning/Tagging):</b> Cho phép đánh dấu các phiên bản ứng dụng (ví dụ: v1.0, v1.1) giúp dễ dàng theo dõi, nâng cấp hoặc rollback.</li></ul><h3>2. Tại sao cần thiết cho bước Deploy (Production/Kubernetes):</h3><ul><li><b>Cầu nối giữa CI và CD:</b> Jenkins sau khi build xong Image sẽ push lên Registry. Sau đó, máy chủ Production hoặc cụm Kubernetes sẽ tự động pull Image từ Registry về để chạy. Máy chủ đích không cần tự build code.</li><li><b>Tính bất biến (Immutability):</b> Image tải từ Registry đảm bảo môi trường và code y hệt lúc được test, giải quyết triệt để vấn đề 'It works on my machine'.</li><li><b>Tính sẵn sàng và Mở rộng:</b> Kubernetes có thể dễ dàng scale (nhân bản) ứng dụng lên nhiều Node bằng cách cho các Node tải cùng một Image từ Registry nhanh chóng.</li></ul>",
        "referenceFile": "03_Docker_va_Docker_Swarm.md",
        "referenceSection": "Docker Registry",
        "referenceSectionId": "docker-registry"
      },
      {
        "question": "Trong đồ án môn học, team bạn đã sử dụng những công cụ DevOps nào? Trình bày ngắn gọn vai trò của từng công cụ và đóng góp của bạn trong việc thiết lập chúng.",
        "answer": "<i>Gợi ý trả lời (Sinh viên tự tùy chỉnh theo đồ án thực tế của nhóm):</i><br><br><b>1. Công cụ đã sử dụng và Vai trò:</b><ul><li><b>Git/GitHub:</b> Quản lý mã nguồn, version control, làm việc nhóm và lưu trữ codebase.</li><li><b>Docker:</b> Đóng gói ứng dụng (Frontend, Backend) thành container để đảm bảo chạy nhất quán trên mọi môi trường.</li><li><b>Jenkins (hoặc GitHub Actions):</b> Tự động hóa quy trình CI/CD: Tự động chạy test, build Docker Image và push lên Docker Hub khi có commit mới.</li><li><b>Kubernetes / Docker Swarm (hoặc Ansible/Terraform):</b> Triển khai ứng dụng tự động, quản lý cấu hình và giám sát trạng thái container.</li></ul><b>2. Đóng góp cá nhân (Ví dụ):</b><ul><li>Thiết lập và viết file <code>Dockerfile</code> tối ưu cho backend Node.js (Multi-stage build).</li><li>Cấu hình Jenkins Pipeline (<code>Jenkinsfile</code>) để liên kết GitHub webhook.</li><li>Viết các file YAML Kubernetes (Deployment, Service) để tự động hóa việc deploy.</li></ul>"
      }
    ]
  },
  "essay_on_tap_7": {
    "title": "Tự Luận - Đề Ôn Tập Số 07",
    "description": "2 Câu tự luận nâng cao, đào sâu kỹ năng xử lý tình huống.",
    "questions": [
      {
        "question": "So sánh sự khác biệt giữa hai đối tượng Deployment và StatefulSet trong Kubernetes. Khi nào bạn bắt buộc phải sử dụng StatefulSet thay vì Deployment?",
        "answer": "<h3>1. So sánh sự khác biệt cơ bản:</h3><ul><li><b>Deployment:</b> Dùng cho các ứng dụng Stateless (không trạng thái) như Web Frontend, REST API. Các Pod được sinh ra là hoàn toàn giống nhau, ngẫu nhiên và có thể dễ dàng xóa đi tạo lại ở node khác mà không lo mất dữ liệu. Tên Pod được sinh ngẫu nhiên.</li><li><b>StatefulSet:</b> Dùng cho các ứng dụng Stateful (có trạng thái) cần lưu trữ dữ liệu liên tục như Database (MySQL, MongoDB), Message Broker (Kafka). Các Pod được sinh ra có định danh cố định (vd: db-0, db-1) và thứ tự khởi động/xóa rất chặt chẽ.</li></ul><h3>2. Khi nào bắt buộc dùng StatefulSet:</h3><ul><li>Khi ứng dụng yêu cầu gắn liền với <b>Persistent Storage</b> (Ổ cứng cố định) và dữ liệu phải đi theo đúng Pod đó kể cả khi Pod bị khởi động lại.</li><li>Khi hệ thống tạo cụm (Cluster) yêu cầu định danh mạng ổn định, ví dụ như mô hình Primary-Replica, Pod phụ phải biết chính xác hostname của Pod chính để đồng bộ dữ liệu.</li></ul>",
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "So sánh các Resource",
        "referenceSectionId": "so-sánh-các-resource"
      },
      {
        "question": "Quá trình xây dựng CI/CD Pipeline thường gặp phải những điểm thắt nút (bottleneck) nào gây chậm trễ thời gian build? Đề xuất ít nhất 2 cách tối ưu để giải quyết.",
        "answer": "<i>Gợi ý trả lời thực tế từ đồ án:</i><br><br><b>1. Những điểm nghẽn (bottleneck) thường gặp:</b><ul><li><b>Build Docker Image quá lâu:</b> Do tải lại toàn bộ dependencies (như <code>node_modules</code>) mỗi lần chạy, kích thước image nền (Base image) quá nặng.</li><li><b>Test suite chậm:</b> Các bài test chạy tuần tự tốn hàng chục phút.</li><li><b>Dung lượng máy chủ CI (Jenkins) bị đầy:</b> Do lưu trữ quá nhiều artifact cũ và docker image thừa.</li></ul><b>2. Đề xuất cách tối ưu:</b><ul><li><b>Áp dụng Docker Multi-stage Build và Caching:</b> Tách bước Build và Run ra riêng, chỉ copy file biên dịch cuối cùng sang Image siêu nhẹ (như Alpine). Lợi dụng bộ nhớ đệm (Cache layer) của Docker bằng cách không thay đổi các file cấu hình như package.json nếu không cần thiết.</li><li><b>Chạy Test song song (Parallel execution):</b> Tận dụng Jenkins Pipeline chia các tác vụ test độc lập chạy trên nhiều Node/Agent cùng một lúc.</li><li><b>Tự động dọn rác (Garbage Collection):</b> Thêm bước <code>post</code> trong Pipeline để xóa các ảnh Docker cũ sau khi push thành công.</li></ul>",
        "referenceFile": "05_Jenkins_CICD.md",
        "referenceSection": "Best Practices",
        "referenceSectionId": "best-practices"
      }
    ]
  },
  "essay_on_tap_8": {
    "title": "Tự Luận - Đề Ôn Tập Số 08",
    "description": "2 Câu tự luận nâng cao (Kiểm tra kỹ năng Troubleshooting).",
    "questions": [
      {
        "question": "Trong Kubernetes, khi bạn kiểm tra lệnh `kubectl get pods` và phát hiện một Pod ở trạng thái `CrashLoopBackOff`. Hãy trình bày nguyên nhân phổ biến và cách tiếp cận từng bước (các câu lệnh) để bạn tìm ra lỗi.",
        "answer": "<h3>1. Nguyên nhân phổ biến:</h3><ul><li>Ứng dụng bên trong container khởi động gặp lỗi (thiếu biến môi trường, kết nối Database bị sai thông tin, lỗi cú pháp code).</li><li>Container chạy xong tác vụ và thoát ngay lập tức (Exit Code khác 0).</li><li>Cấu hình Liveness/Readiness Probe quá khắt khe khiến K8s hiểu lầm ứng dụng bị treo và liên tục kill nó.</li><li>Lỗi thiếu tài nguyên (Out Of Memory - OOMKilled) khiến node ép đóng container.</li></ul><h3>2. Cách tiếp cận Troubleshooting:</h3><ul><li><b>Bước 1:</b> Chạy <code>kubectl describe pod &lt;tên_pod&gt;</code> và đọc mục <b>Events</b> ở cuối để xem K8s báo lỗi gì (VD: FailedScheduling, OOMKilled, PullImageError).</li><li><b>Bước 2:</b> Chạy <code>kubectl logs &lt;tên_pod&gt;</code> (hoặc thêm cờ <code>--previous</code> nếu pod đã khởi động lại) để đọc log trực tiếp từ phần mềm in ra.</li><li><b>Bước 3:</b> Nếu cần vào tận nơi, chạy <code>kubectl exec -it &lt;tên_pod&gt; -- /bin/sh</code> để chui vào trong container kiểm tra file cấu hình (nếu container đang ráng sống được vài giây).</li></ul>",
        "referenceFile": "04_Kubernetes.md",
        "referenceSection": "Troubleshooting Cơ Bản",
        "referenceSectionId": "troubleshooting-cơ-bản"
      },
      {
        "question": "Giải thích khái niệm 'Single Source of Truth' trong mô hình quản lý hạ tầng GitOps. Nếu một quản trị viên tự ý sửa port của ứng dụng trực tiếp bằng giao diện Web UI của Kubernetes, điều gì sẽ xảy ra trong hệ thống GitOps (như ArgoCD)?",
        "answer": "<h3>1. Khái niệm 'Single Source of Truth':</h3><p>Trong GitOps, Git Repository là nguồn chân lý duy nhất và tối cao. Mọi trạng thái mong muốn của ứng dụng, cấu hình mạng, tài nguyên hệ thống bắt buộc phải được khai báo bằng code (YAML) và push lên Git. Các thao tác trực tiếp bằng tay đều được coi là hành vi phá hoại tính nhất quán.</p><h3>2. Điều gì sẽ xảy ra khi sửa trực tiếp trên Web UI K8s:</h3><ul><li>ArgoCD liên tục quét trạng thái thực tế của K8s. Nó sẽ phát hiện ra port hiện tại (do Admin mới đổi tay) <b>KHÔNG KHỚP</b> với cấu hình port trong Git.</li><li>Trạng thái đồng bộ (Sync Status) của ứng dụng lập tức chuyển sang màu vàng: <code>OutOfSync</code> (Lệch pha).</li><li><b>Nếu bật chế độ Auto-Sync (Kèm Self-Heal):</b> ArgoCD sẽ lập tức khôi phục (Rollback) lại cài đặt Port trong K8s về đúng giá trị ghi trên Git. Hành động đổi tay của Admin bị ghi đè không thương tiếc, hệ thống duy trì được tính ổn định.</li><li><b>Nếu tắt chế độ Auto-Sync:</b> ArgoCD chỉ cảnh báo báo động đỏ trên giao diện để team biết có người vừa can thiệp trái phép, và chờ lệnh thủ công để quyết định ghi đè lại hay không.</li></ul>",
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Triết lý GitOps",
        "referenceSectionId": "triết-lý-gitops"
      }
    ]
  },
  "essay_on_tap_9": {
    "title": "Tự Luận - Đề Ôn Tập Số 09",
    "description": "2 Câu hỏi mở rộng (Tập trung vào giải pháp Cloud & CI/CD).",
    "questions": [
      {
        "question": "Trình bày tình huống thực tế: Bạn làm việc cho một trang báo mạng. Bình thường lượng truy cập rất thấp, nhưng khi có sự kiện (như Đội tuyển Việt Nam vô địch), người dùng truy cập tăng đột biến gấp 50 lần trong vài giờ. Giải thích cách bạn sử dụng 3 dịch vụ của đám mây AWS (Cloud Computing) để tự động chống sập trang web và tối ưu chi phí.",
        "answer": "<h3>1. Ứng dụng EC2 Auto Scaling:</h3><p>Tự động hóa khả năng <b>Elasticity (Độ co giãn)</b>. Thiết lập quy tắc: Nếu CPU của các máy chủ tăng vượt ngưỡng 80%, hệ thống tự động sinh thêm máy ảo (EC2) mới trong vòng vài phút. Khi sự kiện kết thúc, CPU giảm, hệ thống tự động tắt và xóa các máy dư thừa để tránh trả phí oan.</p><h3>2. Ứng dụng Elastic Load Balancer (ELB):</h3><p>Bộ cân bằng tải hoạt động ở phía trước. Khi Auto Scaling sinh ra thêm 5 máy mới, ELB sẽ tự động nhận diện và phân chia lượng người hâm mộ truy cập đều đặn cho cả 5 máy mới này, đảm bảo không có máy nào bị quá tải cục bộ gây treo trang báo.</p><h3>3. Ứng dụng Amazon S3 và CloudFront:</h3><p>Tách các file nặng (Video bàn thắng, Hình ảnh HD) đem lưu trên S3 và kết hợp bộ nhớ đệm toàn cầu CloudFront (CDN). Nhờ đó, người dùng tải ảnh từ bộ nhớ đệm biên gần nhất, máy chủ EC2 chỉ tập trung xử lý logic truy vấn bài viết, giảm 80% áp lực băng thông vào trung tâm.</p>",
        "referenceFile": "12_Cloud_AWS_Azure.md",
        "referenceSection": "Cloud Computing cơ bản & Compute",
        "referenceSectionId": "cloud-computing-cơ-bản"
      },
      {
        "question": "Giải thích chi tiết sự khác biệt lớn nhất về vòng đời (Lifecycle) giữa môi trường truyền thống (Deploy code trực tiếp lên máy ảo thủ công) và môi trường hiện đại áp dụng nguyên lý 'Bất biến' (Immutable Infrastructure) thông qua Docker/Kubernetes.",
        "answer": "<h3>1. Môi trường Truyền thống (Mutable Infrastructure):</h3><ul><li><b>Cách làm:</b> Quản trị viên SSH vào 1 con server đã chạy 3 năm, gõ lệnh <code>git pull</code> lấy code mới, sau đó cài thêm thư viện npm mới đè lên thư viện cũ.</li><li><b>Hệ quả:</b> Máy chủ biến đổi liên tục (Mutable). Sau 1 thời gian, cấu hình máy bị rác, tồn đọng file cũ. Nếu máy này sập, rất khó cấu hình lại một máy mới giống hệt 100% vì không nhớ được quá trình cài đặt 3 năm qua gồm những lệnh gì. Gọi là hiện tượng 'Configuration Drift'.</li></ul><h3>2. Môi trường Hiện đại (Immutable Infrastructure - Bất biến):</h3><ul><li><b>Cách làm:</b> Khi có tính năng mới, hệ thống CI/CD Build một hình ảnh (Docker Image) mới hoàn toàn tinh khôi chứa OS + App. Kubernetes sẽ xóa bỏ ngay lập tức Container cũ (Vứt bỏ) và khởi động Container từ Image mới này lên.</li><li><b>Hệ quả:</b> Không ai được phép SSH vào sửa code trực tiếp trên Production (Bất biến). Nếu muốn sửa, phải đi qua chu trình Build Image lại từ đầu. Đảm bảo tính minh bạch, sạch sẽ, sạch rác hệ thống, sửa lỗi thần tốc chỉ bằng cách Rollback về Image ID cũ.</li></ul>",
        "referenceFile": "01_DevOps_Introduction.md",
        "referenceSection": "Đặc tính Container (Immutability)",
        "referenceSectionId": "so-sánh-vm-và-container"
      }
    ]
  },
  "essay_on_tap_10": {
    "title": "Tự Luận - Đề Ôn Tập Số 10",
    "description": "Câu hỏi thực hành tình huống nâng cao tổng hợp 10 Đề.",
    "questions": [
      {
        "question": "Mô tả toàn bộ luồng quy trình CI/CD hoàn chỉnh (từ khi Developer gõ lệnh `git push` cho đến khi ứng dụng chạy trên cụm Kubernetes) kết hợp giữa GitHub Actions, Docker Registry và ArgoCD.",
        "answer": "<h3>Bước 1: Continuous Integration (CI) qua GitHub Actions</h3><p>Dev đẩy code lên nhánh `main`. Github Actions trigger tự động chạy Unit Test. Nếu Test qua, Actions dùng Docker để Build một Image mới, gắn Tag (ví dụ v1.2), rồi đẩy (Push) Image này lên Docker Registry (như DockerHub hoặc Amazon ECR).</p><h3>Bước 2: Cập nhật Cấu hình (Config Update)</h3><p>Cũng trong luồng Github Actions đó, nó sẽ tự động chạy một lệnh để sửa file `deployment.yaml` bên trong kho chứa cấu hình (Config Repo). Nó đổi từ dòng <code>image: myapp:v1.1</code> thành <code>image: myapp:v1.2</code>, sau đó tự động tạo commit báo hiệu bản cập nhật mới.</p><h3>Bước 3: Continuous Deployment (CD) qua ArgoCD</h3><p>ArgoCD đang đứng bên trong cụm Kubernetes, liên tục giám sát cái Config Repo kia. Nó phát hiện file `deployment.yaml` vừa có bản v1.2 mới. Nó lập tức lấy file về, ra lệnh cho Kubernetes tải Image v1.2 từ Docker Registry về, thay thế các Pod cũ và hoàn thành quy trình không chạm (Zero-touch deployment).</p>",
        "referenceFile": "09_ArgoCD_GitOps.md",
        "referenceSection": "Kiến trúc GitOps với ArgoCD",
        "referenceSectionId": "gitops-với-kubernetes"
      }
    ]
  }
};
