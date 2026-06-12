const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

// Generate Set 09
quizSets['on_tap_9'] = {
  title: "Bộ Đề Tổng Hợp 09 (Ôn Tập Cuối Cấp)",
  description: "35 Câu trắc nghiệm tinh hoa, kết hợp hỏi lệnh thực chiến và các câu lý thuyết cài bẫy siêu kỹ.",
  questions: [
    {
      question: "Lệnh nào dùng để gộp nhánh `feature` vào nhánh `main` nhưng vẫn giữ nguyên tất cả các commit lịch sử của `feature` thành một khối liền mạch (tạo ra 1 commit gộp riêng biệt)?",
      options: [
        "git merge --no-ff feature",
        "git merge --squash feature",
        "git merge --rebase feature",
        "git merge --fast-forward feature"
      ],
      correct: 0,
      explanation: "Cờ `--no-ff` (No Fast Forward) luôn tạo ra một merge commit mới, bất kể việc gộp có thể diễn ra dưới dạng tua đi nhanh (fast-forward) hay không. Nhờ vậy, lịch sử nhóm các commit của nhánh feature được bảo tồn rõ ràng.",
      wrongExplanations: [
        "",
        "Sai ở `--squash`. Cờ này nén tất cả commit của nhánh feature thành đúng 1 commit duy nhất (xóa lịch sử chi tiết).",
        "Sai. Lệnh `merge` không có cờ `--rebase`.",
        "Sai. Fast-forward sẽ gắn thẳng commit vào nhánh hiện tại mà không tạo ra merge commit (nếu không có phân nhánh)."
      ]
    },
    {
      question: "Để lưu trữ file trạng thái (state file) của Terraform lên Amazon S3 một cách an toàn và khóa trạng thái (state locking) bằng DynamoDB, bạn khai báo khối nào?",
      options: [
        "Khối backend 's3' nằm bên trong khối terraform",
        "Khối provider 's3' nằm bên trong khối terraform",
        "Khối resource 's3' nằm bên trong khối terraform",
        "Khối module 's3' nằm bên trong khối terraform"
      ],
      correct: 0,
      explanation: "Terraform sử dụng Backend để xác định vị trí lưu trữ file State. Amazon S3 kết hợp DynamoDB là giải pháp Backend phổ biến nhất.",
      wrongExplanations: [
        "",
        "Sai ở `provider`. Provider (như `aws`) định nghĩa API kết nối với Cloud, không phải để lưu State.",
        "Sai ở `resource`. Resource dùng để tạo tài nguyên mới, không dùng để khai báo nơi lưu State hiện tại.",
        "Sai ở `module`. Module dùng để đóng gói và tái sử dụng code Terraform."
      ]
    },
    {
      question: "Trong kiến trúc Jenkins, nút nào chịu trách nhiệm lưu trữ cấu hình hệ thống, quản lý người dùng và lên lịch (schedule) các tác vụ Build?",
      options: [
        "Jenkins Controller (Master)",
        "Jenkins Agent (Worker/Slave)",
        "Jenkins Executor (Runner)",
        "Jenkins Pipeline (Job)"
      ],
      correct: 0,
      explanation: "Controller là bộ não của hệ thống Jenkins, nơi chứa UI, quản lý các tác vụ và phân phối công việc cho các Agents thực thi.",
      wrongExplanations: [
        "",
        "Sai ở `Agent`. Agent chỉ là những con robot bù nhìn được cấp phát để chạy công việc nặng, không quản lý gì cả.",
        "Sai ở `Executor`. Executor là số luồng (threads) chạy song song bên trong một Agent.",
        "Sai. Pipeline là luồng công việc, không phải một Node."
      ]
    },
    {
      question: "Câu nào dưới đây mô tả ĐÚNG NHẤT về sự khác biệt giữa Cung cấp máy chủ (Provisioning) và Quản lý cấu hình (Configuration Management)?",
      options: [
        "Provisioning dùng Terraform để tạo ra xác máy chủ vật lý/ảo; Configuration Management dùng Ansible để cài đặt ứng dụng vào trong máy đó",
        "Provisioning dùng Ansible để tạo ra xác máy chủ vật lý/ảo; Configuration Management dùng Terraform để cài đặt ứng dụng vào trong máy đó",
        "Provisioning dùng Terraform để cấu hình mã mạng ảo; Configuration Management dùng Ansible để tạo máy chủ AWS",
        "Provisioning và Configuration Management đều là chức năng dùng chung của Docker Compose"
      ],
      correct: 0,
      explanation: "Terraform (IaC - Infrastructure Provisioning) chuyên lo việc 'xây nhà' (mua đất, tạo mạng, tạo máy ảo). Ansible (Configuration Management) chuyên lo việc 'lắp nội thất' (cài phần mềm, thiết lập firewall bên trong HĐH).",
      wrongExplanations: [
        "",
        "Sai. Ngược lại hoàn toàn về chức năng của Terraform và Ansible.",
        "Sai. Ansible không mạnh trong việc tạo máy chủ AWS từ con số 0 (Dù có module nhưng không quản lý State tốt).",
        "Sai. Docker Compose chỉ dùng để chạy Multi-container, không phải công cụ Provisioning máy ảo Cloud."
      ]
    },
    {
      question: "Thành phần nào trong Kubernetes đóng vai trò như 'bộ nhớ trong', lưu trữ toàn bộ thông tin về trạng thái cấu hình của Cluster dưới dạng Key-Value?",
      options: [
        "Thành phần etcd lưu trữ cấu hình",
        "Thành phần kube-scheduler lưu trữ cấu hình",
        "Thành phần kube-apiserver lưu trữ cấu hình",
        "Thành phần kube-proxy lưu trữ cấu hình"
      ],
      correct: 0,
      explanation: "etcd là kho dữ liệu Key-Value bền vững và nhất quán (Highly-available) duy nhất mà Kubernetes dùng để lưu mọi dữ liệu của Control Plane.",
      wrongExplanations: [
        "",
        "Sai ở `kube-scheduler`. Đây là bộ lập lịch (tìm Node cho Pod), không lưu trữ cấu hình.",
        "Sai ở `kube-apiserver`. Đây là cổng kết nối API giao tiếp trung gian, không tự lưu dữ liệu.",
        "Sai ở `kube-proxy`. Đây là thành phần định tuyến mạng chạy trên Worker Node."
      ]
    },
    {
      question: "Lệnh nào sau đây trong Docker dùng để dọn dẹp và xóa TẤT CẢ các containers đang dừng, networks không dùng, hình ảnh (images) rác vô thừa nhận?",
      options: [
        "docker system prune -a",
        "docker system clear -a",
        "docker system clean -a",
        "docker system delete -a"
      ],
      correct: 0,
      explanation: "Lệnh `prune` là lệnh đặc trưng của Docker để xóa rác. Cờ `-a` (all) sẽ xóa sạch sành sanh mọi thứ không được tham chiếu bởi một container đang chạy nào.",
      wrongExplanations: [
        "",
        "Sai. Lệnh hệ thống Docker không dùng chữ `clear`.",
        "Sai. Lệnh hệ thống Docker không dùng chữ `clean`.",
        "Sai. Mặc dù `rm/rmi` dùng để xóa, nhưng lệnh tổng thì không có `delete`."
      ]
    },
    {
      question: "Để theo dõi log của một Pod K8s theo thời gian thực (giống lệnh `tail -f` trong Linux), bạn thêm cờ (flag) nào vào lệnh `kubectl logs`?",
      options: [
        "kubectl logs -f <pod-name>",
        "kubectl logs -w <pod-name>",
        "kubectl logs -t <pod-name>",
        "kubectl logs --live <pod-name>"
      ],
      correct: 0,
      explanation: "Cờ `-f` (hoặc `--follow`) cho phép bạn bám theo log stream liên tục. Khi Pod sinh ra dòng log mới, màn hình terminal sẽ cập nhật ngay lập tức.",
      wrongExplanations: [
        "",
        "Sai. Cờ `-w` (watch) thường dùng cho lệnh `kubectl get pods -w` chứ không dùng cho logs.",
        "Sai. Cờ `-t` (timestamps) dùng để in thêm thời gian vào mỗi dòng log.",
        "Sai. Cờ `--live` không tồn tại."
      ]
    },
    {
      question: "Dịch vụ mạng cung cấp tính năng phân giải tên miền (DNS Service) có tính sẵn sàng cao của AWS được gọi là gì?",
      options: [
        "Dịch vụ Amazon Route 53",
        "Dịch vụ Amazon CloudFront",
        "Dịch vụ Amazon API Gateway",
        "Dịch vụ Amazon VPC"
      ],
      correct: 0,
      explanation: "Route 53 là dịch vụ DNS đám mây có thể mở rộng cao và đáng tin cậy. (53 là số Port tiêu chuẩn của giao thức DNS).",
      wrongExplanations: [
        "",
        "Sai ở `CloudFront`. Đây là dịch vụ mạng lưới phân phối nội dung (CDN) giúp tăng tốc độ tải file.",
        "Sai ở `API Gateway`. Dùng để xuất API ra ngoài cho ứng dụng web/mobile gọi vào.",
        "Sai ở `VPC`. Đây là mạng nội bộ ảo, không phải dịch vụ quản lý tên miền toàn cầu."
      ]
    },
    {
      question: "Nếu một Workflow trong GitHub Actions được kích hoạt khi có ai đó đẩy mã nguồn lên GitHub, nó được cấu hình bởi sự kiện (trigger) nào?",
      options: [
        "on: push",
        "on: pull_request",
        "on: workflow_dispatch",
        "on: schedule"
      ],
      correct: 0,
      explanation: "Sự kiện `push` kích hoạt tự động mỗi khi có commit mới được đẩy (push) lên một nhánh nào đó (có thể lọc theo nhánh cụ thể).",
      wrongExplanations: [
        "",
        "Sai. Sự kiện này kích hoạt khi có người tạo Yêu cầu gộp code (Pull Request) để review.",
        "Sai. Sự kiện này dùng để thêm một nút bấm Run thủ công trên giao diện Web của Github.",
        "Sai. Sự kiện này chạy theo thời gian định kỳ (Cronjob)."
      ]
    },
    {
      question: "Để triển khai một ứng dụng web Node.js lên Azure mà nhà phát triển KHÔNG muốn phải tự quản lý máy chủ ảo hay hệ điều hành cơ sở (Platform as a Service), dịch vụ nào là phù hợp nhất?",
      options: [
        "Sử dụng dịch vụ Azure App Service",
        "Sử dụng dịch vụ Azure Virtual Machines",
        "Sử dụng dịch vụ Azure Blob Storage",
        "Sử dụng dịch vụ Azure SQL Database"
      ],
      correct: 0,
      explanation: "Azure App Service là giải pháp PaaS điển hình. Bạn chỉ cần thả code (Node.js, Python, Java...) vào, Azure sẽ tự động lo khâu chạy ứng dụng, cân bằng tải và scaling.",
      wrongExplanations: [
        "",
        "Sai ở `Virtual Machines`. Đây là giải pháp IaaS, bạn phải tự cài Linux, cài Node.js, cài Nginx rất cực.",
        "Sai ở `Blob Storage`. Đây là kho lưu trữ file tĩnh (như ảnh, mp4), không chạy được code backend Node.js.",
        "Sai ở `SQL Database`. Đây là cơ sở dữ liệu quan hệ, không chạy code Node.js."
      ]
    },
    {
      question: "Cơ chế 'Self-Healing' (Tự phục hồi) của ArgoCD hoạt động dựa trên nguyên tắc nào?",
      options: [
        "Tự động ghi đè mọi cấu hình bị thay đổi trên K8s sao cho khớp với trạng thái định nghĩa trên Git",
        "Tự động ghi đè mọi cấu hình bị thay đổi trên Git sao cho khớp với trạng thái định nghĩa trên K8s",
        "Tự động gửi email cảnh báo cho quản trị viên khi cụm K8s gặp sự cố lỗi bộ nhớ phần cứng",
        "Tự động sao lưu dữ liệu toàn bộ cụm K8s mỗi đêm phòng trường hợp mất dữ liệu"
      ],
      correct: 0,
      explanation: "Tính năng Auto-Sync kết hợp Self-Heal của ArgoCD biến Git thành Vị thần Tối cao. Bất kỳ ai tự ý chọc phá, sửa lệnh trên K8s bằng Web UI sẽ bị ArgoCD tát ngược lại (ghi đè K8s bằng file Git).",
      wrongExplanations: [
        "",
        "Sai hoàn toàn định hướng. Git mới là 'Single Source of Truth', ArgoCD không bao giờ sửa đổi Git.",
        "Sai. Cảnh báo lỗi phần cứng là tính năng của Prometheus/Grafana.",
        "Sai. Backup dữ liệu cụm K8s là việc của Velero, ArgoCD chỉ làm CI/CD."
      ]
    },
    {
      question: "Lệnh kubectl nào dùng để hiển thị mức độ tiêu thụ CPU và Memory hiện tại của các máy chủ (Nodes) trong cụm K8s?",
      options: [
        "kubectl top nodes",
        "kubectl get nodes",
        "kubectl describe nodes",
        "kubectl status nodes"
      ],
      correct: 0,
      explanation: "Lệnh `kubectl top nodes` (hoặc `kubectl top pods`) lấy số liệu thống kê hiện tại thông qua metrics-server chạy ẩn bên trong Kubernetes.",
      wrongExplanations: [
        "",
        "Sai. Lệnh `get nodes` chỉ liệt kê danh sách Node và trạng thái Ready hay không, không hiển thị RAM/CPU.",
        "Sai. Lệnh `describe nodes` hiển thị chi tiết mọi cấu hình và Events của Node, rất dài dòng.",
        "Sai. Lệnh `status` không tồn tại trong Kubernetes."
      ]
    },
    {
      question: "Lợi ích cốt lõi của việc sử dụng 'Secret' thay vì 'ConfigMap' trong Kubernetes là gì?",
      options: [
        "Dùng Secret để bảo vệ thông tin nhạy cảm (như mật khẩu, khóa API) bằng cách mã hóa Base64 trước khi lưu vào etcd",
        "Dùng Secret để gia tăng tốc độ đọc dữ liệu tĩnh (như cấu hình Nginx) bằng cách mã hóa Base64 trước khi lưu vào etcd",
        "Dùng Secret để chia sẻ cấu hình mạng cho tất cả các Pod bằng cách mã hóa Base64 trước khi lưu vào etcd",
        "Dùng Secret để khởi động các tiến trình ẩn (Daemon) bằng cách mã hóa Base64 trước khi lưu vào etcd"
      ],
      correct: 0,
      explanation: "Mặc định, ConfigMap lưu văn bản thô (Plain Text), ai có quyền xem là thấy được chuỗi. Secret mặc định áp dụng mã hóa Base64 (dù dễ giải mã nhưng vẫn an toàn hơn plain text), và thường được K8s mã hóa thêm ở tầng etcd (Encryption at Rest) trong các cụm xịn.",
      wrongExplanations: [
        "",
        "Sai ở `gia tăng tốc độ`. Secret không sinh ra để làm công cụ Cache tăng tốc.",
        "Sai ở `chia sẻ cấu hình mạng`. Mạng không phải dữ liệu nhạy cảm, người ta dùng ConfigMap cho mạng.",
        "Sai ở `khởi động tiến trình ẩn`. Nhiệm vụ đó là của DaemonSet."
      ]
    },
    {
      question: "Trong cấu trúc của Ansible, file 'Inventory' chứa thông tin gì?",
      options: [
        "Chứa danh sách địa chỉ IP hoặc Hostname của các máy chủ mà Ansible sẽ quản lý",
        "Chứa danh sách các công việc (tasks) bằng ngôn ngữ YAML mà Ansible sẽ thực thi",
        "Chứa danh sách mật khẩu truy cập cơ sở dữ liệu mà Ansible sẽ sử dụng",
        "Chứa danh sách các module Python bổ sung mà Ansible sẽ tự động tải về"
      ],
      correct: 0,
      explanation: "Inventory (như kho hàng) là nơi Ansible đọc để biết: 'Tôi cần phải SSH vào bao nhiêu máy chủ, IP của chúng là gì, nằm ở nhóm (group) web hay db?'.",
      wrongExplanations: [
        "",
        "Sai. File chứa các công việc YAML gọi là Playbook.",
        "Sai. File chứa mật khẩu nhạy cảm thường lưu bằng Ansible Vault.",
        "Sai. File chứa thư viện phụ thuộc thường nằm trong `requirements.yml` (Ansible Galaxy)."
      ]
    },
    {
      question: "Để lưu dữ liệu dài hạn trên Cloud với chi phí cực kỳ rẻ, nhưng chấp nhận việc mất từ 3-5 tiếng đồng hồ mới truy xuất lại được dữ liệu (khi cần), bạn chọn dịch vụ nào của AWS?",
      options: [
        "Dịch vụ lưu trữ Amazon S3 Glacier",
        "Dịch vụ lưu trữ Amazon S3 Standard",
        "Dịch vụ lưu trữ Amazon Elastic Block Store (EBS)",
        "Dịch vụ lưu trữ Amazon Elastic File System (EFS)"
      ],
      correct: 0,
      explanation: "S3 Glacier là dịch vụ 'kho lưu trữ lạnh' (Archive). Phù hợp để ném các file sao lưu (backup log, database cũ) vào đó để tích trữ nhiều năm với giá rẻ mạt, vì bình thường chả bao giờ thèm xem lại.",
      wrongExplanations: [
        "",
        "Sai ở `S3 Standard`. Loại này đắt tiền nhưng cho phép truy cập liên tục, tức thì (mili giây).",
        "Sai ở `EBS`. Đây là ổ cứng cắm vào máy ảo EC2, chạy hệ điều hành, giá rất đắt.",
        "Sai ở `EFS`. Đây là mạng chia sẻ file (như NFS) dùng chung cho nhiều EC2, không phải lưu trữ lạnh."
      ]
    },
    {
      question: "Biểu thức PromQL: `up == 0` có ý nghĩa gì khi bạn truy vấn trên Grafana?",
      options: [
        "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG BỊ SẬP (không thể kết nối được)",
        "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG HOẠT ĐỘNG (có thể kết nối được)",
        "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG KHỞI ĐỘNG (chưa sẵn sàng phục vụ)",
        "Tìm kiếm và hiển thị tất cả các máy chủ hoặc dịch vụ hiện ĐANG BẢO TRÌ (bị quản trị viên khóa)"
      ],
      correct: 0,
      explanation: "Metric `up` là metric mặc định của Prometheus. Nếu nó kéo (scrape) dữ liệu thành công từ 1 đối tượng, giá trị trả về là 1. Nếu không kết nối được (máy chết, mạng đứt), giá trị trả về là 0.",
      wrongExplanations: [
        "",
        "Sai. Máy chủ đang hoạt động (UP) sẽ có giá trị là 1.",
        "Sai. Prometheus chỉ có nhị phân 0 (chết) hoặc 1 (sống), không có trạng thái Đang Khởi Động.",
        "Sai. Trạng thái bảo trì cũng không được định nghĩa mặc định bởi metric `up`."
      ]
    },
    {
      question: "Trong Terraform, nếu bạn muốn một tài nguyên phải phụ thuộc và chỉ được tạo ra sau khi một tài nguyên khác đã tạo xong (ví dụ: Tạo máy chủ trước rồi mới tạo ổ cứng cho nó), bạn khai báo tham số gì?",
      options: [
        "Khai báo tham số depends_on",
        "Khai báo tham số count_on",
        "Khai báo tham số wait_for",
        "Khai báo tham số link_to"
      ],
      correct: 0,
      explanation: "Mặc định Terraform chạy tạo tài nguyên song song cực nhanh. Nếu muốn thiết lập thứ tự bắt buộc tuần tự A xong mới tới B, ta bỏ tham số `depends_on = [A]` vào trong block của B.",
      wrongExplanations: [
        "",
        "Sai. Terraform không có tham số `count_on` (Chỉ có tham số `count` để tạo nhiều bản sao).",
        "Sai. Terraform không dùng `wait_for` (Đó thường là cơ chế của Docker Compose hoặc Ansible).",
        "Sai. Tham số `link_to` không tồn tại trong Terraform."
      ]
    },
    {
      question: "Cơ chế 'Rolling Update' trong Kubernetes giúp đảm bảo tính khả dụng (High Availability) như thế nào khi bạn thay đổi phiên bản (image) của một Deployment?",
      options: [
        "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách tạo dần Pod mới và xóa dần Pod cũ một cách nhịp nhàng",
        "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách xóa ngay toàn bộ Pod cũ rồi mới bắt đầu tạo Pod mới",
        "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách nhân đôi sức mạnh phần cứng của máy chủ lên ngay lập tức",
        "Bảo đảm ứng dụng KHÔNG BỊ GIÁN ĐOẠN bằng cách chuyển hướng 100% người dùng sang một cụm K8s hoàn toàn mới"
      ],
      correct: 0,
      explanation: "Đó là thuật toán mặc định của K8s: Tạo ra 1 Pod phiên bản v2 -> Đợi nó Ready -> Chuyển một chút khách hàng sang -> Tắt 1 Pod v1. Cứ thế 'lăn' (rolling) dần cho đến hết 100%.",
      wrongExplanations: [
        "",
        "Sai ở `xóa ngay toàn bộ`. Cách này gọi là 'Recreate', sẽ gây ra thời gian chết (Downtime) vì phải chờ Pod mới khởi động lên.",
        "Sai. Kubernetes là ảo hóa ứng dụng, không tự động đi hàn thêm thanh RAM hay chíp CPU vật lý vào máy chủ được.",
        "Sai. Chuyển sang cụm mới hoàn toàn gọi là Blue/Green Deployment hoặc Disaster Recovery, không phải Rolling Update."
      ]
    },
    {
      question: "Tại sao nên dùng Terraform Cloud hoặc AWS S3 + DynamoDB để lưu file `terraform.tfstate` thay vì lưu cục bộ trên máy tính cá nhân?",
      options: [
        "Để đảm bảo nhiều kỹ sư trong team có thể TƯƠNG TÁC CHUNG với hạ tầng mà không bị xung đột, ghi đè file của nhau",
        "Để đảm bảo file code Terraform (.tf) được TƯƠNG TÁC CHUNG với các công cụ kiểm thử bảo mật của AWS",
        "Để đảm bảo máy tính của lập trình viên TƯƠNG TÁC CHUNG được với giao diện Web Console của hệ thống đám mây",
        "Để đảm bảo mã nguồn ứng dụng web được TƯƠNG TÁC CHUNG với hạ tầng phân phối nội dung CDN"
      ],
      correct: 0,
      explanation: "Nếu hai ông kỹ sư A và B đều gõ `terraform apply` cùng một lúc trên máy tính riêng của họ, hạ tầng AWS sẽ bị tạo trùng lặp hoặc nát bét. Lưu State lên mây có tính năng khóa (State Locking), A đang chạy thì B phải đợi.",
      wrongExplanations: [
        "",
        "Sai ở `công cụ kiểm thử`. Lưu State không liên quan đến kiểm thử bảo mật mã code .tf (Việc đó dùng Tfsec).",
        "Sai ở `giao diện Web Console`. Không lưu State lên mây bạn vẫn đăng nhập và thao tác Web Cloud bình thường.",
        "Sai. State file chứa hạ tầng, không chứa mã nguồn (HTML/JS) của ứng dụng."
      ]
    },
    {
      question: "Câu lệnh nào của Docker giúp bạn tạo ra một bản đóng gói (image) từ một file cấu hình mang tên `Dockerfile` nằm trong thư mục hiện tại?",
      options: [
        "docker build -t <tên-image> .",
        "docker create -t <tên-image> .",
        "docker run -t <tên-image> .",
        "docker compile -t <tên-image> ."
      ],
      correct: 0,
      explanation: "Lệnh `docker build` đọc từng dòng trong Dockerfile để xây dựng nên Image. Dấu chấm `.` ở cuối cùng cực kỳ quan trọng, nó báo cho Docker biết đường dẫn chứa các file mã nguồn hiện tại.",
      wrongExplanations: [
        "",
        "Sai ở lệnh `create`. Lệnh này dùng để tạo ra một container từ Image có sẵn (nhưng chưa khởi động nó).",
        "Sai ở lệnh `run`. Lệnh này dùng để tạo VÀ chạy một container từ Image có sẵn.",
        "Sai ở lệnh `compile`. Docker không có lệnh compile."
      ]
    },
    {
      question: "Trong cấu hình Pipeline của Jenkins, `stages` khác với `steps` như thế nào?",
      options: [
        "Stages là các CHẶNG LỚN (ví dụ: Build, Test, Deploy); Steps là CÁC BƯỚC NHỎ thực thi mã lệnh bên trong một chặng",
        "Stages là CÁC BƯỚC NHỎ thực thi mã lệnh bên trong một chặng; Steps là các CHẶNG LỚN (ví dụ: Build, Test, Deploy)",
        "Stages là CÁC NHÁNH ĐIỀU KIỆN rẽ nhánh trong pipeline; Steps là CÁC BƯỚC NHỎ thực thi mã lệnh bên trong một chặng",
        "Stages là CÁC CHẶNG LỚN (ví dụ: Build, Test, Deploy); Steps là CÁC CÔNG CỤ cài đặt từ bên ngoài vào Jenkins"
      ],
      correct: 0,
      explanation: "Pipeline bao gồm nhiều Stage (Giai đoạn). Ví dụ Stage 'Test' sẽ chứa nhiều Step như 'chạy npm run test', 'xuất báo cáo coverage'.",
      wrongExplanations: [
        "",
        "Sai hoàn toàn vì khái niệm bị đảo ngược với nhau.",
        "Sai ở `nhánh điều kiện`. Stages tuôn chảy theo đường thẳng tuần tự, để rẽ nhánh ta dùng khối lệnh `when`.",
        "Sai ở `các công cụ`. Steps thực thi lệnh Bash/PowerShell, công cụ cài đặt là Plugins."
      ]
    },
    {
      question: "Nếu lệnh `terraform destroy` quá nguy hiểm và có thể đánh sập cả hệ thống công ty, một Kỹ sư DevOps tốt nên làm gì với hạ tầng Production?",
      options: [
        "Bật tính năng Khóa bảo vệ (prevent_destroy = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)",
        "Bật tính năng Ẩn danh (hide_resources = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)",
        "Bật tính năng Phục hồi (auto_recover = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)",
        "Bật tính năng Chuyển hướng (forward_destroy = true) bên trong cấu hình của các tài nguyên quan trọng (như Database)"
      ],
      correct: 0,
      explanation: "Khối `lifecycle { prevent_destroy = true }` là một chốt an toàn (safe-guard). Nếu vô tình ai đó gõ lệnh hủy, Terraform sẽ bắn ra lỗi từ chối thực thi đối với những block resource này.",
      wrongExplanations: [
        "",
        "Sai. Terraform không có tính năng ẩn danh tài nguyên để chống destroy.",
        "Sai. Terraform không có tính năng auto_recover, nếu đã xóa là mất trắng (trừ khi có backup database riêng).",
        "Sai. Không tồn tại tham số forward_destroy."
      ]
    },
    {
      question: "Lệnh `git clone` thực hiện thao tác gì?",
      options: [
        "Tạo một bản sao ĐẦY ĐỦ của remote repository (gồm code, lịch sử, các nhánh) về máy tính cá nhân",
        "Tạo một bản sao TRỐNG RỖNG của remote repository (không code, không lịch sử) về máy tính cá nhân",
        "Tạo một bản sao CHỈ CHỨA LỊCH SỬ của remote repository (không code, chỉ logs) về máy tính cá nhân",
        "Tạo một bản sao LIÊN KẾT của remote repository (code để trên mạng, không tải về) trên máy tính cá nhân"
      ],
      correct: 0,
      explanation: "Lệnh `clone` tải toàn bộ kho chứa (Repository) về máy bạn. Do tính phân tán của Git, máy bạn lúc này cũng là một kho chứa độc lập hoàn chỉnh như trên mạng.",
      wrongExplanations: [
        "",
        "Sai. Tải về nguyên cục mã nguồn chứ không phải bản trống rỗng.",
        "Sai. Nó tải cả mã nguồn hiện tại, không chỉ tải log.",
        "Sai. Nó tải vật lý về ổ cứng, có thể làm việc không cần Internet."
      ]
    },
    {
      question: "Đặc tính 'Độ linh hoạt (Agility)' mà Điện toán đám mây (Cloud) mang lại được định nghĩa tốt nhất là gì?",
      options: [
        "Giúp nhóm lập trình viên THÍCH NGHI NHANH CHÓNG với thị trường bằng cách khởi tạo hàng trăm máy chủ mới chỉ trong vòng vài phút",
        "Giúp nhóm lập trình viên TIẾT KIỆM TIỀN MẶT với thị trường bằng cách khấu hao dần thiết bị vật lý trong vòng vài phút",
        "Giúp nhóm lập trình viên LÀM CHỦ PHẦN CỨNG với thị trường bằng cách truy cập trực tiếp vào dây cáp mạng trong vòng vài phút",
        "Giúp nhóm lập trình viên GIẤU KÍN MÃ NGUỒN với thị trường bằng cách tắt toàn bộ tường lửa của Cloud trong vòng vài phút"
      ],
      correct: 0,
      explanation: "Ngày xưa để mua 1 server cần họp báo giá, chờ 2 tháng ship hàng, cắm cáp. Ngày nay lên Cloud, 1 click chuột có ngay server để code thử nghiệm ý tưởng mới ngay lập tức. Đó là tính Nhanh nhẹn/Linh hoạt.",
      wrongExplanations: [
        "",
        "Sai ở `khấu hao dần thiết bị`. Đó là bài toán về Tối ưu chi phí (Variable vs Capital Expense), không mô tả chữ Agility.",
        "Sai ở `làm chủ phần cứng`. Lên Cloud là bạn thuê máy ảo, bạn KHÔNG ĐƯỢC PHÉP can thiệp vào máy vật lý và cáp mạng.",
        "Sai ở `tắt tường lửa`. Tắt tường lửa sẽ làm hệ thống bị hack ngay lập tức."
      ]
    },
    {
      question: "Dịch vụ Elastic Load Balancing (ELB) của AWS kết hợp hoàn hảo nhất với dịch vụ nào để tự động đối phó với những ngày siêu sale như Black Friday?",
      options: [
        "Amazon EC2 Auto Scaling",
        "Amazon RDS Multi-AZ",
        "Amazon S3 Glacier",
        "Amazon Virtual Private Cloud (VPC)"
      ],
      correct: 0,
      explanation: "Khi người dùng đổ dồn vào mua hàng, Auto Scaling tự động tạo thêm 5 máy ảo EC2 mới. Bộ cân bằng tải ELB sẽ phát hiện các máy mới này và tự động chia đều khách hàng vào 5 máy đó để không máy nào bị chết.",
      wrongExplanations: [
        "",
        "Sai. RDS Multi-AZ là cơ chế đồng bộ Database sang khu vực khác để dự phòng lỗi, không đối phó trực tiếp lượng người truy cập Web.",
        "Sai. Glacier là kho lưu trữ lạnh.",
        "Sai. VPC chỉ là ranh giới mạng riêng tư."
      ]
    },
    {
      question: "Sự khác biệt căn bản giữa một nhánh (Branch) và một thẻ (Tag) trong Git là gì?",
      options: [
        "Nhánh là một con trỏ có thể DI CHUYỂN TIẾP lên khi có commit mới; Thẻ là một điểm đánh dấu CỐ ĐỊNH đóng băng tại một commit cụ thể",
        "Nhánh là một điểm đánh dấu CỐ ĐỊNH đóng băng tại một commit cụ thể; Thẻ là một con trỏ có thể DI CHUYỂN TIẾP lên khi có commit mới",
        "Nhánh là một tập tin nén LƯU TRỮ SOURCE CODE cục bộ; Thẻ là một tập tin nén LƯU TRỮ SOURCE CODE trên máy chủ mạng",
        "Nhánh là một phiên bản phần mềm ĐÃ PHÁT HÀNH; Thẻ là một phiên bản phần mềm ĐANG PHÁT TRIỂN dở dang"
      ],
      correct: 0,
      explanation: "Ví dụ: Nhánh `main` sẽ liên tục dài ra thêm mỗi ngày. Nhưng Thẻ `v1.0.0` được đính vào commit lúc 8h sáng thứ Hai, thì 1 năm sau thẻ `v1.0.0` vẫn chỉ đứng im ở đúng cái commit đó (Snapshot bất biến).",
      wrongExplanations: [
        "",
        "Sai hoàn toàn vì định nghĩa bị ngược 100%.",
        "Sai. Cả nhánh và thẻ đều là những con trỏ tham chiếu siêu nhẹ, không phải file nén .zip.",
        "Sai. Thường người ta dùng Nhánh (như `feature`, `dev`) để phát triển dở dang, còn dùng Thẻ (như `v1.0.0`) để đánh dấu phiên bản ĐÃ phát hành."
      ]
    },
    {
      question: "Tại sao trong file cấu hình Kubernetes YAML, trường `apiVersion` lại cực kỳ quan trọng?",
      options: [
        "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định MẪU CẤU TRÚC chuẩn mà cụm K8s phải dùng để đọc hiểu file",
        "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định SỐ LƯỢNG BẢN SAO chuẩn mà cụm K8s phải dùng để đọc hiểu file",
        "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định ĐỊA CHỈ IP chuẩn mà cụm K8s phải dùng để đọc hiểu file",
        "Vì K8s liên tục phát triển mạnh mẽ, các tính năng cũ bị loại bỏ (Deprecate), apiVersion xác định NỀN TẢNG PHẦN CỨNG chuẩn mà cụm K8s phải dùng để đọc hiểu file"
      ],
      correct: 0,
      explanation: "K8s thay đổi rất nhanh (vd: `apps/v1beta1` bị xóa bỏ và thay bằng `apps/v1`). Nếu apiVersion sai, K8s sẽ từ chối đọc file YAML của bạn vì cấu trúc schema bên dưới không còn khớp nữa.",
      wrongExplanations: [
        "",
        "Sai ở `số lượng bản sao`. Số lượng là tham số `replicas` trong khối spec.",
        "Sai ở `địa chỉ IP`. File YAML hiếm khi ghi cứng địa chỉ IP tĩnh.",
        "Sai ở `nền tảng phần cứng`. File YAML không quan tâm phần cứng ở dưới là x86 hay ARM."
      ]
    },
    {
      question: "Đâu là vòng đời lưu trữ điển hình của một file ít truy cập trên Amazon S3 (S3 Lifecycle) nhằm tối ưu chi phí cho Doanh nghiệp?",
      options: [
        "Lưu ở S3 Standard (30 ngày) -> Chuyển sang S3 Standard-IA (90 ngày) -> Đóng băng tại S3 Glacier",
        "Lưu ở S3 Glacier (30 ngày) -> Chuyển sang S3 Standard-IA (90 ngày) -> Đóng băng tại S3 Standard",
        "Lưu ở S3 Standard (30 ngày) -> Chuyển sang S3 Glacier (90 ngày) -> Rã đông tại S3 Standard-IA",
        "Lưu ở S3 Standard-IA (30 ngày) -> Chuyển sang S3 Standard (90 ngày) -> Xóa toàn bộ khỏi Glacier"
      ],
      correct: 0,
      explanation: "Tháng đầu tiên file vừa tạo sẽ được truy cập nhiều (S3 Standard - đắt nhất). Sau vài tháng không ai thèm đọc, đưa về dạng ít truy cập (IA - rẻ hơn). Quá 1 năm đưa vào kho lạnh (Glacier - rẻ như bèo).",
      wrongExplanations: [
        "",
        "Sai hoàn toàn vì quy trình đi ngược từ kho lạnh (Glacier) lên vùng nóng.",
        "Sai vì đã đóng băng Glacier thì phải lưu luôn, nếu rã đông về lại thì tốn tiền băng thông.",
        "Sai vì đi ngược từ IA lên Standard làm tăng chi phí bất hợp lý."
      ]
    },
    {
      question: "Tính năng 'Bất biến (Immutability)' của Docker Container mang ý nghĩa gì trong quy trình CI/CD?",
      options: [
        "Sau khi Build thành Image, bản thân nó ĐÓNG BĂNG, đảm bảo test thành công trên máy Dev thì sẽ chạy giống y hệt 100% trên Production",
        "Sau khi Build thành Image, bản thân nó LINH HOẠT, tự động tùy chỉnh logic code khi phát hiện chạy trên môi trường Production",
        "Sau khi Build thành Image, bản thân nó TỰ SAO CHÉP, liên tục tạo ra hàng trăm máy ảo dự phòng trên Production",
        "Sau khi Build thành Image, bản thân nó TỰ MÃ HÓA, không cho phép quản trị viên xem cấu hình bên trong máy Production"
      ],
      correct: 0,
      explanation: "Immutability (Bất biến) có nghĩa là không bao giờ thay đổi. Nhờ đóng băng toàn bộ từ Hệ điều hành, Nodejs, NPM đến Source Code, rủi ro lệch pha môi trường (Môi trường Test chạy được, Môi trường Thật lỗi tè le) bị tiêu diệt hoàn toàn.",
      wrongExplanations: [
        "",
        "Sai ở `Linh hoạt/tùy chỉnh`. Container không bao giờ tự ý sửa đổi code logic.",
        "Sai ở `Tự sao chép`. Tính năng nhân bản hàng loạt là của Kubernetes, không phải bản chất 1 container gốc.",
        "Sai ở `Tự mã hóa`. Image Docker có thể dễ dàng giải phẫu (inspect) bên trong."
      ]
    },
    {
      question: "Lệnh `terraform apply -auto-approve` giúp ích gì trong quá trình tự động hóa CI/CD Pipeline (như Jenkins)?",
      options: [
        "Bỏ qua bước nhắc nhở người dùng gõ chữ 'yes' xác nhận, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng trên Cloud",
        "Bỏ qua bước tải plugin giao tiếp với Cloud, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng trên ổ cứng cục bộ",
        "Bỏ qua bước kiểm tra định dạng khoảng trắng của file, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng trên Cloud",
        "Bỏ qua bước khóa file trạng thái State, Terraform sẽ TỰ ĐỘNG CHẠY và tạo tài nguyên thẳng vào ban đêm"
      ],
      correct: 0,
      explanation: "Khi chạy trong Jenkins (môi trường không có người ngồi giám sát - Non-interactive), nếu Terraform dừng lại hỏi 'Bạn có chắc chắn muốn tạo 5 máy ảo không? Gõ yes để tiếp tục', pipeline sẽ bị treo vĩnh viễn chờ nhập phím.",
      wrongExplanations: [
        "",
        "Sai. Terraform bắt buộc phải tải plugin qua lệnh `init` mới kết nối Cloud được.",
        "Sai. Kiểm tra định dạng là lệnh `fmt`, hoàn toàn không liên quan đến lệnh `apply`.",
        "Sai. Vẫn bị khóa file State bình thường để đảm bảo an toàn."
      ]
    },
    {
      question: "Thành phần cốt lõi của Azure quản lý cấu trúc phân cấp Quyền truy cập (RBAC), Quản lý người dùng, Danh tính được Microsoft sử dụng là gì?",
      options: [
        "Microsoft Azure Active Directory (nay đổi tên là Entra ID)",
        "Microsoft Azure SQL Database (nay đổi tên là Cosmos DB)",
        "Microsoft Azure Virtual Network (nay đổi tên là VNet)",
        "Microsoft Azure Storage Account (nay đổi tên là Data Lake)"
      ],
      correct: 0,
      explanation: "Azure AD (hoặc Entra ID) là con át chủ bài của hệ sinh thái Microsoft, xử lý đăng nhập, bảo mật danh tính, cấp quyền 2 lớp (MFA) cho mọi dịch vụ.",
      wrongExplanations: [
        "",
        "Sai. Đây là mảng cơ sở dữ liệu.",
        "Sai. Đây là hạ tầng mạng riêng ảo.",
        "Sai. Đây là kho lưu trữ file dữ liệu lớn."
      ]
    },
    {
      question: "Việc ứng dụng chia nhỏ thành các 'Microservices' kết hợp với công nghệ Docker Container giải quyết triệt để bài toán nào sau đây của mô hình phần mềm cũ (Monolithic)?",
      options: [
        "Không thể mở rộng (Scale) CỤC BỘ một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Thanh toán bị nghẽn nhưng phải nâng cấp RAM cho toàn bộ app)",
        "Không thể quản lý (Manage) TOÀN BỘ một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Đăng nhập bị nghẽn nhưng phải tắt điện toàn bộ server)",
        "Không thể thiết kế (Design) GIAO DIỆN một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Tìm kiếm bị nghẽn nhưng phải đổi màu nút bấm của toàn bộ app)",
        "Không thể thu nhỏ (Shrink) BĂNG THÔNG một tính năng cụ thể bị quá tải (Ví dụ: Chỉ tính năng Tải file bị nghẽn nhưng phải đổi gói cáp quang của toàn bộ app)"
      ],
      correct: 0,
      explanation: "Ứng dụng Monolithic (nguyên khối) giống như 1 chiếc thuyền dính liền. Nếu khu bếp bị nặng, bạn phải làm cái vỏ thuyền to ra. Microservices tách biệt hoàn toàn, tính năng nào tải nặng thì ta mở rộng đúng 1 cụm tính năng đó (dùng K8s nhân bản Docker của nó).",
      wrongExplanations: [
        "",
        "Sai. Bạn vẫn có thể quản lý được, chỉ là tốn kém tiền bạc mua phần cứng dư thừa.",
        "Sai. Thiết kế giao diện Front-end không liên quan trực tiếp đến kiến trúc hệ thống Back-end.",
        "Sai. Vấn đề nghẽn cổ chai nằm ở sức mạnh tính toán (CPU/RAM/DB Connections), không phải mua gói cước mạng Internet lớn hơn."
      ]
    },
    {
      question: "Trong Kubernetes, sự khác biệt giữa `Liveness Probe` và `Readiness Probe` là gì?",
      options: [
        "Liveness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ khởi động lại). Readiness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì chặn không cho người dùng kết nối tới)",
        "Liveness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì chặn không cho người dùng kết nối tới). Readiness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ khởi động lại)",
        "Liveness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ xóa toàn bộ Cluster). Readiness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì sẽ chuyển App sang Node khác)",
        "Liveness kiểm tra xem App SẴN SÀNG CHƯA (Nếu chưa thì tự động tăng RAM). Readiness kiểm tra xem App CÓ CÒN SỐNG KHÔNG (Nếu treo sẽ tự động mở thêm băng thông mạng)"
      ],
      correct: 0,
      explanation: "Liveness giống như nhịp tim (còn đập không? Chết rồi thì hồi sinh). Readiness giống như cửa hàng mở cửa nhưng nhân viên đang lau sàn (Sống nhưng chưa phục vụ được khách hàng, tạm thời đóng cổng mạng đi vào).",
      wrongExplanations: [
        "",
        "Sai hoàn toàn vì khái niệm bị đảo ngược.",
        "Sai. Việc xóa cụm hay chuyển Node là sai thẩm quyền, Probe chỉ khởi động lại hoặc ngắt kết nối mạng tại chỗ.",
        "Sai. Probe không tự ý can thiệp vào tài nguyên vật lý phần cứng của máy chủ."
      ]
    },
    {
      question: "Sự phân chia mô hình triển khai đám mây (Cloud Delivery Models) thành IaaS, PaaS, SaaS phụ thuộc hoàn toàn vào yếu tố nào?",
      options: [
        "Mức độ TRÁCH NHIỆM quản lý và bảo trì hệ thống được chia sẻ giữa nhà cung cấp Cloud và khách hàng",
        "Mức độ CHI PHÍ hàng tháng mà khách hàng phải đóng cho các nhà mạng cung cấp Cloud",
        "Mức độ BẢO MẬT dữ liệu cao hay thấp được cấu hình bởi các nhà cung cấp Cloud và khách hàng",
        "Mức độ BĂNG THÔNG tốc độ tải file của hệ thống được giới hạn bởi các nhà cung cấp Cloud"
      ],
      correct: 0,
      explanation: "Trong IaaS, bạn quản lý từ hệ điều hành (OS) trở lên. Trong PaaS, bạn chỉ lo viết Code, nhà mạng lo quản lý máy chủ. Trong SaaS, bạn chỉ là người thụ hưởng (User), nhà mạng lo từ A-Z. Đó chính là Shared Responsibility Model.",
      wrongExplanations: [
        "",
        "Sai. Tiền không quy định bản chất mô hình dịch vụ (SaaS đôi khi đắt hơn mua IaaS về tự cài).",
        "Sai. AWS bảo mật ngang nhau cho mọi lớp hạ tầng vật lý của họ, rủi ro bảo mật sinh ra do lập trình viên cấu hình kém.",
        "Sai. Băng thông chỉ là 1 thông số phần cứng."
      ]
    },
    {
      question: "Một Lập trình viên đang than phiền: 'Code chạy ngon trên máy Local Windows của tôi, nhưng đẩy lên Server Linux là bị sập do khác phiên bản thư viện'. Công nghệ DevOps nào sinh ra để tiêu diệt bài toán đau đầu này?",
      options: [
        "Công nghệ đóng gói Docker Container",
        "Công nghệ quản lý máy chủ Ansible",
        "Công nghệ đồng bộ hóa GitHub Actions",
        "Công nghệ quản lý dự án Jira Software"
      ],
      correct: 0,
      explanation: "Docker đóng gói luôn Môi trường HĐH + Thư Viện + Mã Nguồn thành 1 cục Image duy nhất. Chỉ cần server cài Docker Engine, image kéo về chạy sẽ đúng hệt 100% như trên máy Local.",
      wrongExplanations: [
        "",
        "Sai. Ansible cài đặt server có thể vẫn bị lỗi khác biệt nhân hệ điều hành (CentOS vs Ubuntu).",
        "Sai. Github Actions tự động hóa luồng chạy, không trực tiếp giải quyết sự khác biệt về HĐH ảo hóa ứng dụng.",
        "Sai. Jira để quản lý task/bug, không liên quan đến Code."
      ]
    }
  ]
};

essaySets['essay_on_tap_9'] = {
  title: "Tự Luận - Đề Tổng Hợp 09",
  description: "2 Câu hỏi mở rộng (Tập trung vào giải pháp Cloud & CI/CD).",
  questions: [
    {
      question: "Trình bày tình huống thực tế: Bạn làm việc cho một trang báo mạng. Bình thường lượng truy cập rất thấp, nhưng khi có sự kiện (như Đội tuyển Việt Nam vô địch), người dùng truy cập tăng đột biến gấp 50 lần trong vài giờ. Giải thích cách bạn sử dụng 3 dịch vụ của đám mây AWS (Cloud Computing) để tự động chống sập trang web và tối ưu chi phí.",
      answer: "<h3>1. Ứng dụng EC2 Auto Scaling:</h3><p>Tự động hóa khả năng <b>Elasticity (Độ co giãn)</b>. Thiết lập quy tắc: Nếu CPU của các máy chủ tăng vượt ngưỡng 80%, hệ thống tự động sinh thêm máy ảo (EC2) mới trong vòng vài phút. Khi sự kiện kết thúc, CPU giảm, hệ thống tự động tắt và xóa các máy dư thừa để tránh trả phí oan.</p><h3>2. Ứng dụng Elastic Load Balancer (ELB):</h3><p>Bộ cân bằng tải hoạt động ở phía trước. Khi Auto Scaling sinh ra thêm 5 máy mới, ELB sẽ tự động nhận diện và phân chia lượng người hâm mộ truy cập đều đặn cho cả 5 máy mới này, đảm bảo không có máy nào bị quá tải cục bộ gây treo trang báo.</p><h3>3. Ứng dụng Amazon S3 và CloudFront:</h3><p>Tách các file nặng (Video bàn thắng, Hình ảnh HD) đem lưu trên S3 và kết hợp bộ nhớ đệm toàn cầu CloudFront (CDN). Nhờ đó, người dùng tải ảnh từ bộ nhớ đệm biên gần nhất, máy chủ EC2 chỉ tập trung xử lý logic truy vấn bài viết, giảm 80% áp lực băng thông vào trung tâm.</p>",
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "Cloud Computing cơ bản & Compute",
      referenceSectionId: "cloud-computing-cơ-bản"
    },
    {
      question: "Giải thích chi tiết sự khác biệt lớn nhất về vòng đời (Lifecycle) giữa môi trường truyền thống (Deploy code trực tiếp lên máy ảo thủ công) và môi trường hiện đại áp dụng nguyên lý 'Bất biến' (Immutable Infrastructure) thông qua Docker/Kubernetes.",
      answer: "<h3>1. Môi trường Truyền thống (Mutable Infrastructure):</h3><ul><li><b>Cách làm:</b> Quản trị viên SSH vào 1 con server đã chạy 3 năm, gõ lệnh <code>git pull</code> lấy code mới, sau đó cài thêm thư viện npm mới đè lên thư viện cũ.</li><li><b>Hệ quả:</b> Máy chủ biến đổi liên tục (Mutable). Sau 1 thời gian, cấu hình máy bị rác, tồn đọng file cũ. Nếu máy này sập, rất khó cấu hình lại một máy mới giống hệt 100% vì không nhớ được quá trình cài đặt 3 năm qua gồm những lệnh gì. Gọi là hiện tượng 'Configuration Drift'.</li></ul><h3>2. Môi trường Hiện đại (Immutable Infrastructure - Bất biến):</h3><ul><li><b>Cách làm:</b> Khi có tính năng mới, hệ thống CI/CD Build một hình ảnh (Docker Image) mới hoàn toàn tinh khôi chứa OS + App. Kubernetes sẽ xóa bỏ ngay lập tức Container cũ (Vứt bỏ) và khởi động Container từ Image mới này lên.</li><li><b>Hệ quả:</b> Không ai được phép SSH vào sửa code trực tiếp trên Production (Bất biến). Nếu muốn sửa, phải đi qua chu trình Build Image lại từ đầu. Đảm bảo tính minh bạch, sạch sẽ, sạch rác hệ thống, sửa lỗi thần tốc chỉ bằng cách Rollback về Image ID cũ.</li></ul>",
      referenceFile: "01_DevOps_Introduction.md",
      referenceSection: "Đặc tính Container (Immutability)",
      referenceSectionId: "so-sánh-vm-và-container"
    }
  ]
};

// Insert "" at correct positions for trickyExplanations
if (quizSets['on_tap_9']) {
  quizSets['on_tap_9'].questions.forEach(q => {
    if (q.wrongExplanations && q.wrongExplanations.length === 3) {
      q.wrongExplanations.splice(q.correct, 0, "");
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Generated Set 09 successfully.');
