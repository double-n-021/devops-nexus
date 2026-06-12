const fs = require('fs');
const path = require('path');

const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';
let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

// Fix Set 06 Control Plane question (Question 20 -> Index 19)
if (quizSets['on_tap_6'] && quizSets['on_tap_6'].questions[19]) {
  const q = quizSets['on_tap_6'].questions[19];
  if (q.question.includes("Control Plane")) {
    q.options = [
      "API Server, etcd, Scheduler, Kubelet",
      "API Server, etcd, Scheduler, Controller",
      "API Server, Proxy, Scheduler, Controller",
      "Ingress, etcd, Scheduler, Controller"
    ];
    q.correct = 1;
    q.wrongExplanations = [
      "Sai ở `Kubelet`. Kubelet là thành phần của Worker Node.",
      "",
      "Sai ở `Proxy`. kube-proxy là thành phần của Worker Node.",
      "Sai ở `Ingress`. Ingress là một resource định tuyến mạng, không phải thành phần cốt lõi của Control Plane."
    ];
  }
}

// Generate Set 08
quizSets['on_tap_8'] = {
  title: "Bộ Đề Tổng Hợp 08 (Nâng Cao Trắc Nghiệm)",
  description: "35 Câu trắc nghiệm cực khó với các đáp án nhiễu (sai 1 từ khóa).",
  questions: [
    {
      question: "Để tải toàn bộ lịch sử commit và các thay đổi từ repository từ xa (remote) về máy tính cục bộ nhưng KHÔNG tự động gộp (merge) vào nhánh hiện tại, bạn dùng lệnh nào?",
      options: [
        "git fetch origin",
        "git pull origin",
        "git clone origin",
        "git rebase origin"
      ],
      correct: 0,
      explanation: "Lệnh `git fetch` chỉ tải dữ liệu (commits, refs) mới từ remote về lưu tạm ở nhánh tracking cục bộ, không làm thay đổi working directory hiện tại.",
      wrongExplanations: [
        "",
        "Sai ở lệnh `pull`. `git pull` = `git fetch` + `git merge`, nó sẽ TỰ ĐỘNG gộp code.",
        "Sai ở lệnh `clone`. Lệnh này dùng để tải mới toàn bộ repo từ số 0, không dùng để cập nhật.",
        "Sai ở lệnh `rebase`. Lệnh này dùng để sắp xếp lại lịch sử commit."
      ],
      referenceFile: "02_Git_GitHub.md",
      referenceSection: "Branching và Merging",
      referenceSectionId: "branching-và-merging"
    },
    {
      question: "Nếu bạn muốn gộp nhánh 'feature' vào nhánh 'main' nhưng muốn gộp TẤT CẢ các commit của 'feature' thành MỘT commit duy nhất trên 'main', bạn dùng cờ (flag) nào?",
      options: [
        "git merge --squash feature",
        "git merge --rebase feature",
        "git merge --no-ff feature",
        "git merge --abort feature"
      ],
      correct: 0,
      explanation: "Cờ `--squash` sẽ lấy toàn bộ các thay đổi từ nhánh feature, gộp chúng lại thành 1 trạng thái duy nhất rồi đưa vào Staging Area của nhánh hiện tại để bạn tự tạo 1 commit mới.",
      wrongExplanations: [
        "",
        "Sai ở cờ `--rebase`. Không có cờ này cho lệnh merge. Chức năng rebase là riêng biệt.",
        "Sai ở cờ `--no-ff`. Cờ này ép buộc tạo ra 1 merge commit ngay cả khi có thể fast-forward, nhưng vẫn giữ nguyên tất cả các commit cũ của nhánh feature.",
        "Sai ở cờ `--abort`. Cờ này dùng để hủy quá trình merge đang bị lỗi xung đột (conflict)."
      ],
      referenceFile: "02_Git_GitHub.md",
      referenceSection: "Branching và Merging",
      referenceSectionId: "branching-và-merging"
    },
    {
      question: "Trong tệp cấu hình Terraform, cú pháp khai báo để tạo một máy chủ ảo AWS EC2 mới (aws_instance) có tên tham chiếu là 'web' là gì?",
      options: [
        'resource "aws_instance" "web" { ... }',
        'provider "aws_instance" "web" { ... }',
        'module "aws_instance" "web" { ... }',
        'data "aws_instance" "web" { ... }'
      ],
      correct: 0,
      explanation: "Khối `resource` dùng để định nghĩa một tài nguyên ĐƯỢC TẠO MỚI. Cú pháp chuẩn là `resource \"<Loại_Tài_Nguyên>\" \"<Tên_Đại_Diện_Local>\"`.",
      wrongExplanations: [
        "",
        "Sai ở từ khóa `provider`. Khối này dùng để khai báo kết nối đến đám mây (vd: provider \"aws\").",
        "Sai ở từ khóa `module`. Khối này dùng để gọi một module code có sẵn.",
        "Sai ở từ khóa `data`. Khối này dùng để ĐỌC thông tin một tài nguyên ĐÃ CÓ SẴN, không tạo mới."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Resources",
      referenceSectionId: "resources"
    },
    {
      question: "Trong quá trình chạy `terraform apply`, Terraform tạo ra một file state. Tên mặc định chuẩn của file này là gì?",
      options: [
        "terraform.tfstate",
        "terraform.state",
        "terraform.tfstate.backup",
        "terraform.tfvars"
      ],
      correct: 0,
      explanation: "File trạng thái mặc định mà Terraform sinh ra luôn có tên chính xác là `terraform.tfstate` nằm ở thư mục root.",
      wrongExplanations: [
        "",
        "Sai đuôi mở rộng. Terraform không dùng đuôi `.state`.",
        "Sai ở đuôi `.backup`. Đây là file sao lưu của trạng thái TRƯỚC ĐÓ, không phải file state hiện hành.",
        "Sai ở đuôi `.tfvars`. Đây là file chứa giá trị cấu hình cho các biến, không chứa trạng thái hạ tầng."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Terraform State",
      referenceSectionId: "terraform-state"
    },
    {
      question: "Để định dạng (format) lại tất cả các tệp `.tf` trong thư mục hiện tại theo đúng chuẩn thụt lề của Terraform, bạn dùng lệnh gì?",
      options: [
        "terraform fmt",
        "terraform format",
        "terraform lint",
        "terraform validate"
      ],
      correct: 0,
      explanation: "Lệnh `terraform fmt` quét thư mục hiện hành và định dạng lại nội dung các tệp tin cấu hình HCL để chúng có sự nhất quán về khoảng trắng và căn lề.",
      wrongExplanations: [
        "",
        "Sai ở chữ `format`. Terraform viết tắt lệnh này là `fmt`.",
        "Sai ở chữ `lint`. Terraform không có lệnh build-in tên là lint.",
        "Sai ở chữ `validate`. Lệnh này dùng kiểm tra đúng sai cú pháp (semantics), không làm chức năng thụt lề format."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Các lệnh cơ bản",
      referenceSectionId: "các-lệnh-cơ-bản"
    },
    {
      question: "Khái niệm `Provisioner` trong Terraform dùng để làm gì?",
      options: [
        "Chạy script trên máy ảo cục bộ hoặc từ xa SAU KHI tài nguyên vừa được tạo",
        "Quản lý vòng đời lưu trữ file trạng thái (State) trên đám mây",
        "Tính toán số lượng tài nguyên cần tạo thông qua tham số count",
        "Tải về các plugin kết nối API cần thiết cho nền tảng đám mây"
      ],
      correct: 0,
      explanation: "Provisioner (vd: `local-exec`, `remote-exec`) giúp thực thi các lệnh bash/powershell ngay sau khi Terraform tạo xong server (vd: cài apache, copy file). Tuy nhiên, Terraform khuyên nên hạn chế dùng và thay bằng Ansible hoặc cloud-init.",
      wrongExplanations: [
        "",
        "Sai vì việc quản lý State là chức năng của `Backend`.",
        "Sai vì `count` hoặc `for_each` là Meta-arguments để vòng lặp, không phải Provisioner.",
        "Sai vì việc tải plugin là chức năng của khối `provider` và lệnh `terraform init`."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Provisioners",
      referenceSectionId: "provisioners"
    },
    {
      question: "Trong Jenkins, chức năng 'Poll SCM' khác với 'Webhook' ở điểm cốt lõi nào?",
      options: [
        "Jenkins chủ động kiểm tra Git định kỳ thay vì chờ Git gửi thông báo đến",
        "Jenkins gửi thông báo đến Git định kỳ thay vì chờ Git kiểm tra",
        "Jenkins chủ động chạy build định kỳ bất chấp có code mới hay không",
        "Jenkins tự động bỏ qua kiểm tra lỗi thay vì đợi người dùng xác nhận"
      ],
      correct: 0,
      explanation: "Poll SCM là cơ chế 'Pull' (Jenkins tự lên lịch cứ mỗi x phút đi hỏi Git: 'Có code mới không?'). Webhook là cơ chế 'Push' (Git chủ động gõ cửa Jenkins: 'Tôi có code mới này!'). Webhook nhanh và tốn ít tài nguyên hơn Poll SCM.",
      wrongExplanations: [
        "",
        "Sai logic. Jenkins lấy code từ Git chứ không gửi thông báo code cho Git.",
        "Sai. Chạy định kỳ bất chấp có code hay không là tính năng `Build periodically` (cron job), không phải `Poll SCM`.",
        "Hoàn toàn sai khái niệm. SCM là Source Control Management."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Triggering Pipeline",
      referenceSectionId: "triggering-pipeline"
    },
    {
      question: "Cú pháp đúng để khai báo môi trường chạy Docker trong Jenkins Declarative Pipeline là gì?",
      options: [
        "agent { docker { image 'node:14' } }",
        "agent { container { image 'node:14' } }",
        "node { docker { image 'node:14' } }",
        "pipeline { docker { image 'node:14' } }"
      ],
      correct: 0,
      explanation: "Trong Declarative Pipeline, nếu muốn chạy pipeline bên trong một container, ta khai báo trong khối `agent` sử dụng directive `docker` và truyền tên `image`.",
      wrongExplanations: [
        "",
        "Sai ở từ khóa `container`. Phải dùng `docker`.",
        "Sai ở từ khóa `node`. `node` dùng trong Scripted Pipeline, nhưng cú pháp chuẩn bên trong cũng không như vậy.",
        "Sai vì khối `pipeline` là khối ngoài cùng, `docker` phải nằm trong `agent`."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Docker in Pipeline",
      referenceSectionId: "docker-in-pipeline"
    },
    {
      question: "Thành phần 'Jenkinsfile' theo best practice nên được lưu trữ ở đâu?",
      options: [
        "Bên trong thư mục gốc (Root) của mã nguồn ứng dụng trên Git",
        "Nằm cục bộ trong thư mục cài đặt của Jenkins Controller",
        "Lưu trữ trong dịch vụ Amazon S3 hoặc Azure Blob",
        "Lưu trong thư mục Workspace của Jenkins Agent"
      ],
      correct: 0,
      explanation: "Jenkinsfile đại diện cho 'Pipeline as Code', nên nó cần được lưu cùng với source code (ở Root directory) để đảm bảo mọi sự thay đổi code đều đi kèm định nghĩa pipeline tương ứng.",
      wrongExplanations: [
        "",
        "Sai. Nếu lưu cục bộ trên Controller, nó mất đi tính năng quản lý phiên bản (Version Control) và dễ mất dữ liệu.",
        "Sai. S3 để lưu file lớn, không phải nơi quản lý luồng CI/CD cho source code.",
        "Sai. Workspace liên tục bị xóa và tạo mới mỗi lần build."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Jenkinsfile",
      referenceSectionId: "jenkinsfile"
    },
    {
      question: "Để tái sử dụng một thông tin nhạy cảm (như mật khẩu) trong Jenkins Pipeline một cách an toàn mà không bị in ra log, ta dùng tính năng nào?",
      options: [
        "Credentials Binding (withCredentials)",
        "Environment Variables (env.PASSWORD)",
        "Global Variables (global.PASSWORD)",
        "Parameters (params.PASSWORD)"
      ],
      correct: 0,
      explanation: "Hàm `withCredentials` của plugin Credentials Binding giúp đưa mật khẩu vào pipeline an toàn và tự động che giấu (mask) bằng ký tự `****` nếu vô tình bị in ra console log.",
      wrongExplanations: [
        "",
        "Sai. Nếu gán Environment Variables thuần túy, lệnh `echo` sẽ in toàn bộ mật khẩu ra log rõ ràng.",
        "Sai. Global Variables không hỗ trợ cơ chế che giấu mật khẩu (masking).",
        "Sai. Parameter có dạng Password Parameter nhưng `withCredentials` là công cụ chuẩn và an toàn nhất để gọi các secret đã lưu sẵn trong Jenkins."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Quản lý Secret",
      referenceSectionId: "quản-lý-secret"
    },
    {
      question: "Dịch vụ mạng cốt lõi của AWS cho phép bạn cô lập tài nguyên đám mây trong một mạng nội bộ riêng tư ảo là gì?",
      options: [
        "Amazon VPC",
        "Amazon Route 53",
        "Amazon CloudFront",
        "Amazon API Gateway"
      ],
      correct: 0,
      explanation: "Amazon VPC (Virtual Private Cloud) cho phép bạn khởi tạo tài nguyên AWS vào một mạng ảo do bạn định nghĩa, có khả năng cô lập bảo mật cao.",
      wrongExplanations: [
        "",
        "Sai. Route 53 là dịch vụ quản lý phân giải tên miền (DNS).",
        "Sai. CloudFront là mạng phân phối nội dung (CDN) để tăng tốc độ tải web.",
        "Sai. API Gateway dùng để định tuyến và quản lý API."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "AWS Network",
      referenceSectionId: "aws-network"
    },
    {
      question: "Dịch vụ Elastic Kubernetes Service (EKS) trên AWS có tính chất nào sau đây?",
      options: [
        "AWS quản lý hoàn toàn Control Plane, người dùng chỉ cần quản lý Worker Nodes",
        "Người dùng phải tự cài đặt toàn bộ Control Plane và Worker Nodes",
        "AWS quản lý hoàn toàn Worker Nodes, người dùng tự cài Control Plane",
        "AWS chỉ cung cấp image Kubernetes, người dùng phải thuê máy ảo EC2 để tự chạy"
      ],
      correct: 0,
      explanation: "EKS là dịch vụ Managed Kubernetes. AWS chịu trách nhiệm đảm bảo tính khả dụng cao của bộ não (Control Plane gồm API Server, etcd...), bạn chỉ cần cung cấp máy tính (Node) để chạy ứng dụng.",
      wrongExplanations: [
        "",
        "Sai. Nếu tự cài đặt toàn bộ thì đó là tự triển khai K8s trên EC2 (Kops/Kubeadm), không phải dùng dịch vụ EKS.",
        "Sai logic. Quản lý Control Plane khó hơn nhiều nên các Cloud Provider thường nhận làm phần này.",
        "Sai. AWS quản lý cả cụm Control Plane chứ không chỉ cung cấp image."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "Managed Services",
      referenceSectionId: "managed-services"
    },
    {
      question: "Dịch vụ thư mục chủ chốt trên Azure để quản lý danh tính (Identity), xác thực người dùng và phân quyền là gì?",
      options: [
        "Azure Active Directory (Azure AD / Entra ID)",
        "Azure Key Vault",
        "Azure Policy",
        "Azure Role-Based Access Control (RBAC)"
      ],
      correct: 0,
      explanation: "Azure Active Directory (nay đổi tên thành Microsoft Entra ID) là dịch vụ cốt lõi quản lý thông tin đăng nhập, bảo mật danh tính cho toàn bộ hệ sinh thái Microsoft Cloud.",
      wrongExplanations: [
        "",
        "Sai. Key Vault dùng để quản lý mã hóa, lưu trữ mật khẩu và SSL Certificates, không phải danh sách User.",
        "Sai. Azure Policy dùng để ép buộc các quy tắc cấu hình hạ tầng (VD: Không cho phép tạo máy ảo ở châu Á).",
        "Sai. RBAC là hệ thống phân quyền của Azure, nhưng nó cần Azure AD chứa thông tin người dùng để gán quyền."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "Azure Security",
      referenceSectionId: "azure-security"
    },
    {
      question: "So với máy ảo truyền thống (VM), Container sử dụng công nghệ ảo hóa ở tầng nào?",
      options: [
        "Ảo hóa ở tầng Hệ điều hành (OS-Level Virtualization)",
        "Ảo hóa ở tầng Phần cứng (Hardware-Level Virtualization)",
        "Ảo hóa ở tầng Mạng (Network-Level Virtualization)",
        "Ảo hóa ở tầng Ứng dụng (Application-Level Virtualization)"
      ],
      correct: 0,
      explanation: "Container dùng chung nhân Kernel của máy Host (Ảo hóa hệ điều hành), nhờ đó nó không cần Guest OS nặng nề như VM (Ảo hóa phần cứng).",
      wrongExplanations: [
        "",
        "Sai. Ảo hóa tầng phần cứng là công nghệ của Virtual Machine (Sử dụng Hypervisor).",
        "Sai. Ảo hóa tầng mạng là khái niệm của SDN (Software Defined Networking) hoặc VPC.",
        "Sai. Không có khái niệm ảo hóa tầng ứng dụng trong bối cảnh so sánh Container và VM."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "So sánh VM và Container",
      referenceSectionId: "so-sánh-vm-và-container"
    },
    {
      question: "Trong Docker Swarm, để xuất port của Service ra ngoài cho người dùng có thể truy cập, bạn sử dụng cờ nào trong lệnh `docker service create`?",
      options: [
        "-p hoặc --publish",
        "-e hoặc --expose",
        "-n hoặc --network",
        "-l hoặc --label"
      ],
      correct: 0,
      explanation: "Cờ `-p` (publish) dùng để gắn (map) một port của máy chủ Host với port của Container bên trong, cho phép luồng truy cập đi từ ngoài Internet vào Service thông qua Routing Mesh.",
      wrongExplanations: [
        "",
        "Sai. Cờ `--expose` chỉ mở port nội bộ cho các container khác CÙNG MẠNG nhìn thấy, không mở ra ngoài Host.",
        "Sai. Cờ `--network` dùng để đưa Service vào một mạng overlay cụ thể.",
        "Sai. Cờ `--label` dùng để dán nhãn metadata phân loại cho service."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Publish Port",
      referenceSectionId: "publish-port"
    },
    {
      question: "Tính năng 'Ingress Routing Mesh' của Docker Swarm hoạt động dựa trên cơ chế nào dưới đây?",
      options: [
        "Mọi Node trong cụm đều lắng nghe trên Port được publish và chuyển tiếp yêu cầu (forward) đến Node thực sự chứa container",
        "Chỉ duy nhất Node Manager mới có thể nhận truy cập mạng và chuyển cho các Node Worker",
        "Một Load Balancer vật lý bên ngoài phân chia đều truy cập vào các container",
        "Mỗi container tự động xin một IP Public độc lập trên Internet"
      ],
      correct: 0,
      explanation: "Khi xuất port 8080. Cả 10 Node trong cụm đều sẽ mở port 8080. Dù bạn gọi vào IP của Node không có container nào chạy, Routing Mesh vẫn sẽ tự động forward traffic đó tới đúng Node có container thực thi.",
      wrongExplanations: [
        "",
        "Sai. Swarm thiết kế phi tập trung, bất kỳ Worker Node nào cũng có thể nhận traffic đầu vào.",
        "Sai. Định tuyến này là Load Balancer nội bộ (L4) của Docker thực hiện (IPVS), không phải phần cứng ngoài.",
        "Sai. Container thường nhận IP ảo nội bộ, không tốn IP Public."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Routing Mesh",
      referenceSectionId: "routing-mesh"
    },
    {
      question: "Để kiểm tra trạng thái các bản sao (task/container) của một Service có tên là `web` đang chạy trên các Node nào trong Docker Swarm, bạn dùng lệnh gì?",
      options: [
        "docker service ps web",
        "docker service ls web",
        "docker service inspect web",
        "docker service logs web"
      ],
      correct: 0,
      explanation: "Lệnh `docker service ps <tên_service>` liệt kê danh sách các task (container) con thuộc về Service đó, hiển thị trạng thái và Node hiện đang chạy nó.",
      wrongExplanations: [
        "",
        "Sai. Lệnh `docker service ls` liệt kê TẤT CẢ các service trong cụm, không đi sâu vào task của 1 service.",
        "Sai. Lệnh `inspect` trả về cấu hình JSON chi tiết của Service, khó nhìn bằng mắt thường.",
        "Sai. Lệnh `logs` dùng để in ra console output của các container."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Quản lý Service",
      referenceSectionId: "quản-lý-service"
    },
    {
      question: "Nếu một Manager Node trong Docker Swarm bị hỏng, thuật toán Raft yêu cầu điều kiện gì để cụm vẫn tiếp tục hoạt động và duy trì Quorum (Đồng thuận)?",
      options: [
        "Số lượng Manager còn sống phải lớn hơn một nửa tổng số Manager ban đầu (N/2 + 1)",
        "Chỉ cần còn sống ít nhất 1 Manager Node duy nhất",
        "Phải có ít nhất 2 Worker Node thăng cấp lên thay thế",
        "Tất cả các Node còn lại phải khởi động lại mạng Overlay"
      ],
      correct: 0,
      explanation: "Theo nguyên lý Quorum của thuật toán Raft, cụm chỉ duy trì được trạng thái khi có đa số Manager hoạt động `(N/2)+1`. Ví dụ: Cụm 3 Manager chịu được lỗi 1 node. Cụm 5 chịu lỗi 2. Nếu mất Quorum, cụm không thể thêm mới/cập nhật service.",
      wrongExplanations: [
        "",
        "Sai. Nếu cụm có 5 Manager mà chết 3 (còn 2), dù vẫn còn Manager nhưng đã mất Quorum -> Cụm treo chức năng quản lý.",
        "Sai. Worker không tự động thăng cấp thành Manager, phải thao tác tay lệnh `docker node promote`.",
        "Sai. Các ứng dụng hiện tại trên Worker vẫn chạy bình thường, mạng Overlay không bị sập."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Thuật toán Raft",
      referenceSectionId: "thuật-toán-raft"
    },
    {
      question: "Thành phần nào của Kubernetes Control Plane chịu trách nhiệm theo dõi tài nguyên của các Node (CPU, RAM) và quyết định sẽ đặt một Pod mới lên Node nào?",
      options: [
        "kube-scheduler",
        "kube-apiserver",
        "kube-controller-manager",
        "etcd"
      ],
      correct: 0,
      explanation: "Scheduler có nhiệm vụ tìm kiếm các Pod chưa được gán Node, lọc và đánh giá các Node xem Node nào thỏa mãn điều kiện (tài nguyên, ràng buộc nodeSelector) rồi đưa ra quyết định lập lịch.",
      wrongExplanations: [
        "",
        "Sai. `kube-apiserver` là cổng giao tiếp duy nhất (API), nó không tự suy luận tìm Node.",
        "Sai. `kube-controller-manager` duy trì trạng thái hệ thống (tạo ra số bản sao Pod), nhưng không xếp chỗ cho Pod.",
        "Sai. `etcd` chỉ là kho dữ liệu dạng Key-Value để lưu trữ cấu hình."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Kiến trúc Kubernetes",
      referenceSectionId: "kiến-trúc-kubernetes"
    },
    {
      question: "Trong Kubernetes, một 'DaemonSet' có đặc tính gì nổi bật nhất so với Deployment?",
      options: [
        "Đảm bảo có chính xác một bản sao Pod chạy trên MỖI Node trong cụm",
        "Đảm bảo có tổng cộng một số lượng bản sao Pod cụ thể phân tán ngẫu nhiên trên cụm",
        "Đảm bảo mỗi Pod được gắn một ổ cứng lưu trữ cố định không đổi",
        "Đảm bảo các Pod sẽ chạy xong tác vụ rồi tự động ngừng (Terminated)"
      ],
      correct: 0,
      explanation: "DaemonSet tự động sinh ra Pod trên tất cả các Node (hoặc Node thỏa mãn điều kiện). Khi có một Node mới được thêm vào cụm, DaemonSet tự động đặt 1 Pod lên đó. Rất lý tưởng để chạy phần mềm Log/Monitoring.",
      wrongExplanations: [
        "",
        "Sai. Đây là đặc tính của Deployment (duy trì X bản sao).",
        "Sai. Đây là đặc tính của StatefulSet (gắn kết dữ liệu trạng thái).",
        "Sai. Đây là đặc tính của Job (chạy một lần rồi kết thúc)."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "DaemonSet",
      referenceSectionId: "daemonset"
    },
    {
      question: "Lệnh `kubectl apply -f deployment.yaml` có sự khác biệt gì về hành vi so với lệnh `kubectl create -f deployment.yaml`?",
      options: [
        "`apply` có thể dùng để tạo mới VÀ cập nhật resource đã tồn tại, còn `create` sẽ báo lỗi nếu resource đã tồn tại",
        "`apply` bắt buộc phải tạo mới resource, còn `create` chỉ dùng để cập nhật resource đã có",
        "`apply` không lưu lịch sử thay đổi cấu hình, còn `create` tự động lưu lịch sử",
        "`apply` chỉ kiểm tra tính hợp lệ của file yaml mà không tạo ra resource thật"
      ],
      correct: 0,
      explanation: "`kubectl apply` hoạt động theo mô hình Khai báo (Declarative) - tự động so sánh file cấu hình với trạng thái thực để sửa đổi. Còn `create` là mô hình Mệnh lệnh (Imperative) - ra lệnh tạo mới, nếu trùng tên sẽ văng lỗi.",
      wrongExplanations: [
        "",
        "Sai hoàn toàn. Ngược lại với định nghĩa.",
        "Sai. `apply` lưu giữ file cấu hình cuối cùng dưới dạng Annotation (`kubectl.kubernetes.io/last-applied-configuration`), `create` thì không.",
        "Sai. Lệnh kiểm tra tính hợp lệ mà không thực thi là cờ `--dry-run=client`."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Quản lý bằng YAML",
      referenceSectionId: "quản-lý-bằng-yaml"
    },
    {
      question: "Để Service trong Kubernetes biết chính xác cần định tuyến (route) mạng đến các Pod nào, nó sử dụng cơ chế liên kết nào?",
      options: [
        "Label Selector (So khớp nhãn)",
        "Pod IP Address (Địa chỉ IP Pod)",
        "Container Name (Tên Container)",
        "Node Hostname (Tên máy chủ)"
      ],
      correct: 0,
      explanation: "Kubernetes là hệ thống quản lý lỏng lẻo. Service định tuyến vào Pod bằng cách so khớp các nhãn (Label) được định nghĩa trong khối `selector`. (VD: Service tìm các Pod có nhãn `app: backend`).",
      wrongExplanations: [
        "",
        "Sai. IP của Pod thay đổi liên tục mỗi khi bị xóa/tạo lại, Service không liên kết bằng IP.",
        "Sai. Tên container chỉ dùng trong nội bộ Pod.",
        "Sai. Tên Node không giúp Service xác định được Pod của ứng dụng nằm ở đâu."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Service",
      referenceSectionId: "service"
    },
    {
      question: "Trong cấu hình Kubernetes Ingress, chức năng chính của Ingress Controller là gì?",
      options: [
        "Thực thi các luật (rules) định tuyến đã khai báo trong Ingress Resource (như NGINX)",
        "Cung cấp địa chỉ IP ảo nội bộ (ClusterIP) cho các Pod giao tiếp",
        "Tự động khởi động lại các Container khi có truy cập vượt quá tải",
        "Lưu trữ các chứng chỉ bảo mật SSL trong etcd"
      ],
      correct: 0,
      explanation: "Ingress Resource chỉ là file khai báo YAML. Để các luật đó chạy được (ví dụ: gõ /api -> vào backend, gõ / -> vào frontend), cụm cần cài đặt 1 phần mềm thực thi gọi là Ingress Controller (như Nginx, Traefik, HAProxy).",
      wrongExplanations: [
        "",
        "Sai. Cung cấp IP ảo là nhiệm vụ của Service Type: ClusterIP.",
        "Sai. Giới hạn tải và khởi động lại là việc của Kubelet thông qua Liveness Probe.",
        "Sai. Lưu trữ chứng chỉ là nhiệm vụ của K8s Secret, Ingress chỉ lôi ra sử dụng."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Ingress",
      referenceSectionId: "ingress"
    },
    {
      question: "Khi bạn xóa một Pod được quản lý bởi một Deployment, Kubernetes sẽ phản ứng như thế nào?",
      options: [
        "Controller Manager sẽ nhận ra thiếu hụt và tự động tạo ra một Pod mới để duy trì đúng số lượng replicas",
        "Deployment sẽ bị chuyển sang trạng thái Degraded và chờ người dùng tạo lại Pod thủ công",
        "Toàn bộ Deployment sẽ tự động bị xóa theo để đảm bảo tính nhất quán",
        "Pod đó sẽ biến mất hoàn toàn và Deployment giảm số lượng replicas xuống 1"
      ],
      correct: 0,
      explanation: "Sức mạnh cốt lõi của Deployment (thông qua ReplicaSet) là tính Self-healing. Nó liên tục giám sát trạng thái thực (Actual state) so với trạng thái mong muốn (Desired state). Mất 1 Pod, lập tức tạo bù 1 Pod.",
      wrongExplanations: [
        "",
        "Sai. K8s tự động sửa lỗi, không bắt người dùng làm thủ công.",
        "Sai. Việc xóa 1 Pod con không ảnh hưởng đến cha (Deployment).",
        "Sai. Deployment không tự giảm replicas mong muốn nếu bạn không cấu hình lại nó."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Deployment",
      referenceSectionId: "deployment"
    },
    {
      question: "Để ứng dụng trong Pod lấy được giá trị Mật khẩu Database (từ đối tượng Secret) và sử dụng như biến môi trường, bạn phải làm gì trong file YAML của Pod?",
      options: [
        "Sử dụng env với giá trị valueFrom -> secretKeyRef trỏ đến tên Secret",
        "Ghi trực tiếp chuỗi mã hóa Base64 vào mục env",
        "Mở một port riêng để ứng dụng gọi API đến Kubernetes hỏi mật khẩu",
        "Cấu hình Label của Pod trùng với Label của Secret"
      ],
      correct: 0,
      explanation: "Khai báo `valueFrom: secretKeyRef` sẽ tự động giải mã Base64 của Secret và bơm vào thành 1 biến môi trường cho Container lúc khởi động. Rất an toàn và tiêu chuẩn.",
      wrongExplanations: [
        "",
        "Sai. Ghi trực tiếp Base64 vào khối ENV sẽ lộ mật khẩu nếu có ai xem file cấu hình Deployment.",
        "Sai. Rất phức tạp và phá vỡ quy chuẩn độc lập của container.",
        "Sai. Label không liên quan đến việc truyền dữ liệu cấu hình."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Secret",
      referenceSectionId: "secret"
    },
    {
      question: "Điểm yếu lớn nhất của phương pháp triển khai 'Mệnh lệnh' (Imperative - ví dụ: gõ từng lệnh kubectl) so với phương pháp 'Khai báo' (Declarative - dùng GitOps) là gì?",
      options: [
        "Không lưu lại lịch sử cấu hình (Version Control), khó khăn khi muốn Rollback nếu hệ thống lỗi",
        "Thời gian thực thi lệnh chậm hơn nhiều so với chạy file YAML",
        "Bắt buộc phải có mạng Internet tốc độ cao để lệnh không bị timeout",
        "Không thể tạo được một số đối tượng phức tạp như Deployment"
      ],
      correct: 0,
      explanation: "Gõ lệnh trực tiếp trên terminal sẽ không ai biết bạn đã gõ gì, không có file lưu trữ trên Git để review (Audit), và nếu lỗi thì không biết hệ thống trạng thái cũ trông như thế nào để quay lại (Rollback).",
      wrongExplanations: [
        "",
        "Sai. Thực tế gõ lệnh thường có tốc độ thực thi tương đương (đều gọi qua API).",
        "Sai. Không liên quan đến tốc độ mạng.",
        "Sai. Bạn hoàn toàn có thể dùng lệnh `kubectl create deployment` để tạo."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Triết lý GitOps",
      referenceSectionId: "triết-lý-gitops"
    },
    {
      question: "Thành phần 'Application' (App) trong cấu hình của ArgoCD định nghĩa 2 nguồn thông tin chính nào để đối chiếu đồng bộ?",
      options: [
        "Nguồn (Source Git) và Đích đến (Destination Kubernetes Cluster)",
        "Tên Image Docker và Số lượng Replicas",
        "Thông tin Database và Mật khẩu cấu hình",
        "Nguồn (Source Jenkins) và Đích đến (Destination AWS EC2)"
      ],
      correct: 0,
      explanation: "Mỗi ArgoCD Application cần phải biết nó lấy Code cấu hình từ Repository nào, nhánh nào (Source) và triển khai áp dụng cấu hình đó vào Cluster/Namespace cụ thể nào (Destination).",
      wrongExplanations: [
        "",
        "Sai. Những thông tin này nằm BÊN TRONG file YAML do Git quản lý, ArgoCD quản lý toàn cục file.",
        "Sai. Secret cũng nằm trong Git/K8s, ArgoCD không cấu hình cứng cái này.",
        "Sai. ArgoCD là công cụ chuyên dụng cho Kubernetes, không dùng cho EC2 thuần túy."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "ArgoCD Application",
      referenceSectionId: "argocd-application"
    },
    {
      question: "Nếu một ứng dụng trong ArgoCD báo trạng thái 'Degraded', điều này phản ánh tình trạng gì?",
      options: [
        "Mã cấu hình YAML trên Git hoàn toàn khớp với K8s, nhưng Pod bên trong K8s đang bị lỗi Crash hoặc không khởi động được",
        "ArgoCD không thể kết nối tới Git Repository để kéo cấu hình mới",
        "Có người đã xóa ứng dụng đó trên Kubernetes bằng tay",
        "Phiên bản Git của bạn đã cũ và cần được nâng cấp"
      ],
      correct: 0,
      explanation: "Sync Status (InSync) là trạng thái cấu hình. Còn Health Status (Degraded, Healthy) là trạng thái ứng dụng. 'Degraded' báo hiệu file YAML đã ném vào cluster thành công nhưng Container bên trong chết liên tục (VD: Lỗi image, CrashLoopBackOff).",
      wrongExplanations: [
        "",
        "Sai. Không kết nối được Git sẽ báo trạng thái Sync Status là `Unknown`.",
        "Sai. Nếu xóa tay, ArgoCD sẽ báo Sync Status là `OutOfSync`.",
        "Sai. Không liên quan đến phiên bản phần mềm Git."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Health Status",
      referenceSectionId: "health-status"
    },
    {
      question: "Kiến trúc 'Pull Model' của ArgoCD mang lại ưu điểm Bảo mật nào so với 'Push Model' của Jenkins?",
      options: [
        "ArgoCD cài trong nội mạng K8s tự kéo code, không cần mở cổng tường lửa (Firewall) cho máy chủ bên ngoài truy cập vào cụm K8s",
        "ArgoCD tự động quét mã độc và chặn mọi hành vi cài virus vào image",
        "ArgoCD mã hóa toàn bộ dữ liệu database bằng thuật toán AES-256",
        "ArgoCD ẩn địa chỉ IP của cụm K8s trên mạng Internet toàn cầu"
      ],
      correct: 0,
      explanation: "Mô hình Push (Jenkins) bắt buộc bạn phải cung cấp mật khẩu K8s (kubeconfig) cho Jenkins và mở port Firewall K8s để Jenkins đẩy vào. Mô hình Pull (ArgoCD) thì chiều ngược lại, ArgoCD từ bên trong cụm tự gọi ra ngoài Git, an toàn tuyệt đối.",
      wrongExplanations: [
        "",
        "Sai. Quét mã độc là nhiệm vụ của SonarQube hoặc Trivy.",
        "Sai. ArgoCD không phải phần mềm quản lý Database mã hóa.",
        "Sai. Ẩn IP do cơ chế VPC/NAT Gateway, không phải tính năng của ArgoCD."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Bảo mật GitOps",
      referenceSectionId: "bảo-mật-gitops"
    },
    {
      question: "Định dạng dữ liệu mà các ứng dụng phải phơi bày (expose) ở endpoint `/metrics` để Prometheus có thể đọc được (scrape) trông như thế nào?",
      options: [
        "Dạng văn bản thuần túy (Plain text), mỗi dòng là một metric và giá trị",
        "Dạng đối tượng JavaScript chuẩn (JSON)",
        "Dạng thẻ mở/đóng ngôn ngữ đánh dấu (XML)",
        "Dạng mã nhị phân nén tốc độ cao (Protobuf)"
      ],
      correct: 0,
      explanation: "Prometheus yêu cầu chuẩn hóa dữ liệu Metric theo dạng Text (key-value) rất đơn giản (ví dụ: `http_requests_total{method=\"get\"} 25`). Cách này tiêu tốn ít tài nguyên và dễ dàng tự in ra bằng code.",
      wrongExplanations: [
        "",
        "Sai. Ban đầu Prometheus dùng JSON nhưng sau đó bỏ qua vì parse JSON liên tục rất tốn CPU.",
        "Sai. XML quá rườm rà và cồng kềnh cho giám sát thời gian thực.",
        "Sai. Dù Prometheus hỗ trợ nhận Protobuf nội bộ, nhưng endpoint public từ ứng dụng bắt buộc là Plain Text."
      ],
      referenceFile: "11_Monitoring_Prometheus_Grafana.md",
      referenceSection: "Prometheus Metrics Format",
      referenceSectionId: "prometheus-metrics-format"
    },
    {
      question: "Để theo dõi thông tin tài nguyên sử dụng phần cứng của các Pod trong Kubernetes (CPU/Memory usage), Prometheus kết hợp với thành phần nào sau đây để thu thập dữ liệu?",
      options: [
        "kube-state-metrics",
        "node-exporter",
        "blackbox-exporter",
        "cAdvisor"
      ],
      correct: 3,
      explanation: "cAdvisor (Container Advisor) là một công cụ mã nguồn mở chạy ẩn bên trong Kubelet, chuyên giám sát, phân tích và xuất dữ liệu tài nguyên phần cứng (CPU, RAM) mà từng container đang sử dụng.",
      wrongExplanations: [
        "Sai ở `kube-state-metrics`. Nó dùng để lắng nghe API lấy trạng thái ảo (VD: Có bao nhiêu Pod Ready, Deployment lỗi không), không đo phần cứng.",
        "Sai ở `node-exporter`. Công cụ này thu thập phần cứng của MÁY CHỦ (Linux Host/Node), không đi sâu vào từng Container.",
        "Sai ở `blackbox-exporter`. Dùng để ping HTTP/DNS từ xa xem web có sống không.",
        ""
      ],
      referenceFile: "11_Monitoring_Prometheus_Grafana.md",
      referenceSection: "Các Exporter",
      referenceSectionId: "các-exporter"
    },
    {
      question: "Thách thức lớn nhất khi áp dụng quy trình DevOps vào một công ty mang nặng tính truyền thống (Traditional IT) là gì?",
      options: [
        "Sự thiếu thốn các công cụ và phần mềm miễn phí trên thị trường",
        "Thay đổi văn hóa (Culture), tư duy bảo thủ và cách làm việc tách biệt giữa các phòng ban (Silo)",
        "Hệ thống mạng vật lý và băng thông cáp quang không đủ đáp ứng tốc độ DevOps",
        "Sự thiếu kinh phí để mua các máy chủ ảo đắt tiền trên nền tảng đám mây"
      ],
      correct: 1,
      explanation: "DevOps là 80% Văn hóa, 20% Công cụ. Bức tường lớn nhất là 'Văn hóa đổ lỗi' (Silo) giữa đội Code và đội Vận hành. Nếu không thay đổi được tư duy lãnh đạo và con người, việc mua tool xịn cũng vô ích.",
      wrongExplanations: [
        "Sai. Thế giới mã nguồn mở ngập tràn công cụ DevOps miễn phí (Git, Jenkins, Docker).",
        "",
        "Sai. DevOps không yêu cầu băng thông mạng khổng lồ chuyên biệt.",
        "Sai. Bạn hoàn toàn có thể chạy DevOps bằng các máy chủ ảo giá rẻ nội bộ."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "Văn hóa DevOps",
      referenceSectionId: "văn-hóa-devops"
    },
    {
      question: "Khái niệm 'Pipeline as Code' (Mã hóa đường ống) mang lại điều gì cho quy trình DevOps?",
      options: [
        "Biến định nghĩa các bước Build, Test, Deploy thành một file văn bản lưu trong Git để quản lý thay đổi và tái sử dụng",
        "Che giấu các dòng mã nguồn của dự án thành dạng mã hóa để tránh bị ăn cắp bởi hacker",
        "Chuyển ngôn ngữ lập trình của dự án từ Java sang ngôn ngữ kịch bản Bash Shell",
        "Buộc lập trình viên phải viết tài liệu giải thích từng dòng code (Comment) trong ứng dụng"
      ],
      correct: 0,
      explanation: "Ví dụ như Jenkinsfile hay GitHub Actions (.yml). Thay vì bấm chuột cấu hình giao diện UI dễ quên, ta dùng Code để viết ra các bước đó. Dễ lưu trữ, kiểm tra lỗi và đồng bộ hóa qua Git.",
      wrongExplanations: [
        "",
        "Sai. 'Mã hóa' ở đây mang ý nghĩa Code-hóa (dùng code định nghĩa) chứ không phải Mã hóa bảo mật (Encryption).",
        "Sai. Ngôn ngữ dự án ứng dụng hoàn toàn không liên quan.",
        "Sai. Pipeline không ép buộc việc comment code ứng dụng."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "Pipeline as Code",
      referenceSectionId: "pipeline-as-code"
    },
    {
      question: "Sự khác biệt rõ ràng nhất giữa Continuous Delivery (CD - Chuyển giao) và Continuous Deployment (CD - Triển khai) là gì?",
      options: [
        "Delivery yêu cầu sự phê duyệt thủ công (nhấn nút) trước khi lên Production, Deployment thì tự động đẩy thẳng lên 100%",
        "Delivery dùng cho ứng dụng Web, Deployment dùng cho phần mềm Mobile (iOS/Android)",
        "Delivery chỉ chạy trên môi trường Linux, Deployment hỗ trợ hệ thống Windows",
        "Delivery sử dụng phần mềm Jenkins, Deployment sử dụng công cụ ArgoCD"
      ],
      correct: 0,
      explanation: "Trong Continuous Delivery, hệ thống Build và Test xong sẽ tự đứng chờ ở cửa (sẵn sàng lên Production). Việc mở cửa (Deploy) cần có Quản lý bấm duyệt. Trong Continuous Deployment, mọi thứ từ Code -> Production tự động hoàn toàn (không có ai xét duyệt).",
      wrongExplanations: [
        "",
        "Sai. Hai khái niệm không phụ thuộc vào nền tảng thiết bị đầu cuối.",
        "Sai. Môi trường hệ điều hành không quyết định định nghĩa này.",
        "Sai. Jenkins và ArgoCD đều có thể làm cả hai kiểu CD nếu cấu hình đúng."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "CI/CD Pipeline",
      referenceSectionId: "cicd-pipeline"
    },
    {
      question: "Lợi ích quan trọng của việc đóng gói hệ thống dưới dạng Container Image (như Docker Image) là gì?",
      options: [
        "Tính bất biến (Immutability), đảm bảo hệ thống chạy giống y hệt nhau trên cả máy Dev, máy Test và Production",
        "Tự động sinh ra các đoạn mã lệnh logic cho ứng dụng nếu Dev viết thiếu",
        "Nâng cao tốc độ kết nối băng thông Internet cho người dùng truy cập web",
        "Tính bảo mật tuyệt đối 100%, không thể bị can thiệp bởi mã độc ransomware"
      ],
      correct: 0,
      explanation: "Image chứa toàn bộ ứng dụng, thư viện, biến môi trường. Điều này tiêu diệt dứt điểm câu nói 'Code chạy ngon trên máy em mà lên server bị lỗi' (It works on my machine).",
      wrongExplanations: [
        "",
        "Sai. Container không tự viết code logic thay con người.",
        "Sai. Container không can thiệp vào tầng mạng vật lý ISP.",
        "Sai. Mặc dù cô lập nhưng Container nếu cấu hình sai (VD: chạy quyền root) vẫn có thể dính mã độc."
      ],
      referenceFile: "04_Docker_Containers.md",
      referenceSection: "Tính bất biến (Immutability)",
      referenceSectionId: "tính-bất-biến-immutability"
    }
  ]
};

essaySets['essay_on_tap_8'] = {
  title: "Tự Luận - Đề Tổng Hợp 08",
  description: "2 Câu tự luận nâng cao (Kiểm tra kỹ năng Troubleshooting).",
  questions: [
    {
      question: "Trong Kubernetes, khi bạn kiểm tra lệnh `kubectl get pods` và phát hiện một Pod ở trạng thái `CrashLoopBackOff`. Hãy trình bày nguyên nhân phổ biến và cách tiếp cận từng bước (các câu lệnh) để bạn tìm ra lỗi.",
      answer: "<h3>1. Nguyên nhân phổ biến:</h3><ul><li>Ứng dụng bên trong container khởi động gặp lỗi (thiếu biến môi trường, kết nối Database bị sai thông tin, lỗi cú pháp code).</li><li>Container chạy xong tác vụ và thoát ngay lập tức (Exit Code khác 0).</li><li>Cấu hình Liveness/Readiness Probe quá khắt khe khiến K8s hiểu lầm ứng dụng bị treo và liên tục kill nó.</li><li>Lỗi thiếu tài nguyên (Out Of Memory - OOMKilled) khiến node ép đóng container.</li></ul><h3>2. Cách tiếp cận Troubleshooting:</h3><ul><li><b>Bước 1:</b> Chạy <code>kubectl describe pod &lt;tên_pod&gt;</code> và đọc mục <b>Events</b> ở cuối để xem K8s báo lỗi gì (VD: FailedScheduling, OOMKilled, PullImageError).</li><li><b>Bước 2:</b> Chạy <code>kubectl logs &lt;tên_pod&gt;</code> (hoặc thêm cờ <code>--previous</code> nếu pod đã khởi động lại) để đọc log trực tiếp từ phần mềm in ra.</li><li><b>Bước 3:</b> Nếu cần vào tận nơi, chạy <code>kubectl exec -it &lt;tên_pod&gt; -- /bin/sh</code> để chui vào trong container kiểm tra file cấu hình (nếu container đang ráng sống được vài giây).</li></ul>",
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Troubleshooting Cơ Bản",
      referenceSectionId: "troubleshooting-cơ-bản"
    },
    {
      question: "Giải thích khái niệm 'Single Source of Truth' trong mô hình quản lý hạ tầng GitOps. Nếu một quản trị viên tự ý sửa port của ứng dụng trực tiếp bằng giao diện Web UI của Kubernetes, điều gì sẽ xảy ra trong hệ thống GitOps (như ArgoCD)?",
      answer: "<h3>1. Khái niệm 'Single Source of Truth':</h3><p>Trong GitOps, Git Repository là nguồn chân lý duy nhất và tối cao. Mọi trạng thái mong muốn của ứng dụng, cấu hình mạng, tài nguyên hệ thống bắt buộc phải được khai báo bằng code (YAML) và push lên Git. Các thao tác trực tiếp bằng tay đều được coi là hành vi phá hoại tính nhất quán.</p><h3>2. Điều gì sẽ xảy ra khi sửa trực tiếp trên Web UI K8s:</h3><ul><li>ArgoCD liên tục quét trạng thái thực tế của K8s. Nó sẽ phát hiện ra port hiện tại (do Admin mới đổi tay) <b>KHÔNG KHỚP</b> với cấu hình port trong Git.</li><li>Trạng thái đồng bộ (Sync Status) của ứng dụng lập tức chuyển sang màu vàng: <code>OutOfSync</code> (Lệch pha).</li><li><b>Nếu bật chế độ Auto-Sync (Kèm Self-Heal):</b> ArgoCD sẽ lập tức khôi phục (Rollback) lại cài đặt Port trong K8s về đúng giá trị ghi trên Git. Hành động đổi tay của Admin bị ghi đè không thương tiếc, hệ thống duy trì được tính ổn định.</li><li><b>Nếu tắt chế độ Auto-Sync:</b> ArgoCD chỉ cảnh báo báo động đỏ trên giao diện để team biết có người vừa can thiệp trái phép, và chờ lệnh thủ công để quyết định ghi đè lại hay không.</li></ul>",
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Triết lý GitOps",
      referenceSectionId: "triết-lý-gitops"
    }
  ]
};

// Auto format wrongExplanations to have empty string for correct option in Set 08
if (quizSets['on_tap_8']) {
  quizSets['on_tap_8'].questions.forEach(q => {
    if (q.wrongExplanations && q.wrongExplanations.length === 3) {
      q.wrongExplanations.splice(q.correct, 0, "");
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Fixed Set 06 question 20 and Generated Set 08.');
