const fs = require('fs');
const path = require('path');

const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';
let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

quizSets['on_tap_7'] = {
  title: "Bộ Đề Tổng Hợp 07 (Thực Chiến)",
  description: "35 Câu trắc nghiệm thực chiến đi sâu vào cấu hình và troubleshooting.",
  questions: [
    {
      question: "Trong Git, lệnh nào giúp bạn xem lại toàn bộ lịch sử commit, bao gồm cả những commit đã bị xóa hoặc rebase?",
      options: ["git log", "git reflog", "git history", "git status"],
      correct: 1,
      explanation: "Lệnh `git reflog` theo dõi mọi thao tác thay đổi con trỏ HEAD, giúp bạn khôi phục lại các commit tưởng chừng như đã mất.",
      wrongExplanations: [
        "`git log` chỉ hiển thị lịch sử commit trên nhánh hiện tại, không thấy được commit bị ẩn/xóa.",
        "",
        "`git history` không phải là lệnh hợp chuẩn của Git.",
        "`git status` dùng để xem trạng thái của thư mục làm việc, không hiển thị lịch sử commit."
      ],
      referenceFile: "02_Git_GitHub.md",
      referenceSection: "Khôi phục dữ liệu",
      referenceSectionId: "khôi-phục-dữ-liệu"
    },
    {
      question: "Nếu bạn lỡ commit một file nhạy cảm và muốn gỡ nó ra khỏi commit cuối cùng nhưng KHÔNG làm mất thay đổi trong working directory, bạn dùng lệnh nào?",
      options: ["git reset --hard HEAD~1", "git revert HEAD", "git rm --cached <file>", "git reset --soft HEAD~1"],
      correct: 3,
      explanation: "Lệnh `git reset --soft HEAD~1` đưa trạng thái repository lùi lại một commit, nhưng giữ nguyên toàn bộ file đã sửa trong thư mục làm việc để bạn điều chỉnh lại.",
      wrongExplanations: [
        "`git reset --hard` sẽ xóa sạch hoàn toàn cả commit lẫn mọi thay đổi trong thư mục làm việc.",
        "`git revert` tạo ra một commit mới đảo ngược lại commit cũ, file nhạy cảm vẫn còn trong lịch sử.",
        "`git rm --cached` gỡ file khỏi Staging Area nhưng không lùi commit cuối cùng lại.",
        ""
      ],
      referenceFile: "02_Git_GitHub.md",
      referenceSection: "Các lệnh nâng cao",
      referenceSectionId: "các-lệnh-nâng-cao"
    },
    {
      question: "Trong Terraform, biến cục bộ (Local Values) được sử dụng để làm gì?",
      options: [
        "Nhận đầu vào từ người dùng khi chạy lệnh",
        "Gán tên các giá trị cấu hình tĩnh lặp đi lặp lại",
        "Xuất giá trị sau khi tài nguyên được tạo xong",
        "Kết nối với hệ thống quản lý biến của Cloud"
      ],
      correct: 1,
      explanation: "Khối `locals` trong Terraform dùng để tính toán hoặc khai báo các giá trị dùng chung nhiều lần trong nội bộ module, giúp code gọn và dễ bảo trì.",
      wrongExplanations: [
        "Nhận đầu vào là chức năng của `variable` (Input Variables).",
        "",
        "Xuất giá trị là chức năng của `output` (Output Values).",
        "Terraform tự kết nối hệ thống bằng Provider, không qua Local Values."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Variables & Outputs",
      referenceSectionId: "variables--outputs"
    },
    {
      question: "Để lưu trữ trạng thái của Terraform (tfstate file) trên một môi trường an toàn dùng chung cho cả team, phương pháp nào là chuẩn nhất?",
      options: [
        "Lưu file tfstate vào trong kho chứa Git",
        "Sử dụng Remote Backend như Amazon S3",
        "Lưu cục bộ trên máy của trưởng nhóm",
        "Sử dụng Docker Volume để lưu trữ"
      ],
      correct: 1,
      explanation: "Remote Backend (như AWS S3 + DynamoDB để lock, hoặc Terraform Cloud) đảm bảo tính nhất quán của trạng thái, tránh xung đột khi nhiều người cùng chạy Terraform.",
      wrongExplanations: [
        "Lưu `tfstate` vào Git rất rủi ro vì file này có thể chứa thông tin nhạy cảm (như mật khẩu dạng plain text).",
        "",
        "Lưu trên máy trưởng nhóm làm mất tính cộng tác, người khác không thể deploy.",
        "Docker Volume thường dùng cho ứng dụng, không dùng làm nơi lưu Terraform State cho team."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Terraform State",
      referenceSectionId: "terraform-state"
    },
    {
      question: "Khối (block) `data` trong Terraform dùng với mục đích gì?",
      options: [
        "Tạo một tài nguyên mới trên Cloud",
        "Lấy thông tin của tài nguyên đã tồn tại trên Cloud",
        "Khai báo các biến môi trường cho hệ thống",
        "Xóa một tài nguyên cụ thể khỏi trạng thái"
      ],
      correct: 1,
      explanation: "Data source (`data`) cho phép Terraform truy vấn (đọc) các thông tin từ hạ tầng đã có sẵn mà không phải do chính Terraform tạo ra (ví dụ: lấy ID của một VPC có sẵn).",
      wrongExplanations: [
        "Tạo tài nguyên mới sử dụng khối `resource`.",
        "",
        "Khai báo biến sử dụng khối `variable`.",
        "Xóa tài nguyên khỏi state dùng lệnh `terraform state rm`."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Data Sources",
      referenceSectionId: "data-sources"
    },
    {
      question: "Lệnh `terraform apply -auto-approve` mang ý nghĩa gì?",
      options: [
        "Tự động phê duyệt và thực thi thay đổi hạ tầng",
        "Tự động sửa các lỗi cú pháp trong mã nguồn",
        "Tự động tạo kế hoạch thực thi để xem trước",
        "Tự động lưu trạng thái hạ tầng hiện tại"
      ],
      correct: 0,
      explanation: "Cờ `-auto-approve` bỏ qua bước xác nhận (prompt hỏi Yes/No), ngay lập tức áp dụng mọi thay đổi vào hạ tầng. Thường được dùng trong các CI/CD Pipelines tự động.",
      wrongExplanations: [
        "",
        "Tự động sửa lỗi cú pháp dùng lệnh `terraform fmt`.",
        "Tự động tạo kế hoạch xem trước dùng lệnh `terraform plan`.",
        "Trạng thái hạ tầng được tự động lưu sau mỗi lần apply thành công, không dùng cờ này."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Các lệnh cơ bản",
      referenceSectionId: "các-lệnh-cơ-bản"
    },
    {
      question: "Trong Jenkins Pipeline, khối `post` dùng để làm gì?",
      options: [
        "Định nghĩa các biến môi trường toàn cục",
        "Thực thi hành động sau khi các stage kết thúc",
        "Khai báo các công cụ cần cài đặt trước",
        "Gọi webhook từ Git Repository"
      ],
      correct: 1,
      explanation: "Khối `post` luôn được chạy ở cuối Pipeline hoặc cuối một Stage, dùng để dọn dẹp hoặc gửi thông báo (email, slack) tùy thuộc vào kết quả (success, failure).",
      wrongExplanations: [
        "Định nghĩa biến toàn cục dùng khối `environment`.",
        "",
        "Khai báo công cụ dùng khối `tools`.",
        "Gọi webhook là cơ chế trigger bên ngoài, không khai báo trong `post`."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Jenkins Pipeline Cấu trúc",
      referenceSectionId: "jenkins-pipeline-cấu-trúc"
    },
    {
      question: "Tại sao nên sử dụng Jenkins Agent (Node) thay vì chạy Job trực tiếp trên Jenkins Controller?",
      options: [
        "Vì Controller không hỗ trợ chạy Pipeline",
        "Phân tán tải, bảo mật và đa dạng môi trường",
        "Vì Agent lưu trữ dữ liệu build lâu hơn",
        "Tăng tốc độ truy cập giao diện Jenkins"
      ],
      correct: 1,
      explanation: "Chạy job trên Agent giúp giảm tải cho Controller, cách ly rủi ro bảo mật và cho phép cài đặt các môi trường khác nhau (Linux, Windows) cho các yêu cầu build khác nhau.",
      wrongExplanations: [
        "Controller vẫn có thể chạy job nếu được phép (có executor).",
        "",
        "Agent không quyết định thời gian lưu trữ dữ liệu, do Controller quản lý.",
        "Giao diện Jenkins phụ thuộc vào tài nguyên của Controller, không liên quan đến việc chạy job ở đâu."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Kiến trúc Jenkins",
      referenceSectionId: "kiến-trúc-jenkins"
    },
    {
      question: "Đâu là một ví dụ đúng về cú pháp Pipeline Khai báo (Declarative Pipeline) trong Jenkins?",
      options: [
        "node { stage('Build') { sh 'make' } }",
        "pipeline { agent any; stages { stage('Build') { steps { sh 'make' } } } }",
        "def build() { sh 'make' }",
        "task('Build') { execute('make') }"
      ],
      correct: 1,
      explanation: "Declarative Pipeline có cấu trúc nghiêm ngặt và bắt buộc bắt đầu bằng khối `pipeline { }`, bên trong có `agent`, `stages`, `stage` và `steps`.",
      wrongExplanations: [
        "Bắt đầu bằng `node { }` là cú pháp của Scripted Pipeline.",
        "",
        "Đây chỉ là một hàm Groovy thông thường.",
        "Cú pháp này không hợp lệ trong hệ sinh thái Jenkins."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Jenkins Pipeline",
      referenceSectionId: "jenkins-pipeline"
    },
    {
      question: "Plugin 'Blue Ocean' của Jenkins mang lại lợi ích gì nổi bật nhất?",
      options: [
        "Tăng cường khả năng bảo mật cho Jenkins",
        "Hỗ trợ kết nối trực tiếp với Kubernetes",
        "Cung cấp giao diện hiện đại và trực quan hóa Pipeline",
        "Tự động viết code Pipeline thay cho Dev"
      ],
      correct: 2,
      explanation: "Blue Ocean là một bộ giao diện (UI) thế hệ mới của Jenkins, giúp việc theo dõi, gỡ lỗi và quản lý Pipeline trở nên trực quan và thân thiện với người dùng hơn.",
      wrongExplanations: [
        "Blue Ocean không can thiệp sâu vào cấu hình bảo mật cốt lõi.",
        "Kết nối Kubernetes dùng Kubernetes Plugin.",
        "",
        "Blue Ocean có trình tạo Pipeline UI nhưng không tự động viết code từ số không."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Các Plugin quan trọng",
      referenceSectionId: "các-plugin-quan-trọng"
    },
    {
      question: "Dịch vụ AWS Identity and Access Management (IAM) dùng để quản lý gì?",
      options: [
        "Quản lý lưu lượng mạng giữa các dịch vụ",
        "Quản lý mã hóa dữ liệu trên S3",
        "Quản lý định danh và quyền truy cập vào tài nguyên AWS",
        "Quản lý chi phí hàng tháng của tài khoản"
      ],
      correct: 2,
      explanation: "IAM cho phép tạo tài khoản (User, Group, Role) và cấp quyền (Policies) chi tiết, xác định ai được phép thực hiện hành động gì trên tài nguyên nào trong AWS.",
      wrongExplanations: [
        "Quản lý mạng thuộc về VPC và Security Groups.",
        "Mã hóa dữ liệu S3 là tính năng của KMS và S3 Encryption.",
        "",
        "Quản lý chi phí thuộc về AWS Cost Explorer và Billing."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "AWS Security",
      referenceSectionId: "aws-security"
    },
    {
      question: "Khái niệm 'Availability Zone' (AZ) trong AWS hoặc Azure dùng để chỉ điều gì?",
      options: [
        "Trung tâm dữ liệu cách ly vật lý trong cùng một vùng",
        "Toàn bộ tài nguyên Cloud thuộc một quốc gia",
        "Nhóm các mạng nội bộ ảo trong cùng một tài khoản",
        "Một máy chủ vật lý duy nhất trong trung tâm dữ liệu"
      ],
      correct: 0,
      explanation: "Mỗi Region (Vùng) bao gồm nhiều AZ. Mỗi AZ là một hoặc nhiều Data Center tách biệt hoàn toàn về điện, mạng và làm mát để tăng khả năng chịu lỗi.",
      wrongExplanations: [
        "",
        "Toàn bộ tài nguyên một quốc gia/khu vực lớn gọi chung là Region.",
        "Mạng nội bộ ảo là Virtual Private Cloud (VPC).",
        "AZ bao gồm hàng ngàn máy chủ vật lý, không phải một máy duy nhất."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "Hạ tầng toàn cầu",
      referenceSectionId: "hạ-tầng-toàn-cầu"
    },
    {
      question: "Để triển khai ứng dụng dạng Web App lên Azure mà không cần bận tâm đến việc quản lý máy ảo (hạ tầng), bạn dùng dịch vụ nào?",
      options: ["Azure Virtual Machines", "Azure App Service", "Azure Blob Storage", "Azure SQL Database"],
      correct: 1,
      explanation: "Azure App Service là dịch vụ PaaS (Platform as a Service) cung cấp môi trường hoàn chỉnh để host ứng dụng Web, REST API, giúp Dev tập trung vào code thay vì hạ tầng.",
      wrongExplanations: [
        "Azure Virtual Machines là dịch vụ IaaS, yêu cầu bạn tự cài đặt OS và ứng dụng web.",
        "",
        "Blob Storage chỉ dùng để lưu trữ file tĩnh (hình ảnh, video).",
        "SQL Database chuyên dùng để lưu trữ dữ liệu có cấu trúc."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "Azure Services",
      referenceSectionId: "azure-services"
    },
    {
      question: "Dịch vụ AWS Lambda thuộc mô hình điện toán nào?",
      options: ["Infrastructure as a Service", "Platform as a Service", "Serverless Computing", "Container as a Service"],
      correct: 2,
      explanation: "AWS Lambda là kiến trúc Serverless (hoặc FaaS - Function as a Service). Bạn chỉ viết code hàm xử lý, AWS tự động chạy và tính tiền theo từng mili-giây hoạt động.",
      wrongExplanations: [
        "IaaS cung cấp hạ tầng máy chủ thô (như EC2).",
        "PaaS cung cấp môi trường ứng dụng đầy đủ (như Elastic Beanstalk).",
        "",
        "CaaS cung cấp quản lý container (như ECS, EKS)."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "AWS Serverless",
      referenceSectionId: "aws-serverless"
    },
    {
      question: "Lệnh nào được dùng để khởi tạo một cluster Docker Swarm lần đầu tiên?",
      options: ["docker swarm init", "docker cluster create", "docker init swarm", "docker node start"],
      correct: 0,
      explanation: "Lệnh `docker swarm init` sẽ biến máy chủ Docker hiện tại thành một Manager Node đầu tiên và khởi tạo mạng overlay nội bộ cho cluster.",
      wrongExplanations: [
        "",
        "Lệnh `docker cluster create` không tồn tại trong CLI của Docker.",
        "Lệnh `docker init swarm` bị sai cú pháp thứ tự chuẩn.",
        "Lệnh `docker node start` không có chức năng tạo mới cluster."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Khởi tạo Swarm",
      referenceSectionId: "khởi-tạo-swarm"
    },
    {
      question: "Trong Docker Swarm, để cập nhật image mới cho một service mà không làm gián đoạn hệ thống (zero downtime), tính năng nào được sử dụng?",
      options: ["Rolling Update", "Blue-Green Deployment", "Canary Release", "Force Restart"],
      correct: 0,
      explanation: "Docker Swarm tích hợp sẵn cơ chế Rolling Update, tự động thay thế từng container cũ bằng container mới theo một tỷ lệ nhất định mà không làm sập toàn bộ dịch vụ.",
      wrongExplanations: [
        "",
        "Blue-Green Deployment là phương pháp tạo mới hoàn toàn môi trường song song, Swarm không làm mặc định.",
        "Canary Release chia phần nhỏ traffic sang bản mới, Swarm không tích hợp sâu chức năng này.",
        "Force Restart sẽ làm khởi động lại toàn bộ, gây gián đoạn hệ thống."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Rolling Updates",
      referenceSectionId: "rolling-updates"
    },
    {
      question: "Khái niệm 'Overlay Network' trong Docker Swarm dùng để làm gì?",
      options: [
        "Bảo vệ cluster khỏi tấn công từ bên ngoài",
        "Kết nối mạng cho các container nằm trên các Node vật lý khác nhau",
        "Định tuyến lưu lượng truy cập từ ngoài Internet vào cluster",
        "Giao tiếp trực tiếp với hệ điều hành Host"
      ],
      correct: 1,
      explanation: "Mạng Overlay tạo ra một dải mạng ảo (Virtual Network) bắc cầu qua nhiều máy chủ (Node) khác nhau, giúp các container giao tiếp như đang chung mạng nội bộ.",
      wrongExplanations: [
        "Bảo vệ cluster dùng Firewall và mã hóa TLS.",
        "",
        "Định tuyến lưu lượng từ ngoài dùng Ingress Routing Mesh.",
        "Giao tiếp trực tiếp hệ điều hành dùng Host Network."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Swarm Networks",
      referenceSectionId: "swarm-networks"
    },
    {
      question: "Tùy chọn cấu hình `placement constraints` khi tạo Service trong Swarm có ý nghĩa gì?",
      options: [
        "Giới hạn dung lượng RAM tối đa cho service",
        "Xác định port ánh xạ cho service",
        "Chỉ định điều kiện để service chỉ chạy trên một số Node cụ thể",
        "Giới hạn số lượng truy cập mạng vào service"
      ],
      correct: 2,
      explanation: "Cấu hình Placement Constraints (như `--constraint node.role==worker`) ép Swarm chỉ được lập lịch chạy container của service này trên các Node thỏa mãn điều kiện.",
      wrongExplanations: [
        "Giới hạn RAM dùng `--limit-memory`.",
        "Xác định port dùng `-p` hoặc `--publish`.",
        "",
        "Giới hạn lượng truy cập dùng công cụ Rate Limiter bên thứ ba."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Placement Constraints",
      referenceSectionId: "placement-constraints"
    },
    {
      question: "Công cụ dòng lệnh chính dùng để giao tiếp với API Server của Kubernetes là gì?",
      options: ["minikube", "kubeadm", "kubectl", "helm"],
      correct: 2,
      explanation: "Lệnh `kubectl` là công cụ chuẩn và phổ biến nhất để tương tác, lấy thông tin và triển khai ứng dụng lên Kubernetes cluster.",
      wrongExplanations: [
        "`minikube` dùng để cài đặt một cụm K8s nhỏ chạy trên máy local.",
        "`kubeadm` dùng để khởi tạo và quản lý hạ tầng cụm K8s thực tế.",
        "",
        "`helm` là công cụ quản lý package (như apt/yum) cho K8s."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Công cụ Kubectl",
      referenceSectionId: "công-cụ-kubectl"
    },
    {
      question: "Để liệt kê chi tiết mọi thông tin (gồm cả Node, Trạng thái, IP) của toàn bộ các Pod trong namespace hiện tại, dùng lệnh gì?",
      options: ["kubectl get pods", "kubectl describe pods", "kubectl get pods -o wide", "kubectl logs pods"],
      correct: 2,
      explanation: "Cờ `-o wide` trong lệnh `kubectl get pods` hiển thị thêm các cột chi tiết bổ sung như IP của Pod và tên Node mà Pod đang chạy.",
      wrongExplanations: [
        "`kubectl get pods` chỉ hiển thị thông tin cơ bản (Tên, Ready, Status, Restarts, Age).",
        "`kubectl describe pods` hiển thị thông tin sự kiện chi tiết của từng Pod dưới dạng văn bản dài, không phải dạng bảng liệt kê.",
        "",
        "`kubectl logs pods` dùng để đọc file log output của ứng dụng bên trong Pod."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Lệnh Kubectl cơ bản",
      referenceSectionId: "lệnh-kubectl-cơ-bản"
    },
    {
      question: "StatefulSet thường được sử dụng cho loại ứng dụng nào trong Kubernetes?",
      options: [
        "Các ứng dụng web font-end tĩnh",
        "Các ứng dụng Database cần định danh cố định và lưu trữ dữ liệu liên tục",
        "Các tác vụ chạy ngầm định kỳ (Cron Jobs)",
        "Các thành phần giám sát log chạy trên mỗi node"
      ],
      correct: 1,
      explanation: "StatefulSet cung cấp định danh duy nhất (tên hostname cố định) và gắn liền với Persistent Volume bền vững, rất phù hợp cho ứng dụng Database (MySQL, MongoDB).",
      wrongExplanations: [
        "Web tĩnh thường dùng Deployment.",
        "",
        "Tác vụ định kỳ dùng CronJob.",
        "Giám sát mỗi node dùng DaemonSet."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "StatefulSet",
      referenceSectionId: "statefulset"
    },
    {
      question: "Lệnh nào sau đây giúp cập nhật nhanh phiên bản (image) mới cho một Deployment tên là 'my-app'?",
      options: [
        "kubectl update deployment my-app --image=nginx:v2",
        "kubectl set image deployment/my-app my-container=nginx:v2",
        "kubectl upgrade deployment my-app nginx:v2",
        "kubectl change deployment my-app image=nginx:v2"
      ],
      correct: 1,
      explanation: "Lệnh `kubectl set image` là cách thao tác nhanh qua CLI để cập nhật bản ghi image cho container, ngay lập tức kích hoạt quá trình Rolling Update.",
      wrongExplanations: [
        "Lệnh `kubectl update` không hợp lệ cho cấu hình image.",
        "",
        "Lệnh `upgrade` là cú pháp của Helm, không phải của kubectl.",
        "Lệnh `kubectl change` không tồn tại trong CLI Kubernetes."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Cập nhật ứng dụng",
      referenceSectionId: "cập-nhật-ứng-dụng"
    },
    {
      question: "Mục đích của việc khai báo Readiness Probe trong cấu hình Pod là gì?",
      options: [
        "Kiểm tra xem ứng dụng trong Container đã khởi động xong và sẵn sàng nhận traffic mạng chưa",
        "Kiểm tra xem Container có đang bị lỗi treo hay không để tự động khởi động lại",
        "Kiểm tra xem mạng của Node vật lý có ổn định không",
        "Giám sát hiệu suất CPU và RAM của Pod"
      ],
      correct: 0,
      explanation: "Readiness Probe dùng để báo cho Service biết Pod đã hoàn toàn sẵn sàng nhận kết nối. Nếu Readiness thất bại, Service sẽ tạm ngừng gửi traffic đến Pod đó.",
      wrongExplanations: [
        "",
        "Kiểm tra treo để khởi động lại là nhiệm vụ của Liveness Probe.",
        "Mạng vật lý do CNI và nền tảng Cloud quản lý.",
        "Giám sát hiệu suất thuộc về hệ thống Metrics (như Metrics Server)."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Health Checks",
      referenceSectionId: "health-checks"
    },
    {
      question: "Để gán một ổ cứng vật lý vào một Pod sao cho dữ liệu không bị mất khi Pod khởi động lại, K8s sử dụng cặp đối tượng nào?",
      options: ["ConfigMap và Secret", "NodePort và LoadBalancer", "PersistentVolume (PV) và PersistentVolumeClaim (PVC)", "Ingress và Egress"],
      correct: 2,
      explanation: "PV biểu diễn ổ cứng vật lý, còn PVC là yêu cầu (khai báo) dung lượng cần dùng từ PV. Pod gắn PVC vào để sử dụng dữ liệu một cách bền vững.",
      wrongExplanations: [
        "ConfigMap và Secret dùng lưu cấu hình ứng dụng.",
        "NodePort và LoadBalancer liên quan đến Network và truy cập mạng.",
        "",
        "Ingress và Egress kiểm soát luồng traffic mạng."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Volumes & Storage",
      referenceSectionId: "volumes--storage"
    },
    {
      question: "Khái niệm HPA (Horizontal Pod Autoscaler) trong Kubernetes thực hiện chức năng gì?",
      options: [
        "Tự động tăng thêm máy chủ vật lý cho cụm",
        "Tự động tăng giảm tài nguyên CPU/RAM trần của mỗi Pod",
        "Tự động tăng giảm số lượng bản sao (replicas) của Pod dựa trên mức sử dụng CPU/RAM",
        "Tự động cân bằng tải traffic mạng giữa các Node"
      ],
      correct: 2,
      explanation: "HPA mở rộng ứng dụng theo chiều ngang (Horizontal) bằng cách tự động tạo thêm Pod mới khi hệ thống quá tải CPU/RAM, và xóa bớt Pod khi hệ thống rảnh rỗi.",
      wrongExplanations: [
        "Tăng thêm máy chủ (Node) là việc của Cluster Autoscaler.",
        "Tăng mức trần CPU/RAM trong cùng 1 Pod gọi là Vertical Pod Autoscaling (VPA).",
        "",
        "Cân bằng tải traffic do Service và Ingress thực hiện."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Autoscaling",
      referenceSectionId: "autoscaling"
    },
    {
      question: "Trong quy trình làm việc GitOps, ArgoCD đóng vai trò như một Kubernetes Controller. Nó hoạt động như thế nào?",
      options: [
        "Lắng nghe Webhook từ Git và chạy script build ứng dụng",
        "Kéo liên tục (Pull) cấu hình từ Git và đối chiếu với trạng thái thực tế của Cluster",
        "Đẩy trực tiếp code từ máy Local của lập trình viên lên Cluster",
        "Cấu hình các máy chủ vật lý qua giao thức SSH"
      ],
      correct: 1,
      explanation: "ArgoCD sử dụng cơ chế Pull: Nó chạy bên trong cụm K8s, liên tục lấy bản sao cấu hình YAML từ Git về và tự động áp dụng để đồng bộ với cụm thực tế.",
      wrongExplanations: [
        "Lắng nghe Webhook để chạy build là nhiệm vụ của CI Tool (Jenkins/GitHub Actions).",
        "",
        "Mô hình GitOps không đẩy trực tiếp code lên Cluster, mọi thay đổi phải qua Git.",
        "Cấu hình máy chủ vật lý SSH là công việc của Ansible/Terraform."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Cách thức hoạt động",
      referenceSectionId: "cách-thức-hoạt-động"
    },
    {
      question: "Khái niệm 'Declarative Infrastructure' (Hạ tầng dạng Khai báo) trong GitOps mang lại lợi ích cơ bản nào?",
      options: [
        "Bảo vệ hạ tầng khỏi mã độc và virus",
        "Mô tả trạng thái cuối cùng mong muốn, hệ thống sẽ tự động thực thi các bước để đạt được",
        "Viết code bằng ngôn ngữ Java để tạo hạ tầng",
        "Giúp phần cứng vật lý hoạt động bền bỉ hơn"
      ],
      correct: 1,
      explanation: "Khác với 'Scripted' (chỉ định từng bước tạo, sửa, xóa), 'Declarative' chỉ cần khai báo kết quả cuối cùng (VD: Tôi cần 3 Pod). ArgoCD/K8s tự lo phần còn lại.",
      wrongExplanations: [
        "Bảo vệ mã độc là nhiệm vụ của Security Tools.",
        "",
        "Khai báo hạ tầng thường viết bằng YAML/JSON/HCL, không dùng ngôn ngữ ứng dụng như Java.",
        "Phần mềm không thể can thiệp đến độ bền vật lý của phần cứng."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Lợi ích của GitOps",
      referenceSectionId: "lợi-ích-của-gitops"
    },
    {
      question: "Nếu một lập trình viên cố tình dùng lệnh `kubectl edit deployment` để thay đổi bản sao ứng dụng từ 2 thành 5, ArgoCD sẽ xử lý thế nào (giả sử Self-Heal được bật)?",
      options: [
        "ArgoCD sẽ cập nhật thông tin đó ngược lại lên Git",
        "Hệ thống sẽ bị lỗi Crash và dừng hoạt động hoàn toàn",
        "ArgoCD phát hiện sự khác biệt và lập tức giảm số bản sao về 2 đúng như Git",
        "ArgoCD sẽ gửi email hỏi ý kiến quản trị viên"
      ],
      correct: 2,
      explanation: "Chức năng Self-Heal (tự phục hồi) đảm bảo Git là chân lý tuyệt đối (Single Source of Truth). Mọi thay đổi thao tác tay trên K8s đều bị ArgoCD ghi đè lại lập tức.",
      wrongExplanations: [
        "ArgoCD chỉ có luồng dữ liệu 1 chiều (Từ Git xuống K8s), không ghi ngược lại Git.",
        "Hệ thống không bị lỗi, nó chỉ được tự động rollback.",
        "",
        "ArgoCD tự động thực hiện hoàn tác luôn, không chờ ý kiến."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Self-Healing",
      referenceSectionId: "self-healing"
    },
    {
      question: "Để ArgoCD có thể truy cập đọc cấu hình từ Private Git Repository, bạn cần cung cấp gì cho nó?",
      options: [
        "Tài khoản Admin của cụm Kubernetes",
        "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Git",
        "Chứng chỉ SSL của trình duyệt",
        "Danh sách IP của mạng nội bộ"
      ],
      correct: 1,
      explanation: "Private repo yêu cầu xác thực. ArgoCD cung cấp tính năng quản lý Repository Credentials qua SSH keys hoặc HTTPS tokens để cấp quyền cho nó kéo cấu hình về.",
      wrongExplanations: [
        "Admin của K8s dùng để ArgoCD deploy, không giúp nó truy cập Git.",
        "",
        "Chứng chỉ SSL trình duyệt không liên quan đến việc xác thực repo Git.",
        "Danh sách IP nội bộ không dùng cho xác thực Git API."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Cấu hình Repository",
      referenceSectionId: "cấu-hình-repository"
    },
    {
      question: "Thành phần cốt lõi (Core) của Prometheus lưu trữ dữ liệu dưới dạng nào?",
      options: [
        "Cơ sở dữ liệu quan hệ chứa các bảng (SQL)",
        "Tập tin văn bản dạng logs thô chưa xử lý",
        "Cơ sở dữ liệu chuỗi thời gian (Time-Series Database)",
        "Kho dữ liệu nhị phân hình ảnh (Blob Store)"
      ],
      correct: 2,
      explanation: "Prometheus được thiết kế chuyên dụng làm Time-Series Database (TSDB), tối ưu cực tốt cho việc lưu trữ hàng triệu điểm dữ liệu số liệu (Metrics) đo đạc theo thời gian.",
      wrongExplanations: [
        "Cơ sở dữ liệu quan hệ như MySQL không tối ưu cho Metrics Monitoring tần suất cao.",
        "Lưu trữ Logs (Văn bản) là nhiệm vụ của hệ thống Loki hoặc ELK.",
        "",
        "Blob Store (như S3) dùng lưu file lớn, không phù hợp để truy vấn nhanh số liệu."
      ],
      referenceFile: "11_Monitoring_Prometheus_Grafana.md",
      referenceSection: "Kiến trúc Prometheus",
      referenceSectionId: "kiến-trúc-prometheus"
    },
    {
      question: "Cú pháp PromQL nào sau đây dùng để tính toán tốc độ trung bình mỗi giây (per-second rate) của một truy vấn tăng dần (counter) trong khoảng thời gian 5 phút?",
      options: ["sum(http_requests_total)[5m]", "rate(http_requests_total[5m])", "avg(http_requests_total, 5m)", "count(http_requests_total) over 5m"],
      correct: 1,
      explanation: "Hàm `rate()` kết hợp với bộ chia khoảng thời gian `[5m]` là cú pháp PromQL chuẩn để tính tốc độ thay đổi (ví dụ: request/giây) của một metric dạng biến đếm (Counter).",
      wrongExplanations: [
        "Hàm `sum()` không kèm được ngoặc vuông thời gian như vậy, chỉ tính tổng tĩnh.",
        "",
        "Hàm `avg()` không hỗ trợ tham số thời gian kiểu này trong PromQL.",
        "Cú pháp `over 5m` thuộc về SQL Window functions, không phải PromQL."
      ],
      referenceFile: "11_Monitoring_Prometheus_Grafana.md",
      referenceSection: "PromQL Cơ bản",
      referenceSectionId: "promql-cơ-bản"
    },
    {
      question: "Mô hình DevOps hướng tới việc phá bỏ bức tường ngăn cách giữa hai đội nhóm nào?",
      options: ["Phát triển (Dev) và Quản trị Kinh doanh (Biz)", "Lập trình viên (Dev) và Kiểm thử viên (QA)", "Phát triển (Dev) và Vận hành (Ops)", "Bảo mật (Sec) và Khách hàng (Client)"],
      correct: 2,
      explanation: "DevOps sinh ra để giải quyết mâu thuẫn giữa đội Dev (ưu tiên thay đổi nhanh chóng) và đội Ops (ưu tiên sự ổn định), giúp họ làm việc chung vì một mục tiêu.",
      wrongExplanations: [
        "Mô hình giữa Dev và Biz thường gọi là BizDevOps.",
        "Dù QA có trong quy trình, nhưng chữ 'Ops' đại diện chính thống cho đội Vận hành.",
        "",
        "Sự kết hợp với Bảo mật là DevSecOps, không phải đích ngắm đầu tiên của DevOps."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "Khái niệm DevOps",
      referenceSectionId: "khái-niệm-devops"
    },
    {
      question: "Thuật ngữ 'Microservices' trong thiết kế hệ thống DevOps có nghĩa là gì?",
      options: [
        "Xây dựng ứng dụng thành một khối khổng lồ duy nhất",
        "Sử dụng các máy chủ siêu nhỏ để tiết kiệm điện",
        "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, giao tiếp với nhau qua API",
        "Giới hạn dung lượng code của dự án dưới 1MB"
      ],
      correct: 2,
      explanation: "Microservices phân tách hệ thống lớn thành nhiều chức năng nhỏ. Mỗi dịch vụ tự quản lý DB, tự scale và dễ dàng bảo trì, phù hợp để áp dụng CI/CD độc lập.",
      wrongExplanations: [
        "Một khối khổng lồ duy nhất được gọi là kiến trúc Monolithic (Kiến trúc nguyên khối).",
        "Sử dụng máy chủ nhỏ liên quan đến quy mô hạ tầng, không phải kiến trúc phần mềm.",
        "",
        "Microservices không giới hạn kích thước file vật lý của code."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "Microservices",
      referenceSectionId: "microservices"
    },
    {
      question: "Nguyên tắc 'Shift-Left' trong quy trình DevSecOps yêu cầu điều gì?",
      options: [
        "Giao toàn bộ công việc bảo mật cho đội ngũ kiểm thử phần mềm ở cuối dự án",
        "Kết hợp công cụ kiểm tra bảo mật tự động ngay từ bước viết code và commit",
        "Chuyển hạ tầng máy chủ ứng dụng sang các đám mây khu vực châu Á",
        "Chỉ quét mã độc ở môi trường Production thực tế"
      ],
      correct: 1,
      explanation: "Shift-Left (dịch chuyển sang trái vòng đời) mang ý nghĩa phát hiện lỗi bảo mật và vá ngay từ khâu viết code của lập trình viên, thay vì đợi đến cuối dự án mới test.",
      wrongExplanations: [
        "Đẩy việc kiểm tra về cuối vòng đời được gọi là phương pháp truyền thống (Shift-Right).",
        "",
        "Chuyển đổi khu vực đám mây không liên quan gì đến triết lý bảo mật hệ thống.",
        "Quét mã độc trên Production là quá muộn, gây rủi ro cực kỳ lớn cho ứng dụng."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "DevSecOps",
      referenceSectionId: "devsecops"
    },
    {
      question: "Khái niệm 'Zero Downtime Deployment' mang lại lợi ích thực tế nào?",
      options: [
        "Người dùng cuối không hề nhận ra sự gián đoạn hay mất kết nối khi ứng dụng cập nhật phiên bản mới",
        "Thời gian tải trang web của ứng dụng được giảm xuống bằng 0 giây",
        "Giảm hoàn toàn khả năng xảy ra lỗi logic trong mã nguồn của ứng dụng mới",
        "Hệ thống sẽ không bao giờ tiêu tốn tài nguyên bộ nhớ khi đang hoạt động"
      ],
      correct: 0,
      explanation: "Triển khai không gián đoạn (điển hình như Rolling Update) giúp hệ thống tự thay thế phiên bản cũ bằng bản mới mà dịch vụ vẫn liên tục phục vụ người dùng trơn tru.",
      wrongExplanations: [
        "",
        "Thời gian tải trang web bằng 0 là điều phi thực tế do độ trễ vật lý của mạng internet.",
        "Quy trình deploy không giúp sửa lỗi logic, đó là nhiệm vụ của khâu lập trình và kiểm thử.",
        "Tiêu tốn tài nguyên là điều hiển nhiên của bất kỳ ứng dụng nào khi đang chạy thực thi."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "CI/CD Pipeline",
      referenceSectionId: "cicd-pipeline"
    }
  ]
};

essaySets['essay_on_tap_7'] = {
  title: "Tự Luận - Đề Tổng Hợp 07",
  description: "2 Câu tự luận nâng cao, đào sâu kỹ năng xử lý tình huống.",
  questions: [
    {
      question: "So sánh sự khác biệt giữa hai đối tượng Deployment và StatefulSet trong Kubernetes. Khi nào bạn bắt buộc phải sử dụng StatefulSet thay vì Deployment?",
      answer: "<h3>1. So sánh sự khác biệt cơ bản:</h3><ul><li><b>Deployment:</b> Dùng cho các ứng dụng Stateless (không trạng thái) như Web Frontend, REST API. Các Pod được sinh ra là hoàn toàn giống nhau, ngẫu nhiên và có thể dễ dàng xóa đi tạo lại ở node khác mà không lo mất dữ liệu. Tên Pod được sinh ngẫu nhiên.</li><li><b>StatefulSet:</b> Dùng cho các ứng dụng Stateful (có trạng thái) cần lưu trữ dữ liệu liên tục như Database (MySQL, MongoDB), Message Broker (Kafka). Các Pod được sinh ra có định danh cố định (vd: db-0, db-1) và thứ tự khởi động/xóa rất chặt chẽ.</li></ul><h3>2. Khi nào bắt buộc dùng StatefulSet:</h3><ul><li>Khi ứng dụng yêu cầu gắn liền với <b>Persistent Storage</b> (Ổ cứng cố định) và dữ liệu phải đi theo đúng Pod đó kể cả khi Pod bị khởi động lại.</li><li>Khi hệ thống tạo cụm (Cluster) yêu cầu định danh mạng ổn định, ví dụ như mô hình Primary-Replica, Pod phụ phải biết chính xác hostname của Pod chính để đồng bộ dữ liệu.</li></ul>",
      referenceFile: "04_Kubernetes.md",
      referenceSection: "So sánh các Resource",
      referenceSectionId: "so-sánh-các-resource"
    },
    {
      question: "Quá trình xây dựng CI/CD Pipeline thường gặp phải những điểm thắt nút (bottleneck) nào gây chậm trễ thời gian build? Đề xuất ít nhất 2 cách tối ưu để giải quyết.",
      answer: "<i>Gợi ý trả lời thực tế từ đồ án:</i><br><br><b>1. Những điểm nghẽn (bottleneck) thường gặp:</b><ul><li><b>Build Docker Image quá lâu:</b> Do tải lại toàn bộ dependencies (như <code>node_modules</code>) mỗi lần chạy, kích thước image nền (Base image) quá nặng.</li><li><b>Test suite chậm:</b> Các bài test chạy tuần tự tốn hàng chục phút.</li><li><b>Dung lượng máy chủ CI (Jenkins) bị đầy:</b> Do lưu trữ quá nhiều artifact cũ và docker image thừa.</li></ul><b>2. Đề xuất cách tối ưu:</b><ul><li><b>Áp dụng Docker Multi-stage Build và Caching:</b> Tách bước Build và Run ra riêng, chỉ copy file biên dịch cuối cùng sang Image siêu nhẹ (như Alpine). Lợi dụng bộ nhớ đệm (Cache layer) của Docker bằng cách không thay đổi các file cấu hình như package.json nếu không cần thiết.</li><li><b>Chạy Test song song (Parallel execution):</b> Tận dụng Jenkins Pipeline chia các tác vụ test độc lập chạy trên nhiều Node/Agent cùng một lúc.</li><li><b>Tự động dọn rác (Garbage Collection):</b> Thêm bước <code>post</code> trong Pipeline để xóa các ảnh Docker cũ sau khi push thành công.</li></ul>",
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Best Practices",
      referenceSectionId: "best-practices"
    }
  ]
};

// Ensure all wrongExplanations have empty string for correct option
if (quizSets['on_tap_7']) {
  quizSets['on_tap_7'].questions.forEach(q => {
    if (q.wrongExplanations && q.wrongExplanations.length === 3) {
      q.wrongExplanations.splice(q.correct, 0, "");
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Generated Set 07.');
