const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

// Add missing references to Set 09
const set9References = [
  '02_Git_va_GitHub.md', // Q1: git merge --no-ff
  '10_Terraform_CloudFormation.md', // Q2: Terraform s3 backend
  '05_Jenkins_CICD.md', // Q3: Jenkins Controller
  '08_Ansible.md', // Q4: Provisioning vs Configuration (Ansible/Terraform)
  '04_Kubernetes.md', // Q5: etcd
  '03_Docker_va_Docker_Swarm.md', // Q6: docker system prune
  '04_Kubernetes.md', // Q7: kubectl logs -f
  '12_Cloud_AWS_Azure.md', // Q8: Route 53
  '06_GitHub_Actions.md', // Q9: Github Actions on: push
  '12_Cloud_AWS_Azure.md', // Q10: Azure App Service (PaaS)
  '09_ArgoCD_GitOps.md', // Q11: ArgoCD Self-Healing
  '04_Kubernetes.md', // Q12: kubectl top nodes
  '04_Kubernetes.md', // Q13: Secret vs ConfigMap
  '08_Ansible.md', // Q14: Ansible Inventory
  '12_Cloud_AWS_Azure.md', // Q15: S3 Glacier
  '11_Prometheus_Grafana.md', // Q16: up == 0
  '10_Terraform_CloudFormation.md', // Q17: depends_on
  '04_Kubernetes.md', // Q18: Rolling Update
  '10_Terraform_CloudFormation.md', // Q19: terraform.tfstate lock
  '03_Docker_va_Docker_Swarm.md', // Q20: docker build
  '05_Jenkins_CICD.md', // Q21: Pipeline stages vs steps
  '10_Terraform_CloudFormation.md', // Q22: prevent_destroy
  '02_Git_va_GitHub.md', // Q23: git clone
  '12_Cloud_AWS_Azure.md', // Q24: Agility in Cloud
  '12_Cloud_AWS_Azure.md', // Q25: ELB + Auto Scaling
  '02_Git_va_GitHub.md', // Q26: Branch vs Tag
  '04_Kubernetes.md', // Q27: apiVersion
  '12_Cloud_AWS_Azure.md', // Q28: S3 Lifecycle
  '03_Docker_va_Docker_Swarm.md', // Q29: Immutability
  '10_Terraform_CloudFormation.md', // Q30: terraform apply -auto-approve
  '12_Cloud_AWS_Azure.md', // Q31: Azure AD
  '03_Docker_va_Docker_Swarm.md', // Q32: Microservices
  '04_Kubernetes.md', // Q33: Liveness vs Readiness
  '12_Cloud_AWS_Azure.md', // Q34: IaaS, PaaS, SaaS
  '03_Docker_va_Docker_Swarm.md' // Q35: Docker in CI/CD local to server
];

if (quizSets['on_tap_9']) {
  quizSets['on_tap_9'].questions.forEach((q, index) => {
    q.referenceFile = set9References[index];
  });
}

// Add 20 more questions to Set 10
const extraQuestionsSet10 = [
  {
    question: "Jenkinsfile (Declarative Pipeline) được định nghĩa cấu trúc gốc bắt buộc bằng khối lệnh nào đầu tiên?",
    options: [
      "pipeline { ... }",
      "stage { ... }",
      "node { ... }",
      "job { ... }"
    ],
    correct: 0,
    explanation: "Cú pháp chuẩn của Declarative Pipeline luôn bắt đầu bằng khối `pipeline {}` bao bọc mọi thứ.",
    wrongExplanations: [
      "",
      "Sai. Stage nằm bên trong block `stages`, và `stages` nằm trong `pipeline`.",
      "Sai. `node {}` là cấu trúc của Scripted Pipeline kiểu cũ.",
      "Sai. Không tồn tại block `job {}`."
    ],
    referenceFile: "05_Jenkins_CICD.md"
  },
  {
    question: "Lợi ích nổi bật nhất của việc sử dụng biến (Variables) trong Ansible (ví dụ: `{{ mysql_port }}`) là gì?",
    options: [
      "Tăng TÍNH TÁI SỬ DỤNG của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường (Dev/Prod) chỉ bằng cách đổi giá trị đầu vào",
      "Tăng TÍNH BẢO MẬT của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường bằng cách mã hóa các đoạn mã nhạy cảm",
      "Tăng TỐC ĐỘ CHẠY của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường bằng cách bỏ qua các bước kiểm tra kết nối",
      "Tăng DUNG LƯỢNG LƯU TRỮ của Playbook, cho phép chạy cùng một tệp trên nhiều môi trường bằng cách nén file YAML lại"
    ],
    correct: 0,
    explanation: "Thay vì ghi cứng cổng 3306, ta dùng biến. Khi chạy ở Dev ta truyền 3306, chạy ở Prod truyền 3307. Rất linh hoạt.",
    wrongExplanations: [
      "",
      "Sai. Biến thông thường không mã hóa dữ liệu (Mã hóa phải dùng Ansible Vault).",
      "Sai. Biến không can thiệp vào thuật toán tăng tốc độ thực thi của Ansible.",
      "Sai. Biến không liên quan đến việc nén file YAML."
    ],
    referenceFile: "08_Ansible.md"
  },
  {
    question: "Trong Prometheus, loại Metric (chỉ số) nào chuyên dùng để đếm TỔNG SỐ LƯỢNG một sự kiện chỉ tăng lên chứ không bao giờ giảm xuống (ví dụ: Số lượng HTTP requests đã nhận, tổng số lỗi)?",
    options: [
      "Counter",
      "Gauge",
      "Histogram",
      "Summary"
    ],
    correct: 0,
    explanation: "Counter (Bộ đếm) là loại số liệu cơ bản nhất, chỉ tăng dần theo thời gian (hoặc reset về 0 nếu máy khởi động lại).",
    wrongExplanations: [
      "",
      "Sai. Gauge là chỉ số có thể TĂNG HOẶC GIẢM (ví dụ: RAM đang dùng, nhiệt độ CPU).",
      "Sai. Histogram dùng để đo sự phân bố (ví dụ: đo 95% request chạy dưới 0.1s).",
      "Sai. Summary cũng dùng để tính toán phân vị (percentile) giống Histogram nhưng nhẹ hơn."
    ],
    referenceFile: "11_Prometheus_Grafana.md"
  },
  {
    question: "Dịch vụ Elastic Beanstalk của AWS thuộc mô hình Cloud Computing nào?",
    options: [
      "Platform as a Service (PaaS)",
      "Infrastructure as a Service (IaaS)",
      "Software as a Service (SaaS)",
      "Function as a Service (FaaS)"
    ],
    correct: 0,
    explanation: "Elastic Beanstalk là PaaS. Bạn ném code Java/Node.js lên, AWS sẽ tự động tạo EC2, cấu hình Nginx, cài chứng chỉ mạng cho bạn.",
    wrongExplanations: [
      "",
      "Sai. IaaS là mức thấp hơn (Ví dụ: EC2 trần trụi chưa cài gì).",
      "Sai. SaaS là ứng dụng hoàn thiện cho End-User (Ví dụ: Gmail, Office365).",
      "Sai. FaaS (hoặc Serverless) trên AWS là dịch vụ Lambda."
    ],
    referenceFile: "12_Cloud_AWS_Azure.md"
  },
  {
    question: "Khi bạn tạo một nhánh mới trong Git (`git checkout -b new-branch`), thực chất Git sẽ tạo ra cái gì bên dưới cấu trúc thư mục `.git`?",
    options: [
      "Tạo một CON TRỎ MỚI trỏ đến chính cái commit hiện tại mà bạn đang đứng, chiếm dung lượng vài chục byte",
      "Tạo một BẢN SAO CHÉP MỚI của toàn bộ các file mã nguồn hiện tại, chiếm dung lượng tùy theo kích thước dự án",
      "Tạo một THƯ MỤC ẨN MỚI để lưu trữ các file tải về từ trên mạng, chiếm dung lượng vài chục byte",
      "Tạo một CƠ SỞ DỮ LIỆU MỚI để lưu trữ các lịch sử của người dùng, chiếm dung lượng tùy theo kích thước dự án"
    ],
    correct: 0,
    explanation: "Bản chất Branch trong Git cực kỳ nhẹ. Nó chỉ là 1 file text nhỏ xíu chứa mã SHA (40 ký tự) của commit hiện tại.",
    wrongExplanations: [
      "",
      "Sai. Việc sao chép vật lý 100% là cách hoạt động của hệ thống SVN cũ (rất chậm và nặng).",
      "Sai. Branch không phải là thư mục để chứa file tải về.",
      "Sai. Branch không phải là DB quản lý lịch sử."
    ],
    referenceFile: "02_Git_va_GitHub.md"
  },
  {
    question: "Trong Docker Swarm, thuật ngữ 'Manager Node' đóng vai trò gì?",
    options: [
      "Chịu trách nhiệm quản lý TRẠNG THÁI cụm, phân bổ (dispatch) các Tasks xuống cho các máy tính khác",
      "Chịu trách nhiệm quản lý DUNG LƯỢNG ổ cứng, lưu trữ (store) các Image trên các máy tính khác",
      "Chịu trách nhiệm quản lý TƯỜNG LỬA mạng, cấu hình (config) các VPN cho các máy tính khác",
      "Chịu trách nhiệm quản lý MÃ NGUỒN dự án, biên dịch (build) các Container trên các máy tính khác"
    ],
    correct: 0,
    explanation: "Manager Node là bộ não của Swarm. Nó giữ Swarm State, giám sát số lượng Replica của Service và sai khiến các Worker Node.",
    wrongExplanations: [
      "",
      "Sai. Lưu trữ Image là việc của Docker Registry.",
      "Sai. Firewall VPN là do hạ tầng mạng vật lý Cloud quản lý.",
      "Sai. Build container là việc của CI Pipeline, Manager Node chỉ chạy lệnh Run Image có sẵn."
    ],
    referenceFile: "03_Docker_va_Docker_Swarm.md"
  },
  {
    question: "Sự kiện (Event) nào của Github Actions chuyên dùng để cấu hình việc chạy Workflow một cách CÓ ĐỊNH KỲ (Ví dụ: Chạy kiểm tra mã nguồn mỗi 12h đêm)?",
    options: [
      "on: schedule",
      "on: cronjob",
      "on: timer",
      "on: dispatch"
    ],
    correct: 0,
    explanation: "Sự kiện `schedule` cho phép sử dụng cú pháp POSIX cron (ví dụ: `cron: '0 0 * * *'`).",
    wrongExplanations: [
      "",
      "Sai. Cú pháp chuẩn của Github không dùng chữ cronjob.",
      "Sai. Github Actions không dùng từ khóa timer.",
      "Sai. `workflow_dispatch` dùng để chạy thủ công bằng tay."
    ],
    referenceFile: "06_GitHub_Actions.md"
  },
  {
    question: "Lệnh `terraform init` KHÔNG thực hiện thao tác nào dưới đây?",
    options: [
      "Lên KẾ HOẠCH (Plan) so sánh các tệp lệnh và xóa bỏ các tài nguyên dư thừa trên AWS",
      "Tải KHO LƯU TRỮ (Provider) dạng plugin kết nối về thư mục .terraform ẩn",
      "Khởi TẠO KẾT NỐI (Backend) với dịch vụ lưu trữ State từ xa như Amazon S3",
      "Tải CÁC MÔ-ĐUN (Modules) từ các kho nguồn mở về bộ nhớ đệm cục bộ"
    ],
    correct: 0,
    explanation: "Lệnh `init` chỉ là bước chuẩn bị nguyên liệu (download plugin aws, download module). Việc tính toán so sánh để tạo/xóa thuộc về lệnh `terraform plan`.",
    wrongExplanations: [
      "",
      "Đúng. Init sẽ tự tải plugin aws/azure tương ứng.",
      "Đúng. Init sẽ xác thực cấu hình Backend S3.",
      "Đúng. Mọi module `source = \"...\"` đều được kéo về ở bước Init."
    ],
    referenceFile: "10_Terraform_CloudFormation.md"
  },
  {
    question: "Khi khai báo một Service trong Kubernetes, nếu bạn muốn Service này ĐƯỢC CẤP MỘT IP CÔNG CỘNG (Public IP) từ nhà mạng AWS/Azure để truy cập từ ngoài Internet, bạn phải chọn `type` gì?",
    options: [
      "LoadBalancer",
      "NodePort",
      "ClusterIP",
      "ExternalName"
    ],
    correct: 0,
    explanation: "Loại LoadBalancer sẽ yêu cầu Cloud Provider (AWS/Azure) cấp cho cụm một bộ cân bằng tải thực tế (như ELB) có chứa IP Public.",
    wrongExplanations: [
      "",
      "Sai. NodePort chỉ mở port (30000-32767) trên địa chỉ IP của Node (Thường là IP Nội bộ Private).",
      "Sai. ClusterIP là IP ảo chỉ gọi được từ bên trong nội bộ cụm K8s.",
      "Sai. ExternalName dùng để map một Service nội bộ ra một tên miền bên ngoài (DNS CNAME)."
    ],
    referenceFile: "04_Kubernetes.md"
  },
  {
    question: "Trong cấu hình Ansible Playbook, từ khóa `become: yes` mang ý nghĩa gì?",
    options: [
      "Cho phép Ansible leo thang đặc quyền (leo lên quyền root/admin) để thực thi lệnh trên máy chủ từ xa",
      "Cho phép Ansible bỏ qua các lỗi (ignore errors) để thực thi lệnh liên tục trên máy chủ từ xa",
      "Cho phép Ansible kết nối song song (parallel) để thực thi lệnh nhanh hơn trên máy chủ từ xa",
      "Cho phép Ansible giải mã mật khẩu (vault decrypt) để thực thi lệnh ẩn trên máy chủ từ xa"
    ],
    correct: 0,
    explanation: "Tương đương với việc gõ lệnh `sudo` trong Linux. Rất nhiều thao tác như cài đặt package (`apt`, `yum`) bắt buộc phải có `become: yes`.",
    wrongExplanations: [
      "",
      "Sai. Để bỏ qua lỗi, dùng tham số `ignore_errors: yes`.",
      "Sai. Việc kết nối song song quản lý bởi tham số `forks` trong file ansible.cfg.",
      "Sai. Giải mã mật khẩu phải truyền cờ `--ask-vault-pass` lúc chạy lệnh."
    ],
    referenceFile: "08_Ansible.md"
  },
  {
    question: "Tại sao công cụ Terraform thường được DevOps sử dụng ĐỂ KẾT HỢP (dùng chung) với Ansible thay vì dùng độc lập?",
    options: [
      "Bởi vì Terraform vô đối ở khoản QUẢN LÝ TÀI NGUYÊN CLOUD (tạo phần cứng nhanh), còn Ansible vô đối ở khoản CẤU HÌNH BÊN TRONG (cài phần mềm mượt)",
      "Bởi vì Terraform vô đối ở khoản QUẢN LÝ DỰ ÁN CODE (nhóm làm chung), còn Ansible vô đối ở khoản BẢO MẬT MẠNG CLOUD (chặn truy cập xấu)",
      "Bởi vì Terraform vô đối ở khoản QUẢN LÝ VÒNG ĐỜI DOCKER (tạo image nhẹ), còn Ansible vô đối ở khoản GIÁM SÁT HỆ THỐNG (cảnh báo lỗi sớm)",
      "Bởi vì Terraform vô đối ở khoản QUẢN LÝ ĐỊNH TUYẾN K8S (tạo mạng ảo), còn Ansible vô đối ở khoản BẢO MẬT VÙNG CHỨA (quét virus)"
    ],
    correct: 0,
    explanation: "Đó là Combo vàng (Golden Combo). Terraform tạo EC2, tạo IP. Sau đó lấy IP đó truyền qua cho Ansible. Ansible nhảy vào IP đó để cài Nginx, cài Node.js, cài cấu hình Database.",
    wrongExplanations: [
      "",
      "Sai. Quản lý dự án code là Git, chặn IP là Security Group/Firewall.",
      "Sai. Tạo image Docker là Dockerfile, Giám sát lỗi là Prometheus.",
      "Sai. Định tuyến K8s là Ingress/Kube-proxy, Quét virus là Trivy."
    ],
    referenceFile: "10_Terraform_CloudFormation.md"
  },
  {
    question: "Grafana khác biệt cốt lõi như thế nào so với Prometheus?",
    options: [
      "Grafana không lưu trữ hay thu thập dữ liệu gốc, nó chỉ KẾT NỐI VÀ VẼ BIỂU ĐỒ (Dashboard) tuyệt đẹp dựa trên dữ liệu do Prometheus cấp",
      "Grafana không lưu trữ hay vẽ biểu đồ dữ liệu gốc, nó chỉ KẾT NỐI VÀ GỬI EMAIL cảnh báo tuyệt đẹp dựa trên dữ liệu do Prometheus cấp",
      "Grafana không thu thập hay truy xuất dữ liệu gốc, nó chỉ KẾT NỐI VÀ XÓA BỎ rác tuyệt đẹp dựa trên dữ liệu do Prometheus cấp",
      "Grafana không hiển thị hay xử lý dữ liệu gốc, nó chỉ KẾT NỐI VÀ SAO LƯU an toàn dựa trên dữ liệu do Prometheus cấp"
    ],
    correct: 0,
    explanation: "Grafana là công cụ Trực quan hóa (Visualization). Nó hỗ trợ kết nối Data Source (Prometheus, MySQL, ElasticSearch...) và hiển thị bằng các Chart rất trực quan.",
    wrongExplanations: [
      "",
      "Sai. Dù Grafana có chức năng Alerting, nhưng bản chất gốc rễ của nó vẫn là vẽ Biểu đồ (Dashboard).",
      "Sai. Việc dọn rác dữ liệu không liên quan đến Grafana.",
      "Sai. Việc backup dữ liệu TSDB do cơ chế Snapshot của Prometheus lo."
    ],
    referenceFile: "11_Prometheus_Grafana.md"
  },
  {
    question: "Một trong những rủi ro bảo mật LỚN NHẤT khi người dùng cấu hình nhầm Amazon S3 Bucket là gì?",
    options: [
      "Đặt Policy thành Public Read (Cho phép mọi người đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của khách hàng ra Internet",
      "Đặt Policy thành Private Read (Cho phép nhân viên đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của nhân viên ra máy trạm",
      "Đặt Policy thành Encrypted Read (Cho phép mã hóa đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của hệ thống ra bộ nhớ RAM",
      "Đặt Policy thành Archived Read (Cho phép đóng băng đọc), dẫn đến lộ toàn bộ thông tin nhạy cảm của dự án ra kho Glacier"
    ],
    correct: 0,
    explanation: "Rất nhiều vụ rò rỉ dữ liệu (Data Breach) trên thế giới xảy ra do lập trình viên tiện tay mở quyền Public cho S3 bucket để dễ test, rồi quên đóng lại.",
    wrongExplanations: [
      "",
      "Sai. Private là an toàn, chỉ nội bộ nhân viên có quyền IAM mới đọc được.",
      "Sai. Mã hóa dữ liệu là phương pháp Tăng cường bảo mật, không phải tạo ra rủi ro lộ lọt.",
      "Sai. Lưu vào Glacier (Archived) là để cất đi, không liên quan đến lỗi bảo mật lộ tin."
    ],
    referenceFile: "12_Cloud_AWS_Azure.md"
  },
  {
    question: "Khái niệm 'Downtime' trong DevOps và hệ thống mạng ám chỉ điều gì?",
    options: [
      "Khoảng thời gian mà hệ thống phần mềm BỊ SẬP (Không thể truy cập) do lỗi phần cứng hoặc bảo trì",
      "Khoảng thời gian mà hệ thống phần mềm BỊ TĂNG (Cần được nâng cấp) do lượng người dùng tăng cao",
      "Khoảng thời gian mà hệ thống phần mềm BỊ CHẬM (Tốc độ giảm đi) do quá trình cập nhật mã nguồn",
      "Khoảng thời gian mà hệ thống phần mềm BỊ KHÓA (Cấm người lạ) do đang phát hiện sự cố bảo mật"
    ],
    correct: 0,
    explanation: "Downtime = Thời gian chết. Mục tiêu tối thượng của DevOps là Zero-Downtime Deployment (Triển khai code mới mà không có 1 giây nào bị chết web).",
    wrongExplanations: [
      "",
      "Sai. Hiện tượng quá tải được xử lý bằng Auto Scaling, không gọi là Downtime nếu web chưa chết.",
      "Sai. Chậm thì gọi là Latency/Degraded Performance, chỉ khi đứt kết nối hoàn toàn mới tính là Downtime.",
      "Sai. Bị khóa do Admin cấu hình chặn mạng không phải khái niệm cốt lõi của Downtime phần cứng/phần mềm."
    ],
    referenceFile: "01_DevOps_Introduction.md"
  },
  {
    question: "Lệnh `git push -f` (force push) được coi là con dao hai lưỡi bởi vì?",
    options: [
      "Nó ép buộc GHI ĐÈ toàn bộ lịch sử trên máy chủ từ xa (Remote) bằng lịch sử máy Local của bạn, có thể vô tình XÓA sạch code của đồng nghiệp",
      "Nó ép buộc TẢI VỀ toàn bộ lịch sử trên máy chủ từ xa (Remote) xuống lịch sử máy Local của bạn, có thể vô tình XÓA sạch code của chính bạn",
      "Nó ép buộc NÉN NHỎ toàn bộ lịch sử trên máy chủ từ xa (Remote) cho nhẹ bộ nhớ, có thể vô tình XÓA sạch các phiên bản mã nguồn đã cũ",
      "Nó ép buộc GỘP NHÁNH toàn bộ lịch sử trên máy chủ từ xa (Remote) thành một tệp duy nhất, có thể vô tình XÓA sạch các nhánh phụ đang có"
    ],
    correct: 0,
    explanation: "Nếu bạn đã lỡ dùng `git commit --amend` hoặc `git rebase` để làm thay đổi lịch sử cũ, Git sẽ từ chối Push. Dùng `-f` sẽ tát thẳng vào mặt Server 'Tao luôn đúng, hãy nghe theo tao', và lịch sử của đồng nghiệp push lên hôm qua sẽ bốc hơi.",
    wrongExplanations: [
      "",
      "Sai. Tải về (Download) và ghi đè máy local là lệnh `git fetch` kết hợp `git reset --hard`.",
      "Sai. Lệnh nén rác trong Git là `git gc`.",
      "Sai. Gộp nhánh làm một gọi là `git merge --squash`."
    ],
    referenceFile: "02_Git_va_GitHub.md"
  },
  {
    question: "Docker Registry (như Docker Hub) có điểm tương đồng lớn nhất với dịch vụ nào sau đây của giới Lập trình?",
    options: [
      "Giống như GITHUB, nhưng thay vì lưu trữ mã nguồn dạng Text, nó lưu trữ các gói phần mềm đã biên dịch (Images)",
      "Giống như NETFLIX, nhưng thay vì lưu trữ phim ảnh video, nó lưu trữ các gói phần mềm đã biên dịch (Images)",
      "Giống như MYSQL, nhưng thay vì lưu trữ bảng dữ liệu Text, nó lưu trữ các gói phần mềm đã biên dịch (Images)",
      "Giống như JENKINS, nhưng thay vì lưu trữ kịch bản Pipeline, nó lưu trữ các gói phần mềm đã biên dịch (Images)"
    ],
    correct: 0,
    explanation: "Docker Hub giống hệt Github. Có public, có private, có commit (layer), có push, có pull, có gắn thẻ version (tag). Điểm khác duy nhất là nó chứa cục nhị phân (Image) chứ không chứa code thô.",
    wrongExplanations: [
      "",
      "Sai. Netflix là hệ thống stream video, không liên quan đến cơ chế quản lý version phần mềm.",
      "Sai. Database MySQL lưu data người dùng, không cung cấp cơ chế kho lưu trữ phần mềm.",
      "Sai. Jenkins là công cụ CI/CD, không sinh ra để làm kho chứa (Registry)."
    ],
    referenceFile: "03_Docker_va_Docker_Swarm.md"
  },
  {
    question: "Trong tệp Deployment YAML của Kubernetes, khối lệnh `matchLabels` được đặt dưới mục `selector` nhằm mục đích gì?",
    options: [
      "Bảo cho Deployment biết chính xác các POD nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng",
      "Bảo cho Deployment biết chính xác các NODE nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng",
      "Bảo cho Deployment biết chính xác các DỊCH VỤ nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng",
      "Bảo cho Deployment biết chính xác các VÙNG NHỚ nào mang nhãn tương ứng để nó lấy quyền KIỂM SOÁT và ĐIỀU CHỈNH số lượng"
    ],
    correct: 0,
    explanation: "Label giống như 'biển số xe'. Deployment sẽ khai báo `matchLabels: { app: nginx }`. Nghĩa là 'tất cả Pod nào ngoài kia đang đeo thẻ app: nginx đều thuộc về sự bảo kê của tao'.",
    wrongExplanations: [
      "",
      "Sai ở `các Node`. Việc chọn Node (máy chủ vật lý/ảo) dùng tham số `nodeSelector`.",
      "Sai ở `các Dịch vụ`. Deployment đẻ ra Pod, Service thì đi tìm Pod, chứ Deployment không tìm Service.",
      "Sai ở `Vùng nhớ`. Quản lý vùng nhớ dùng PVC (Persistent Volume Claim)."
    ],
    referenceFile: "04_Kubernetes.md"
  },
  {
    question: "Lệnh CLI cơ bản nào để kích hoạt luồng Pipeline của Jenkins theo cách thủ công thông qua một công cụ dòng lệnh (như Jenkins CLI / cURL)?",
    options: [
      "java -jar jenkins-cli.jar build <job-name>",
      "java -jar jenkins-cli.jar run <job-name>",
      "java -jar jenkins-cli.jar apply <job-name>",
      "java -jar jenkins-cli.jar trigger <job-name>"
    ],
    correct: 0,
    explanation: "Từ khóa chuẩn mực của Jenkins để khởi động một công việc luôn là `build`.",
    wrongExplanations: [
      "",
      "Sai. Lệnh `run` thường thấy ở Docker.",
      "Sai. Lệnh `apply` thường thấy ở Kubernetes và Terraform.",
      "Sai. Lệnh `trigger` không phải là lệnh trực tiếp chạy job qua CLI."
    ],
    referenceFile: "05_Jenkins_CICD.md"
  },
  {
    question: "Thành phần 'Application Controller' trong kiến trúc GitOps ArgoCD đảm nhận công việc gì?",
    options: [
      "Chịu trách nhiệm SO SÁNH trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi",
      "Chịu trách nhiệm LƯU TRỮ trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi",
      "Chịu trách nhiệm BIÊN DỊCH trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi",
      "Chịu trách nhiệm XÓA BỎ trạng thái giữa mã nguồn trên Git và thực tại trên K8s, sau đó ÁP DỤNG sự thay đổi"
    ],
    correct: 0,
    explanation: "Application Controller là trái tim của ArgoCD. Nó luôn hỏi: Tình hình Git thế nào? Tình hình K8s ra sao? Nếu lệch pha (Out of Sync), nó sẽ thi hành lệnh đồng bộ (Sync).",
    wrongExplanations: [
      "",
      "Sai. Việc Lưu trữ là nhiệm vụ của Git và K8s etcd. ArgoCD không tạo Database riêng.",
      "Sai. Việc biên dịch mã nguồn (Build) là của CI (Github Actions).",
      "Sai. Xóa bỏ không phải hành vi mặc định liên tục của nó."
    ],
    referenceFile: "09_ArgoCD_GitOps.md"
  },
  {
    question: "Nếu lệnh `terraform apply` bị văng lỗi ở một thiết lập IP mạng trên AWS, điều gì sẽ xảy ra với các tài nguyên đã được tạo ra thành công trước đó (Ví dụ đã tạo thành công 1 máy chủ EC2)?",
    options: [
      "Terraform SẼ GIỮ NGUYÊN trạng thái của máy ảo EC2 đó, đồng thời ghi lại sự tồn tại của nó vào file tfstate",
      "Terraform SẼ XÓA SẠCH trạng thái của máy ảo EC2 đó, tự động khôi phục toàn bộ (Rollback) như lúc đầu",
      "Terraform SẼ TẠO LẠI trạng thái của máy ảo EC2 đó, ép buộc cụm chạy lại luồng cấp phát từ số 0",
      "Terraform SẼ GỬI EMAIL trạng thái của máy ảo EC2 đó, yêu cầu đội ngũ kĩ thuật vào tắt nó thủ công"
    ],
    correct: 0,
    explanation: "Mặc định Terraform KHÔNG CÓ CƠ CHẾ TỰ ĐỘNG ROLLBACK (Hoàn tác). Những gì đã tạo ra thành công sẽ bị tính phí trên AWS và được ghi nhận vào file State. Bạn phải sửa lỗi mạng rồi gõ `apply` lại để nó chạy nốt đoạn chưa chạy.",
    wrongExplanations: [
      "",
      "Sai. Khác với Database Transaction, Terraform không tự động Rollback những gì đã xây.",
      "Sai. Lệnh apply tiếp theo sẽ thông minh bỏ qua EC2 cũ đã tạo (Tính lũy đẳng - Idempotency).",
      "Sai. Terraform không tự động gửi Email."
    ],
    referenceFile: "10_Terraform_CloudFormation.md"
  }
];

if (quizSets['on_tap_10']) {
  quizSets['on_tap_10'].questions = quizSets['on_tap_10'].questions.concat(extraQuestionsSet10);
}

const quizStr2 = JSON.stringify(quizSets, null, 2);
const essayStr2 = JSON.stringify(essaySets, null, 2);
const output2 = 'const quizSets = ' + quizStr2 + ';\n\nconst essaySets = ' + essayStr2 + ';\n';

fs.writeFileSync(dataPath, output2, 'utf-8');
console.log('Added 20 questions to Set 10 and fixed Set 09 references.');
