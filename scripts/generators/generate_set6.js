const fs = require('fs');
const path = require('path');

const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';
let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

quizSets['on_tap_6'] = {
  title: "Bộ Đề Tổng Hợp 06 (Chuẩn Đề Thi)",
  description: "35 Câu trắc nghiệm bám sát cấu trúc đề thi kỳ trước.",
  questions: [
    {
      question: "Trong Git, lệnh nào được sử dụng để sao chép một repository từ remote server (như GitHub) về máy tính cục bộ?",
      options: ["git init", "git pull", "git clone", "git copy"],
      correct: 2,
      explanation: "Lệnh `git clone` tạo ra một bản sao hoàn chỉnh của remote repository về máy local, bao gồm toàn bộ lịch sử commit.",
      wrongExplanations: [
        "`git init` dùng để khởi tạo một repository mới hoàn toàn trống rỗng trên máy local.",
        "`git pull` dùng để lấy các thay đổi mới nhất từ remote và gộp vào nhánh hiện tại, không phải để tải toàn bộ repo từ đầu.",
        "`git copy` không phải là một lệnh hợp lệ của Git."
      ],
      referenceFile: "02_Git_GitHub.md",
      referenceSection: "Các lệnh cơ bản",
      referenceSectionId: "các-lệnh-cơ-bản"
    },
    {
      question: "Nếu bạn đang ở nhánh `feature` và muốn gộp các thay đổi từ nhánh `main` vào `feature`, bạn sử dụng lệnh nào?",
      options: ["git merge feature", "git merge main", "git rebase feature", "git checkout main"],
      correct: 1,
      explanation: "Khi đang đứng ở nhánh `feature`, lệnh `git merge main` sẽ lấy các thay đổi từ `main` và gộp vào `feature`.",
      wrongExplanations: [
        "`git merge feature` sẽ cố gắng gộp nhánh `feature` vào chính nó (vô nghĩa).",
        "`git rebase feature` không gộp nhánh main vào, mà cố gắng rebase dựa trên feature.",
        "`git checkout main` chỉ đơn giản là chuyển sang nhánh `main`, không thực hiện việc gộp."
      ],
      referenceFile: "02_Git_GitHub.md",
      referenceSection: "Branching và Merging",
      referenceSectionId: "branching-và-merging"
    },
    {
      question: "Terraform là công cụ thuộc phân loại nào trong hệ sinh thái DevOps?",
      options: ["Configuration Management", "Infrastructure Provisioning (IaC)", "Continuous Integration", "Container Orchestration"],
      correct: 1,
      explanation: "Terraform là công cụ Infrastructure as Code (IaC) chuyên dùng để khởi tạo và quản lý hạ tầng đám mây (Provisioning).",
      wrongExplanations: [
        "Configuration Management là lĩnh vực của Ansible, Chef, Puppet (cấu hình phần mềm bên trong server).",
        "Continuous Integration là lĩnh vực của Jenkins, GitHub Actions.",
        "Container Orchestration là lĩnh vực của Kubernetes, Docker Swarm."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Terraform là gì?",
      referenceSectionId: "terraform-là-gì"
    },
    {
      question: "Trong vòng đời làm việc của Terraform (Terraform Workflow), bước nào chịu trách nhiệm tải về các provider plugins cần thiết?",
      options: ["terraform init", "terraform plan", "terraform apply", "terraform validate"],
      correct: 0,
      explanation: "`terraform init` khởi tạo thư mục làm việc, tải về provider plugins và thiết lập backend.",
      wrongExplanations: [
        "`terraform plan` chỉ xem trước các thay đổi sẽ được tạo.",
        "`terraform apply` thực thi việc tạo mới, sửa đổi hoặc xóa tài nguyên.",
        "`terraform validate` kiểm tra cú pháp của file cấu hình có hợp lệ hay không."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Vòng đời làm việc",
      referenceSectionId: "vòng-đời-làm-việc"
    },
    {
      question: "File `terraform.tfstate` có vai trò gì?",
      options: [
        "Lưu trữ mã nguồn cấu hình hạ tầng",
        "Lưu trữ trạng thái hiện tại của hạ tầng thực tế",
        "Định nghĩa các biến môi trường",
        "Cấu hình giao diện người dùng"
      ],
      correct: 1,
      explanation: "Terraform sử dụng state file (`terraform.tfstate`) để theo dõi các tài nguyên đã tạo, so sánh cấu hình với thực tế để đưa ra quyết định thay đổi.",
      wrongExplanations: [
        "Mã nguồn cấu hình hạ tầng được lưu trong các file `.tf`.",
        "Biến môi trường được lưu trong file `terraform.tfvars` hoặc các file biến khác.",
        "Terraform không cấu hình giao diện người dùng, nó quản lý hạ tầng đám mây."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Terraform State",
      referenceSectionId: "terraform-state"
    },
    {
      question: "Trong Terraform, nếu muốn xóa toàn bộ hạ tầng đã tạo, lệnh nào được sử dụng?",
      options: ["terraform delete", "terraform remove", "terraform destroy", "terraform clean"],
      correct: 2,
      explanation: "Lệnh `terraform destroy` được sử dụng để xóa bỏ tất cả các tài nguyên hạ tầng đã được cấu hình và tạo ra bởi Terraform.",
      wrongExplanations: [
        "`terraform delete` không phải là lệnh hợp lệ.",
        "`terraform remove` không tồn tại trong tập lệnh chuẩn.",
        "`terraform clean` không có trong Terraform, thường được dùng trong các công cụ build như Maven."
      ],
      referenceFile: "10_Terraform.md",
      referenceSection: "Các lệnh cơ bản",
      referenceSectionId: "các-lệnh-cơ-bản"
    },
    {
      question: "Thành phần nào của Jenkins chịu trách nhiệm lưu trữ cấu hình, giao diện người dùng và điều phối các công việc (Jobs)?",
      options: ["Jenkins Node", "Jenkins Agent", "Jenkins Controller (Master)", "Jenkins Executor"],
      correct: 2,
      explanation: "Jenkins Controller (trước đây gọi là Master) là trung tâm điều khiển, lưu trữ cấu hình, plugin và phân phối task cho các Agent.",
      wrongExplanations: [
        "Jenkins Node/Agent là máy con thực thi trực tiếp các tác vụ (build, test) do Controller giao phó.",
        "Jenkins Executor là một luồng (thread) chạy trên Agent để thực hiện build.",
        "Cả Node, Agent và Executor đều không đảm nhận việc cấu hình giao diện hay điều phối toàn cục."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Kiến trúc Jenkins",
      referenceSectionId: "kiến-trúc-jenkins"
    },
    {
      question: "Jenkins Pipeline được định nghĩa bằng ngôn ngữ nào?",
      options: ["Python", "Groovy", "Bash", "JavaScript"],
      correct: 1,
      explanation: "Jenkins Pipeline được viết dưới dạng mã code (Jenkinsfile) sử dụng cú pháp ngôn ngữ Groovy.",
      wrongExplanations: [
        "Python thường được dùng để viết script automation, không phải ngôn ngữ định nghĩa Jenkins Pipeline.",
        "Bash dùng cho shell script trên Linux, có thể gọi bên trong Pipeline nhưng không dùng để cấu trúc Pipeline.",
        "JavaScript dùng nhiều trong web frontend hoặc Node.js, không dùng cho Jenkinsfile."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Jenkins Pipeline",
      referenceSectionId: "jenkins-pipeline"
    },
    {
      question: "Trong mô hình CI/CD của Jenkins, Webhook có chức năng gì?",
      options: [
        "Bảo vệ server Jenkins khỏi tấn công DDoS",
        "Tự động gửi thông báo từ Git (GitHub/GitLab) đến Jenkins khi có commit/push mới",
        "Tải source code từ Jenkins về máy local",
        "Phân quyền truy cập cho người dùng Jenkins"
      ],
      correct: 1,
      explanation: "Webhook là cơ chế để GitHub/GitLab chủ động gọi API (bắn sự kiện) sang Jenkins ngay khi có code mới, giúp kích hoạt pipeline tự động (Continuous Integration).",
      wrongExplanations: [
        "Bảo vệ DDoS là nhiệm vụ của Firewall/WAF, không phải Webhook.",
        "Tải code là lệnh `git pull` hoặc thao tác clone, không liên quan đến Webhook.",
        "Phân quyền người dùng do Role-Based Access Control (RBAC) xử lý."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Triggering Pipeline",
      referenceSectionId: "triggering-pipeline"
    },
    {
      question: "Giai đoạn (Stage) nào thường KHÔNG nằm trong một quy trình Continuous Integration (CI) tiêu chuẩn?",
      options: ["Build (Biên dịch mã nguồn)", "Test (Chạy Unit Test)", "Deploy to Production (Triển khai thực tế)", "Code Analysis (Kiểm tra chất lượng code)"],
      correct: 2,
      explanation: "Deploy to Production thuộc về quy trình Continuous Deployment/Delivery (CD), không nằm trong CI (chỉ tập trung tích hợp, build và test).",
      wrongExplanations: [
        "Build là bước cơ bản đầu tiên của CI để đảm bảo code dịch thành công.",
        "Test giúp phát hiện lỗi sớm khi code mới được đưa lên.",
        "Code Analysis (như SonarQube) là chuẩn mực trong CI để kiểm tra lỗi bảo mật hoặc syntax."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "CI/CD Pipeline",
      referenceSectionId: "cicd-pipeline"
    },
    {
      question: "AWS EC2 (Elastic Compute Cloud) cung cấp dịch vụ gì?",
      options: ["Lưu trữ đối tượng (Object Storage)", "Máy chủ ảo (Virtual Server)", "Quản lý cơ sở dữ liệu quan hệ", "Mạng riêng ảo"],
      correct: 1,
      explanation: "AWS EC2 cung cấp máy chủ ảo hóa trên đám mây, cho phép người dùng chạy các ứng dụng như một máy tính thực thụ.",
      wrongExplanations: [
        "Lưu trữ đối tượng là dịch vụ Amazon S3.",
        "Quản lý cơ sở dữ liệu quan hệ là dịch vụ Amazon RDS.",
        "Mạng riêng ảo là dịch vụ Amazon VPC."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "AWS Services",
      referenceSectionId: "aws-services"
    },
    {
      question: "Dịch vụ lưu trữ Object Storage nổi tiếng của AWS là gì?",
      options: ["EBS (Elastic Block Store)", "EFS (Elastic File System)", "S3 (Simple Storage Service)", "RDS (Relational Database Service)"],
      correct: 2,
      explanation: "Amazon S3 là dịch vụ lưu trữ đối tượng (Object Storage) cung cấp khả năng lưu trữ vô hạn cho file, hình ảnh, video, backup.",
      wrongExplanations: [
        "EBS cung cấp Block Storage (như ổ cứng cắm vào máy ảo EC2).",
        "EFS cung cấp File Storage (hệ thống file chia sẻ qua mạng NFS).",
        "RDS dùng cho cơ sở dữ liệu có cấu trúc (SQL)."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "AWS Storage",
      referenceSectionId: "aws-storage"
    },
    {
      question: "Trong kiến trúc Azure, Resource Group đóng vai trò gì?",
      options: [
        "Một máy chủ vật lý chứa các máy ảo",
        "Một kho lưu trữ mã nguồn tương tự GitHub",
        "Một thùng chứa logic để gom nhóm và quản lý các tài nguyên liên quan",
        "Một công cụ giám sát hiệu suất"
      ],
      correct: 2,
      explanation: "Azure Resource Group là một container logic dùng để quản lý vòng đời và gom nhóm các tài nguyên (như VM, Database, VNet) của một dự án với nhau.",
      wrongExplanations: [
        "Máy chủ vật lý là hạ tầng ngầm của Azure, người dùng không quản lý trực tiếp.",
        "Kho lưu trữ mã nguồn là Azure Repos (trong Azure DevOps).",
        "Công cụ giám sát hiệu suất là Azure Monitor."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "Azure Concepts",
      referenceSectionId: "azure-concepts"
    },
    {
      question: "Dịch vụ nào của Azure tương đương với AWS EC2?",
      options: ["Azure Blob Storage", "Azure SQL Database", "Azure Virtual Machines (VM)", "Azure App Service"],
      correct: 2,
      explanation: "Azure VM cung cấp máy chủ ảo (IaaS), là đối trọng trực tiếp của AWS EC2.",
      wrongExplanations: [
        "Azure Blob Storage tương đương với AWS S3 (Object Storage).",
        "Azure SQL Database tương đương với AWS RDS.",
        "Azure App Service tương đương với AWS Elastic Beanstalk (PaaS)."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "So sánh AWS và Azure",
      referenceSectionId: "so-sánh-aws-và-azure"
    },
    {
      question: "Trong Docker Swarm, Node đóng vai trò điều khiển, phân bổ task và quản lý trạng thái của cluster gọi là gì?",
      options: ["Worker Node", "Manager Node", "Master Node", "Leader Node"],
      correct: 1,
      explanation: "Manager Node là nút quản lý chính trong Docker Swarm, thực hiện điều phối container, theo dõi trạng thái và duy trì cluster.",
      wrongExplanations: [
        "Worker Node chỉ nhận lệnh và chạy các container (task) được giao.",
        "Master Node là thuật ngữ thường dùng trong Kubernetes, trong Swarm gọi là Manager.",
        "Leader Node là một Manager được bầu ra bằng thuật toán Raft để trực tiếp ghi nhận thay đổi, nhưng gọi chung chức năng vẫn là Manager Node."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Kiến trúc Docker Swarm",
      referenceSectionId: "kiến-trúc-docker-swarm"
    },
    {
      question: "Docker Swarm sử dụng thuật toán nào để đảm bảo tính đồng thuận (consensus) giữa các Manager Node?",
      options: ["Paxos", "Raft", "Gossip", "Round Robin"],
      correct: 1,
      explanation: "Docker Swarm sử dụng thuật toán Raft Consensus để quản lý trạng thái cluster một cách nhất quán giữa các Manager Nodes, đảm bảo luôn có 1 Leader.",
      wrongExplanations: [
        "Paxos cũng là thuật toán đồng thuận nhưng phức tạp hơn, Swarm dùng Raft.",
        "Gossip protocol dùng cho truyền thông mạng (overlay network) giữa các node, không phải để bầu Leader.",
        "Round Robin là thuật toán cân bằng tải (load balancing)."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Thuật toán Raft",
      referenceSectionId: "thuật-toán-raft"
    },
    {
      question: "Khái niệm 'Service' trong Docker Swarm định nghĩa điều gì?",
      options: [
        "Một container duy nhất đang chạy",
        "Khai báo trạng thái mong muốn của ứng dụng (số lượng replica, image, port) để chạy trên cluster",
        "Một công cụ giám sát mạng",
        "Một kho lưu trữ image nội bộ"
      ],
      correct: 1,
      explanation: "Service là khái niệm trung tâm trong Swarm, cho phép bạn định nghĩa ứng dụng muốn chạy (image gì, mở port nào, cần bao nhiêu bản sao - replicas).",
      wrongExplanations: [
        "Một container đơn lẻ được gọi là một Task trong Swarm, Service quản lý nhiều Task.",
        "Công cụ giám sát mạng không liên quan đến Service.",
        "Kho lưu trữ image là Docker Registry."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Các khái niệm chính",
      referenceSectionId: "các-khái-niệm-chính"
    },
    {
      question: "Tính năng 'Routing Mesh' trong Docker Swarm có tác dụng gì?",
      options: [
        "Chặn các truy cập từ bên ngoài vào cluster",
        "Cho phép truy cập dịch vụ thông qua bất kỳ Node nào trong cluster, kể cả Node không chạy container đó",
        "Tự động tăng số lượng container khi CPU quá tải",
        "Đồng bộ hóa dữ liệu giữa các ổ cứng vật lý"
      ],
      correct: 1,
      explanation: "Routing Mesh phân giải yêu cầu mạng: Bạn có thể truy cập port được publish trên bất kỳ IP Node nào trong Swarm, nó sẽ tự động định tuyến đến Node đang chứa container thực thi.",
      wrongExplanations: [
        "Chặn truy cập là nhiệm vụ của Firewall.",
        "Tự động tăng container là Auto-Scaling, Swarm không tự làm điều này theo CPU mặc định.",
        "Đồng bộ dữ liệu ổ cứng là việc của hệ thống lưu trữ phân tán (như GlusterFS)."
      ],
      referenceFile: "03_Docker_Swarm.md",
      referenceSection: "Routing Mesh",
      referenceSectionId: "routing-mesh"
    },
    {
      question: "Thành phần nhỏ nhất có thể được triển khai (deploy) và quản lý trong Kubernetes là gì?",
      options: ["Container", "Node", "Pod", "Service"],
      correct: 2,
      explanation: "Trong K8s, Pod là đơn vị tính toán nhỏ nhất có thể tạo và quản lý. Một Pod có thể chứa một hoặc nhiều container chia sẻ chung mạng và không gian lưu trữ.",
      wrongExplanations: [
        "Container là công nghệ cốt lõi nhưng K8s không quản lý container trực tiếp mà bọc nó trong Pod.",
        "Node là máy chủ vật lý hoặc máy ảo, là nơi chạy các Pod.",
        "Service là thành phần mạng giúp định tuyến traffic vào các Pod."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Pod",
      referenceSectionId: "pod"
    },
    {
      question: "Control Plane của Kubernetes bao gồm các thành phần nào?",
      options: [
        "kubelet, kube-proxy, Container Runtime",
        "kube-apiserver, etcd, kube-scheduler, kube-controller-manager",
        "Pod, Deployment, Service, Ingress",
        "Docker, containerd, CRI-O"
      ],
      correct: 1,
      explanation: "Control Plane (Master Node) chứa bộ não của cluster gồm: API Server (giao tiếp), etcd (lưu trạng thái), Scheduler (lập lịch Pod), Controller Manager (quản lý trạng thái).",
      wrongExplanations: [
        "kubelet, kube-proxy, Container Runtime là các thành phần của Worker Node.",
        "Pod, Deployment... là các đối tượng (Resources) được tạo trong cluster.",
        "Docker, containerd là các Container Runtime."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Kiến trúc Kubernetes",
      referenceSectionId: "kiến-trúc-kubernetes"
    },
    {
      question: "Đối tượng (Resource) nào trong K8s được dùng để đảm bảo luôn có số lượng Pod (replicas) nhất định đang chạy và hỗ trợ Rolling Update?",
      options: ["DaemonSet", "StatefulSet", "Deployment", "Job"],
      correct: 2,
      explanation: "Deployment quản lý ReplicaSet để đảm bảo số lượng bản sao, đồng thời cung cấp khả năng cập nhật không gián đoạn (Rolling Update) và Rollback cho ứng dụng stateless.",
      wrongExplanations: [
        "DaemonSet đảm bảo mỗi Node chạy đúng 1 Pod.",
        "StatefulSet dùng cho ứng dụng có trạng thái (Database).",
        "Job dùng để chạy các tác vụ một lần rồi kết thúc."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Deployment",
      referenceSectionId: "deployment"
    },
    {
      question: "Để gán một IP cố định hoặc một DNS name giúp các Pod giao tiếp với nhau ổn định (vì Pod IP thường xuyên thay đổi), ta dùng resource nào?",
      options: ["Ingress", "Service", "ConfigMap", "Secret"],
      correct: 1,
      explanation: "Service cung cấp một địa chỉ IP ảo và DNS ổn định để định tuyến lưu lượng mạng (traffic) đến một nhóm các Pod đang chạy.",
      wrongExplanations: [
        "Ingress cấu hình định tuyến từ bên ngoài internet vào Service.",
        "ConfigMap dùng để lưu cấu hình môi trường.",
        "Secret dùng lưu dữ liệu nhạy cảm (mật khẩu)."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Service",
      referenceSectionId: "service"
    },
    {
      question: "Namespace trong Kubernetes có tác dụng chính là gì?",
      options: [
        "Cô lập không gian tên ảo để phân chia cụm (cluster) lớn thành nhiều cụm nhỏ logic",
        "Tạo ra mạng riêng ảo (VPC) cho các Pod",
        "Chia sẻ dữ liệu (volume) giữa nhiều ứng dụng khác nhau",
        "Giám sát log của các container"
      ],
      correct: 0,
      explanation: "Namespace tạo ra các không gian tách biệt trong cùng một cluster để quản lý tài nguyên hiệu quả, thường chia theo dự án, môi trường (dev, test, prod).",
      wrongExplanations: [
        "Mạng riêng ảo do Network Policy hoặc CNI xử lý.",
        "Chia sẻ dữ liệu dùng Persistent Volume (PV).",
        "Giám sát log dùng fluentd hoặc ELK stack."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Namespace",
      referenceSectionId: "namespace"
    },
    {
      question: "Loại Service nào trong Kubernetes cho phép ứng dụng của bạn được truy cập trực tiếp từ mạng bên ngoài (Internet) thông qua một cổng ngẫu nhiên trên mỗi Node (thường từ 30000-32767)?",
      options: ["ClusterIP", "NodePort", "LoadBalancer", "ExternalName"],
      correct: 1,
      explanation: "NodePort mở một port cố định trên mỗi Node của cluster. Bất kỳ traffic nào gửi tới `<NodeIP>:<NodePort>` đều được chuyển đến Service.",
      wrongExplanations: [
        "ClusterIP chỉ cho phép truy cập nội bộ trong cluster.",
        "LoadBalancer yêu cầu hạ tầng Cloud cung cấp Load Balancer riêng tư.",
        "ExternalName map service K8s ra một domain bên ngoài."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Service Types",
      referenceSectionId: "service-types"
    },
    {
      question: "Để lưu trữ các cấu hình bảo mật như Mật khẩu Database, API Keys trong Kubernetes mà không lộ trong Pod YAML, ta nên dùng gì?",
      options: ["ConfigMap", "Environment Variable", "Secret", "Volume"],
      correct: 2,
      explanation: "Secret là đối tượng chuyên dùng để lưu trữ dữ liệu nhạy cảm một cách an toàn (mã hóa Base64) thay vì hardcode trực tiếp.",
      wrongExplanations: [
        "ConfigMap dùng cho cấu hình không nhạy cảm (plain text).",
        "Environment Variable nếu ghi thẳng vào YAML sẽ bị lộ.",
        "Volume chỉ là nơi gắn ổ đĩa lưu trữ, không dùng quản lý cấu hình mật khẩu trực tiếp."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Secret & ConfigMap",
      referenceSectionId: "secret--configmap"
    },
    {
      question: "GitOps là gì?",
      options: [
        "Một phiên bản nâng cấp của Git",
        "Một mô hình vận hành trong đó Git được dùng làm nguồn chân lý duy nhất (Single Source of Truth) cho cơ sở hạ tầng và ứng dụng",
        "Một lệnh đặc biệt trong GitHub",
        "Một phần mềm quản lý container"
      ],
      correct: 1,
      explanation: "GitOps áp dụng quy trình Git (PR, Code Review, Commit) vào việc quản lý hạ tầng và deploy. Mọi trạng thái mong muốn đều nằm trong Git.",
      wrongExplanations: [
        "GitOps là triết lý/mô hình, không phải phần mềm nâng cấp.",
        "Không phải là lệnh trong GitHub.",
        "ArgoCD/Flux là phần mềm GitOps quản lý container, GitOps bản thân nó là mô hình."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "GitOps là gì?",
      referenceSectionId: "gitops-là-gì"
    },
    {
      question: "ArgoCD thuộc loại công cụ CI/CD nào?",
      options: ["Continuous Integration (CI)", "Continuous Deployment (CD) theo mô hình Push", "Continuous Deployment (CD) theo mô hình Pull", "Code Quality Analysis"],
      correct: 2,
      explanation: "ArgoCD sử dụng mô hình Pull: nó chạy bên trong cluster Kubernetes, liên tục theo dõi (pull) Git repository và tự động đồng bộ (sync) K8s cluster sao cho giống với Git.",
      wrongExplanations: [
        "ArgoCD không làm CI (build code, chạy test).",
        "Mô hình Push là Jenkins/GitHub Actions đẩy thẳng lệnh `kubectl apply` vào cluster. ArgoCD chủ động kéo (Pull) thay vì bị đẩy.",
        "Phân tích chất lượng code là SonarQube."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "ArgoCD Architecture",
      referenceSectionId: "argocd-architecture"
    },
    {
      question: "Trạng thái 'OutOfSync' trong ArgoCD nghĩa là gì?",
      options: [
        "Git repository bị xóa",
        "Trạng thái hiện tại trong Kubernetes cluster KHÔNG khớp với cấu hình được lưu trong Git",
        "ArgoCD bị mất kết nối mạng",
        "Ứng dụng đang bị lỗi crashLoopBackOff"
      ],
      correct: 1,
      explanation: "Khi có ai đó sửa trực tiếp trên K8s hoặc có code mới trên Git chưa được áp dụng, ArgoCD sẽ phát hiện sự khác biệt và báo trạng thái `OutOfSync`.",
      wrongExplanations: [
        "Repo bị xóa sẽ báo lỗi kết nối Repository.",
        "Mất kết nối sẽ báo Unknown hoặc Error.",
        "CrashLoopBackOff làm ứng dụng Degraded, cấu hình vẫn có thể InSync."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Synchronization",
      referenceSectionId: "synchronization"
    },
    {
      question: "Tính năng 'Self-Heal' trong ArgoCD có tác dụng gì?",
      options: [
        "Tự khởi động lại máy chủ (Node) khi bị treo",
        "Tự động vá lỗi bảo mật mã nguồn",
        "Tự động ghi đè mọi thay đổi thủ công trên K8s cluster để trả hệ thống về đúng trạng thái khai báo trên Git",
        "Tự động xóa các file rác trong Git"
      ],
      correct: 2,
      explanation: "Nếu có người tự ý gõ lệnh `kubectl edit` thay đổi cấu hình, Self-Heal của ArgoCD sẽ lập tức khôi phục (rollback) lại theo đúng file YAML trên Git.",
      wrongExplanations: [
        "K8s Auto-Scaler xử lý Node, không phải ArgoCD.",
        "Việc vá lỗi mã nguồn là công việc của lập trình viên và DevSecOps.",
        "ArgoCD chỉ đọc (Read-only) từ Git, không tự xóa file."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Self-Healing",
      referenceSectionId: "self-healing"
    },
    {
      question: "Prometheus thu thập (scrape) dữ liệu theo mô hình nào?",
      options: ["Push Model", "Pull Model", "Event-Driven", "Streaming"],
      correct: 1,
      explanation: "Prometheus chủ động gọi HTTP GET (gọi là scrape) đến các endpoint `/metrics` của ứng dụng để lấy dữ liệu (Pull Model).",
      wrongExplanations: [
        "Push Model (Agent đẩy dữ liệu lên server) là cách hoạt động của InfluxDB, Datadog.",
        "Event-Driven là kiến trúc xử lý sự kiện.",
        "Streaming là truyền dữ liệu liên tục."
      ],
      referenceFile: "11_Monitoring_Prometheus_Grafana.md",
      referenceSection: "Kiến trúc Prometheus",
      referenceSectionId: "kiến-trúc-prometheus"
    },
    {
      question: "Ngôn ngữ truy vấn dữ liệu độc quyền được sử dụng trong Prometheus là gì?",
      options: ["SQL", "NoSQL", "PromQL", "GraphQL"],
      correct: 2,
      explanation: "Prometheus Query Language (PromQL) cho phép chọn lọc và tổng hợp dữ liệu chuỗi thời gian (time-series) theo thời gian thực.",
      wrongExplanations: [
        "SQL dùng cho Database quan hệ (MySQL).",
        "NoSQL là khái niệm chung (MongoDB).",
        "GraphQL dùng cho API."
      ],
      referenceFile: "11_Monitoring_Prometheus_Grafana.md",
      referenceSection: "PromQL",
      referenceSectionId: "promql"
    },
    {
      question: "Theo triết lý DevOps (mô hình CAMS), chữ 'A' đại diện cho điều gì?",
      options: ["Automation (Tự động hóa)", "Agile (Linh hoạt)", "Application (Ứng dụng)", "Architecture (Kiến trúc)"],
      correct: 0,
      explanation: "CAMS = Culture (Văn hóa), Automation (Tự động hóa), Measurement (Đo lường), Sharing (Chia sẻ).",
      wrongExplanations: [
        "Agile là một phương pháp luận phát triển phần mềm có liên quan nhưng không nằm trong chữ A của CAMS.",
        "Application không liên quan.",
        "Architecture không liên quan."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "Nguyên tắc CAMS",
      referenceSectionId: "nguyên-tắc-cams"
    },
    {
      question: "Infrastructure as Code (IaC) mang lại lợi ích gì lớn nhất?",
      options: [
        "Giúp code ứng dụng chạy nhanh hơn",
        "Quản lý vòng đời phần cứng vật lý",
        "Tự động hóa cấu hình và quản lý hạ tầng một cách nhất quán, tránh sai sót thủ công",
        "Giảm chi phí điện năng"
      ],
      correct: 2,
      explanation: "Thay vì click chuột tạo từng máy ảo, IaC dùng code để khai báo hạ tầng. Điều này giúp triển khai cực nhanh, nhất quán và tái sử dụng dễ dàng ở nhiều môi trường.",
      wrongExplanations: [
        "IaC tối ưu vận hành hạ tầng, không làm thuật toán code chạy nhanh hơn.",
        "Quản lý phần cứng vật lý do Datacenter/Cloud provider lo.",
        "Giảm chi phí vận hành chứ không trực tiếp giảm điện năng."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "DevOps Practices",
      referenceSectionId: "devops-practices"
    },
    {
      question: "Sự khác biệt chính giữa Virtual Machine (VM) và Container là gì?",
      options: [
        "VM khởi động nhanh hơn Container",
        "Container chứa hệ điều hành riêng, VM thì không",
        "VM ảo hóa ở tầng phần cứng (có Guest OS riêng), Container ảo hóa ở tầng OS (dùng chung Kernel với Host)",
        "Container an toàn tuyệt đối 100% so với VM"
      ],
      correct: 2,
      explanation: "VM mang theo toàn bộ Guest OS khổng lồ nên nặng và chậm. Container chỉ đóng gói ứng dụng và thư viện, dùng chung lõi (Kernel) của máy Host nên siêu nhẹ và nhanh.",
      wrongExplanations: [
        "Container khởi động tính bằng giây/mili giây, VM tính bằng phút.",
        "VM mới là thứ chứa Guest OS.",
        "VM cô lập ở mức phần cứng nên an toàn hơn Container (cô lập ở mức tiến trình)."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "So sánh VM và Container",
      referenceSectionId: "so-sánh-vm-và-container"
    },
    {
      question: "Shift-Left trong DevSecOps có ý nghĩa gì?",
      options: [
        "Đưa quá trình kiểm tra bảo mật xuống giai đoạn cuối cùng trước khi Deploy",
        "Tích hợp các bước kiểm tra bảo mật (Security) vào các giai đoạn sớm nhất có thể trong vòng đời phát triển phần mềm",
        "Chuyển toàn bộ máy chủ sang hệ thống Linux (Căn trái)",
        "Bỏ qua bước Security để ưu tiên tốc độ ra mắt"
      ],
      correct: 1,
      explanation: "Chữ Left (Bên trái) ám chỉ sự bắt đầu của vòng đời (Plan -> Code -> Build). Shift-Left nghĩa là kiểm tra bảo mật ngay từ lúc viết code, thay vì đợi đến lúc test.",
      wrongExplanations: [
        "Đưa xuống cuối cùng gọi là Shift-Right.",
        "Chuyển máy chủ sang Linux là chuyện đùa vui, không liên quan.",
        "Bỏ qua Security đi ngược lại triết lý DevSecOps."
      ],
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "DevSecOps",
      referenceSectionId: "devsecops"
    }
  ]
};

essaySets['essay_on_tap_6'] = {
  title: "Tự Luận - Đề Tổng Hợp 06",
  description: "2 Câu tự luận dựa trên cấu trúc đề thi thực tế.",
  questions: [
    {
      question: "Trong quy trình CI/CD sử dụng Jenkins và Docker, hãy giải thích vai trò của Docker Image Registry (ví dụ: Docker Hub) và tại sao nó lại cần thiết trong bước Deploy lên môi trường Production (hoặc Kubernetes).",
      answer: "<h3>1. Vai trò của Docker Image Registry:</h3><ul><li><b>Nơi lưu trữ trung tâm:</b> Đóng vai trò như một kho (kho lưu trữ) tập trung để lưu trữ và phân phối các bản build (Docker Image) đã được đóng gói thành công ở giai đoạn Build/CI.</li><li><b>Quản lý phiên bản (Versioning/Tagging):</b> Cho phép đánh dấu các phiên bản ứng dụng (ví dụ: v1.0, v1.1) giúp dễ dàng theo dõi, nâng cấp hoặc rollback.</li></ul><h3>2. Tại sao cần thiết cho bước Deploy (Production/Kubernetes):</h3><ul><li><b>Cầu nối giữa CI và CD:</b> Jenkins sau khi build xong Image sẽ push lên Registry. Sau đó, máy chủ Production hoặc cụm Kubernetes sẽ tự động pull Image từ Registry về để chạy. Máy chủ đích không cần tự build code.</li><li><b>Tính bất biến (Immutability):</b> Image tải từ Registry đảm bảo môi trường và code y hệt lúc được test, giải quyết triệt để vấn đề 'It works on my machine'.</li><li><b>Tính sẵn sàng và Mở rộng:</b> Kubernetes có thể dễ dàng scale (nhân bản) ứng dụng lên nhiều Node bằng cách cho các Node tải cùng một Image từ Registry nhanh chóng.</li></ul>",
      referenceFile: "04_Docker_Containers.md",
      referenceSection: "Docker Registry",
      referenceSectionId: "docker-registry"
    },
    {
      question: "Trong đồ án môn học, team bạn đã sử dụng những công cụ DevOps nào? Trình bày ngắn gọn vai trò của từng công cụ và đóng góp của bạn trong việc thiết lập chúng.",
      answer: "<i>Gợi ý trả lời (Sinh viên tự tùy chỉnh theo đồ án thực tế của nhóm):</i><br><br><b>1. Công cụ đã sử dụng và Vai trò:</b><ul><li><b>Git/GitHub:</b> Quản lý mã nguồn, version control, làm việc nhóm và lưu trữ codebase.</li><li><b>Docker:</b> Đóng gói ứng dụng (Frontend, Backend) thành container để đảm bảo chạy nhất quán trên mọi môi trường.</li><li><b>Jenkins (hoặc GitHub Actions):</b> Tự động hóa quy trình CI/CD: Tự động chạy test, build Docker Image và push lên Docker Hub khi có commit mới.</li><li><b>Kubernetes / Docker Swarm (hoặc Ansible/Terraform):</b> Triển khai ứng dụng tự động, quản lý cấu hình và giám sát trạng thái container.</li></ul><b>2. Đóng góp cá nhân (Ví dụ):</b><ul><li>Thiết lập và viết file <code>Dockerfile</code> tối ưu cho backend Node.js (Multi-stage build).</li><li>Cấu hình Jenkins Pipeline (<code>Jenkinsfile</code>) để liên kết GitHub webhook.</li><li>Viết các file YAML Kubernetes (Deployment, Service) để tự động hóa việc deploy.</li></ul>"
    }
  ]
};

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Generated Set 06.');
