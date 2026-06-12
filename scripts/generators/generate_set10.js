const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

// Rename existing sets
const renameMap = {
  'on_tap_1': 'Đề Ôn Tập Số 01',
  'on_tap_2': 'Đề Ôn Tập Số 02',
  'on_tap_3': 'Đề Ôn Tập Số 03',
  'on_tap_4': 'Đề Ôn Tập Số 04',
  'on_tap_5': 'Đề Ôn Tập Số 05',
  'on_tap_6': 'Đề Ôn Tập Số 06',
  'on_tap_7': 'Đề Ôn Tập Số 07',
  'on_tap_8': 'Đề Ôn Tập Số 08',
  'on_tap_9': 'Đề Ôn Tập Số 09',
  'hki_2025_2026': 'Đề HKI 2025 - 2026'
};

Object.keys(quizSets).forEach(k => {
  if (renameMap[k]) {
    quizSets[k].title = renameMap[k];
  }
});

Object.keys(essaySets).forEach(k => {
  const qk = k.replace('essay_', '');
  if (renameMap[qk]) {
    essaySets[k].title = renameMap[qk].replace('Đề', 'Tự Luận - Đề');
  }
});

// Generate Set 10
quizSets['on_tap_10'] = {
  title: "Đề Ôn Tập Số 10",
  description: "35 Câu trắc nghiệm bám sát định dạng thi thực tế.",
  questions: [
    {
      question: "Lệnh nào được sử dụng để hiển thị tất cả các containers đang chạy và đã dừng trong Docker?",
      options: [
        "docker ps -a",
        "docker ps -q",
        "docker ps -l",
        "docker ps -f"
      ],
      correct: 0,
      explanation: "Cờ `-a` (all) hiển thị toàn bộ container bất kể trạng thái.",
      wrongExplanations: [
        "",
        "Sai. Cờ `-q` chỉ in ra mã ID của container.",
        "Sai. Cờ `-l` hiển thị container được tạo gần nhất.",
        "Sai. Cờ `-f` dùng để lọc kết quả theo điều kiện."
      ],
      referenceFile: "03_Docker_va_Docker_Swarm.md",
      referenceSection: "Các lệnh Docker cơ bản"
    },
    {
      question: "Lợi ích tuyệt đối của việc áp dụng cơ chế 'Cấu hình khai báo' (Declarative) so với 'Mệnh lệnh' (Imperative) trong Kubernetes là gì?",
      options: [
        "Chỉ cần mô tả TRẠNG THÁI CUỐI CÙNG mong muốn, hệ thống sẽ tự động tính toán các bước thực thi để đạt được",
        "Chỉ cần mô tả TRẠNG THÁI HIỆN TẠI mong muốn, hệ thống sẽ tự động tính toán các bước thực thi để đạt được",
        "Chỉ cần mô tả TỪNG BƯỚC CHI TIẾT mong muốn, hệ thống sẽ tự động tính toán các trạng thái để đạt được",
        "Chỉ cần mô tả TỪNG BƯỚC BẢO MẬT mong muốn, hệ thống sẽ tự động tính toán các trạng thái để đạt được"
      ],
      correct: 0,
      explanation: "Declarative cho phép bạn định nghĩa 'Tôi muốn 3 con Nginx', thay vì 'Tạo Nginx 1, tạo Nginx 2...'. K8s sẽ tự so khớp và tạo thêm nếu thiếu.",
      wrongExplanations: [
        "",
        "Sai ở `Trạng thái hiện tại`. Mục tiêu của cấu hình là mô tả tương lai (mong muốn) chứ không phải hiện tại.",
        "Sai ở `Từng bước chi tiết`. Đó là định nghĩa của mô hình Imperative.",
        "Sai ở `Từng bước bảo mật`. Cấu hình Declarative áp dụng cho mọi tài nguyên, không chỉ bảo mật."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Kubernetes là gì?"
    },
    {
      question: "Khi làm việc với Git, lệnh nào được dùng để tạm cất các thay đổi chưa được commit đi, làm sạch nhánh hiện tại để chuyển sang nhánh khác?",
      options: [
        "git stash",
        "git clean",
        "git revert",
        "git drop"
      ],
      correct: 0,
      explanation: "Lệnh `stash` (cất giấu) lưu tạm các code đang sửa dở vào một ngăn xếp (stack), giúp thư mục làm việc trở nên sạch sẽ.",
      wrongExplanations: [
        "",
        "Sai. `git clean` sẽ xóa VĨNH VIỄN các file untracked, không thể lấy lại.",
        "Sai. `git revert` tạo một commit mới để đảo ngược commit cũ.",
        "Sai. Git không có lệnh `drop` trực tiếp ở cấp cao nhất (chỉ có `git stash drop`)."
      ],
      referenceFile: "02_Git_va_GitHub.md",
      referenceSection: "Các lệnh Git nâng cao"
    },
    {
      question: "Trong kiến trúc Master-Worker của Jenkins, quá trình phân bổ (dispatch) các công việc (jobs) được diễn ra như thế nào?",
      options: [
        "Controller chỉ Quản lý và Điều phối luồng công việc, còn việc thực thi chạy code biên dịch được giao cho các Agents",
        "Controller chỉ Thực thi và Chạy code biên dịch, còn việc điều phối luồng công việc được giao cho các Agents",
        "Controller chỉ Giám sát và Lưu trữ nhật ký hệ thống, còn việc điều phối luồng công việc được giao cho các Agents",
        "Controller chỉ Tải các Plugin từ internet về, còn việc điều phối luồng công việc được giao cho các Agents"
      ],
      correct: 0,
      explanation: "Controller là 'não' (UI, lập lịch), Agent là 'tay chân' (chạy lệnh build).",
      wrongExplanations: [
        "",
        "Sai. Controller không nên tự chạy code biên dịch để tránh bị quá tải hoặc lộ bảo mật.",
        "Sai. Việc điều phối (Schedule) bắt buộc phải do Controller làm.",
        "Sai. Controller quản lý mọi thứ, kể cả Plugin và luồng công việc."
      ],
      referenceFile: "05_Jenkins_CICD.md",
      referenceSection: "Kiến trúc Jenkins"
    },
    {
      question: "Sự khác biệt cốt lõi giữa mô hình giám sát PULL và giám sát PUSH là gì?",
      options: [
        "PULL: Máy chủ trung tâm CHỦ ĐỘNG đi lấy dữ liệu từ các ứng dụng; PUSH: Ứng dụng tự động BẮN dữ liệu về trung tâm",
        "PULL: Ứng dụng tự động BẮN dữ liệu về trung tâm; PUSH: Máy chủ trung tâm CHỦ ĐỘNG đi lấy dữ liệu từ các ứng dụng",
        "PULL: Quản trị viên CHỦ ĐỘNG bấm nút lấy dữ liệu từ các ứng dụng; PUSH: Ứng dụng tự động BẮN cảnh báo về màn hình",
        "PULL: Các ứng dụng CHỦ ĐỘNG sao chép dữ liệu cho nhau; PUSH: Các ứng dụng tự động BẮN sao lưu về máy chủ lưu trữ"
      ],
      correct: 0,
      explanation: "Ví dụ: Prometheus (Pull) sẽ đứng gõ cửa từng nhà để hỏi 'Khỏe không?'. Còn InfluxDB/Telegraf (Push) thì bắt các nhà tự động nhắn tin báo cáo tình hình về tổng đài.",
      wrongExplanations: [
        "",
        "Sai. Định nghĩa bị đảo ngược.",
        "Sai. Quá trình lấy dữ liệu diễn ra tự động theo chu kỳ (scrape_interval), không phải quản trị viên tự bấm.",
        "Sai. Giám sát hệ thống không phải là copy dữ liệu lẫn nhau."
      ],
      referenceFile: "11_Prometheus_Grafana.md",
      referenceSection: "Push model vs Pull model"
    },
    {
      question: "Để Terraform tiến hành đồng bộ hóa (refresh) file State hiện tại và tính toán ra các thay đổi sắp thực thi lên Cloud, bạn chạy lệnh nào?",
      options: [
        "terraform plan",
        "terraform sync",
        "terraform validate",
        "terraform update"
      ],
      correct: 0,
      explanation: "Lệnh `plan` so sánh file code `.tf` với file `terraform.tfstate`, và đối chiếu với tình trạng Cloud hiện tại để đưa ra kế hoạch thực thi (Execution Plan).",
      wrongExplanations: [
        "",
        "Sai. Terraform không có lệnh `sync`.",
        "Sai. Lệnh `validate` chỉ kiểm tra lỗi cú pháp (Syntax error), không kết nối với Cloud hay State.",
        "Sai. Terraform không có lệnh `update` ở cấp hạ tầng gốc."
      ],
      referenceFile: "10_Terraform_CloudFormation.md",
      referenceSection: "Quy trình chạy Terraform"
    },
    {
      question: "Trong Ansible, file cấu hình mặc định (nằm ở /etc/ansible/ansible.cfg) có thể bị ghi đè bởi file nào nếu file đó nằm trong thư mục gốc của dự án hiện tại?",
      options: [
        "ansible.cfg",
        "config.yml",
        "settings.ini",
        "ansible.yml"
      ],
      correct: 0,
      explanation: "Thứ tự ưu tiên của Ansible: Biến môi trường > `ansible.cfg` ở thư mục hiện tại > `~/.ansible.cfg` > `/etc/ansible/ansible.cfg`.",
      wrongExplanations: [
        "",
        "Sai. Tên file cấu hình Ansible chuẩn là .cfg, không phải .yml.",
        "Sai. Tên file phải là ansible.cfg.",
        "Sai. Ansible không nhận file tên ansible.yml làm cấu hình gốc."
      ],
      referenceFile: "08_Ansible.md",
      referenceSection: "Ansible Configuration"
    },
    {
      question: "Chức năng chính của 'Multi-AZ Deployment' trên dịch vụ Amazon RDS (Relational Database Service) là gì?",
      options: [
        "Tạo ra một bản sao ĐỒNG BỘ của database sang một Availability Zone khác để phục vụ cho việc chống sự cố phần cứng",
        "Tạo ra một bản sao BẤT ĐỒNG BỘ của database sang một Availability Zone khác để phục vụ cho việc tăng tốc độ đọc",
        "Tạo ra một bản sao ĐỒNG BỘ của database sang một Region hoàn toàn khác để phục vụ cho việc sao lưu dài hạn",
        "Tạo ra một bản sao BẤT ĐỒNG BỘ của database sang một Region hoàn toàn khác để phục vụ cho việc giảm chi phí"
      ],
      correct: 0,
      explanation: "Multi-AZ (Multiple Availability Zones) trong RDS dùng cơ chế sao chép đồng bộ (Synchronous replication). Nếu AZ A bị cúp điện, AZ B sẽ tự động lên nắm quyền Primary ngay lập tức mà không mất dữ liệu.",
      wrongExplanations: [
        "",
        "Sai ở `Bất đồng bộ` và `Tăng tốc độ đọc`. Bản sao Multi-AZ bị ẩn, bạn KHÔNG THỂ kết nối vào để đọc dữ liệu (Muốn tăng tốc đọc phải dùng Read Replica).",
        "Sai ở `Region hoàn toàn khác`. AZ (Availability Zone) nằm trong CÙNG MỘT Region.",
        "Sai ở `Region hoàn toàn khác`."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "AWS Global Infrastructure"
    },
    {
      question: "Trong quá trình xây dựng Dockerfile, sự khác biệt giữa chỉ thị `CMD` và `ENTRYPOINT` là gì?",
      options: [
        "ENTRYPOINT định nghĩa lệnh CHÍNH luôn luôn được chạy; CMD định nghĩa tham số MẶC ĐỊNH (có thể bị ghi đè dễ dàng)",
        "CMD định nghĩa lệnh CHÍNH luôn luôn được chạy; ENTRYPOINT định nghĩa tham số MẶC ĐỊNH (có thể bị ghi đè dễ dàng)",
        "ENTRYPOINT định nghĩa biến MÔI TRƯỜNG luôn luôn được chạy; CMD định nghĩa cổng MẠNG (có thể bị ghi đè dễ dàng)",
        "CMD định nghĩa thư mục GỐC luôn luôn được chạy; ENTRYPOINT định nghĩa người DÙNG (có thể bị ghi đè dễ dàng)"
      ],
      correct: 0,
      explanation: "Nếu bạn dùng `ENTRYPOINT ['ping']` và `CMD ['8.8.8.8']`. Khi chạy `docker run myimg`, nó chạy `ping 8.8.8.8`. Nếu bạn gõ `docker run myimg google.com`, nó chạy `ping google.com` (Ghi đè CMD).",
      wrongExplanations: [
        "",
        "Sai hoàn toàn. Khái niệm bị đảo ngược.",
        "Sai. Biến môi trường là ENV, cổng mạng là EXPOSE.",
        "Sai. Thư mục gốc là WORKDIR, người dùng là USER."
      ],
      referenceFile: "03_Docker_va_Docker_Swarm.md",
      referenceSection: "Các lệnh trong Dockerfile"
    },
    {
      question: "Nếu một Workflow Github Actions cần một biến bí mật (như Password) để deploy lên AWS, thực hành tốt nhất (Best Practice) là gì?",
      options: [
        "Lưu biến bí mật trong phần cấu hình Repository Secrets của Github, sau đó gọi ra bằng cú pháp ${{ secrets.MY_PASSWORD }}",
        "Lưu biến bí mật trong phần cấu hình Repository Variables của Github, sau đó gọi ra bằng cú pháp ${{ vars.MY_PASSWORD }}",
        "Lưu biến bí mật ngay trong file YAML của Github Actions, sau đó gọi ra bằng cú pháp ${{ env.MY_PASSWORD }}",
        "Lưu biến bí mật ngay trong file mã nguồn của Github Repository, sau đó gọi ra bằng cú pháp ${{ code.MY_PASSWORD }}"
      ],
      correct: 0,
      explanation: "Tính năng Github Secrets sẽ mã hóa giá trị của bạn. Ngay cả khi in log trong lúc chạy CI/CD, chuỗi Password sẽ tự động bị bôi đen thành dấu `***`.",
      wrongExplanations: [
        "",
        "Sai. Variables (Biến môi trường) dùng cho dữ liệu công khai không nhạy cảm (như Tên dự án, Region AWS).",
        "Sai. Viết cứng (Hardcode) password vào file YAML sẽ làm lộ mật khẩu cho bất kỳ ai đọc được code.",
        "Sai. Tương tự, lưu password vào code là một lỗ hổng bảo mật nghiêm trọng (như vụ lộ mã nguồn Uber)."
      ],
      referenceFile: "06_GitHub_Actions.md",
      referenceSection: "Tính năng Secrets"
    },
    {
      question: "Công cụ 'Kube-proxy' chạy trên tất cả các Worker Nodes có nhiệm vụ gì yếu nhất?",
      options: [
        "Quản lý các quy tắc tường lửa IPTables và duy trì kết nối mạng nội bộ giữa các Pod với nhau thông qua Service",
        "Quản lý các bản ghi DNS toàn cầu và duy trì kết nối mạng Internet bên ngoài vào các Pod thông qua Ingress",
        "Quản lý các quy tắc bảo mật IAM và duy trì kết nối mạng nội bộ giữa các Container với nhau thông qua Docker",
        "Quản lý các bản ghi cân bằng tải và duy trì kết nối phần cứng vật lý giữa các Nodes với nhau thông qua Switch"
      ],
      correct: 0,
      explanation: "Kube-proxy giống như anh cảnh sát giao thông đứng ở mỗi Node. Mỗi khi bạn tạo một Service (ảo), kube-proxy lập tức cấu hình IPTables (quy tắc định tuyến) trên Linux để hướng luồng gói tin đi đúng vào các Pod thực tế.",
      wrongExplanations: [
        "",
        "Sai. Kube-proxy không quản lý tên miền DNS toàn cầu (Việc đó của CoreDNS hoặc ExternalDNS).",
        "Sai. IAM là khái niệm của Cloud, kube-proxy không quản lý bảo mật danh tính người dùng.",
        "Sai. Kube-proxy là phần mềm chạy mạng ảo hóa, không can thiệp vào Switch vật lý của trung tâm dữ liệu."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Kiến trúc Kubernetes (Worker Node)"
    },
    {
      question: "Thuật ngữ 'Idempotency' (Tính lũy đẳng) trong Ansible ám chỉ điều gì?",
      options: [
        "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng chỉ sửa đổi nếu trạng thái hiện tại bị LỆCH so với mô tả ban đầu",
        "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng sẽ cài đặt LẠI TOÀN BỘ từ đầu giống như một lệnh Bash Script",
        "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng sẽ từ chối GHI ĐÈ dữ liệu nếu tài khoản không có quyền Admin",
        "Dù bạn có chạy một playbook 1 lần hay 100 lần, hệ thống cũng chỉ sửa đổi nếu máy chủ nằm trong DANH SÁCH ưu tiên cấu hình"
      ],
      correct: 0,
      explanation: "Idempotent là linh hồn của Ansible. Nếu bạn viết task 'Tạo thư mục /data', chạy lần 1 nó tạo. Chạy lần 2, nó thấy có rồi thì báo 'OK' (không làm gì cả), không văng lỗi như khi chạy lệnh `mkdir /data` trong bash.",
      wrongExplanations: [
        "",
        "Sai. Cài lại toàn bộ từ đầu (không kiểm tra trạng thái cũ) là tính chất yếu kém của shell script truyền thống.",
        "Sai. Tính lũy đẳng nói về trạng thái thực thi an toàn, không nói về quyền truy cập (Permission).",
        "Sai. Nó áp dụng cho MỌI máy chủ trong Inventory, không phân biệt danh sách ưu tiên."
      ],
      referenceFile: "08_Ansible.md",
      referenceSection: "Đặc điểm của Ansible (Idempotency)"
    },
    {
      question: "Trong hệ sinh thái GitOps, tại sao người ta lại khuyên tách riêng kho chứa Mã Nguồn (App Code) và kho chứa Cấu hình (Config Repo)?",
      options: [
        "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động chạy lại toàn bộ quy trình Biên Dịch Mã Nguồn nặng nề",
        "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động xóa bỏ toàn bộ Cụm Máy Chủ Kubernetes",
        "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động gửi Cảnh Báo Spam đến khách hàng",
        "Để tránh việc mỗi khi sửa một dòng lệnh Cấu hình nhỏ thì hệ thống CI/CD lại tự động tăng cấp Quyền Admin cho toàn bộ nhân viên"
      ],
      correct: 0,
      explanation: "Việc thay đổi số lượng Pod từ 3 lên 5 không đòi hỏi bạn phải build lại Docker Image (rất tốn thời gian). Tách 2 repo giúp luồng CI (Build Code) và CD (Deploy Config) độc lập hoàn toàn.",
      wrongExplanations: [
        "",
        "Sai. Không có cấu hình nào tự động xóa cụm K8s chỉ vì bạn push code cả.",
        "Sai. Việc gửi email cảnh báo cấu hình do Alertmanager quản lý, tách repo không giải quyết vấn đề spam.",
        "Sai. Phân quyền do Role-Based Access Control (RBAC) trên Git lo, không liên quan đến việc tách hay gộp repo."
      ],
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Best Practices GitOps"
    },
    {
      question: "Lệnh nào trong Kubernetes giúp bạn đưa một máy chủ Worker ra khỏi cụm một cách an toàn (dời toàn bộ Pod đang chạy sang Node khác) để bảo trì phần cứng?",
      options: [
        "kubectl drain <node-name>",
        "kubectl cordon <node-name>",
        "kubectl delete node <node-name>",
        "kubectl taint <node-name>"
      ],
      correct: 0,
      explanation: "Lệnh `drain` (rút cạn) sẽ đuổi toàn bộ Pods ra khỏi Node một cách nhẹ nhàng (Graceful Termination), cho phép Node trống rỗng để bạn tắt máy tính đi lau bụi.",
      wrongExplanations: [
        "",
        "Sai. Lệnh `cordon` chỉ đánh dấu 'Cấm cho Pod mới vào đây', nhưng KHÔNG ĐUỔI các Pod ĐANG chạy ra ngoài.",
        "Sai. `delete node` xóa thẳng Node ra khỏi K8s, nhưng không kịp rút các Pod ra an toàn gây gián đoạn dịch vụ.",
        "Sai. `taint` tạo ra các vết nhơ để xua đuổi Pod, nhưng phải tùy thuộc vào việc Pod có dung nạp (Toleration) hay không."
      ],
      referenceFile: "04_Kubernetes.md",
      referenceSection: "Quản lý Kubernetes Nodes"
    },
    {
      question: "Một trong 6 ưu điểm lớn nhất của Điện toán Đám mây (Cloud Computing) là 'Economies of Scale' có nghĩa là gì?",
      options: [
        "Khách hàng được hưởng MỨC GIÁ THẤP hơn vì nhà cung cấp Cloud mua máy chủ với quy mô siêu lớn nên tối ưu được chi phí",
        "Khách hàng được hưởng MỨC BĂNG THÔNG rộng hơn vì nhà cung cấp Cloud mua cáp quang với quy mô siêu lớn nên tối ưu được tín hiệu",
        "Khách hàng được hưởng TỐC ĐỘ TẢI nhanh hơn vì nhà cung cấp Cloud mua máy chủ với quy mô siêu lớn nên tối ưu được độ trễ mạng",
        "Khách hàng được hưởng BẢO MẬT TỐT hơn vì nhà cung cấp Cloud thuê chuyên gia với quy mô siêu lớn nên tối ưu được an toàn"
      ],
      correct: 0,
      explanation: "Lợi thế nhờ quy mô (Economies of Scale) ám chỉ việc AWS/Azure mua hàng trăm ngàn ổ cứng, CPU từ nhà sản xuất với giá sỉ cực rẻ, sau đó chia nhỏ bán lẻ cho bạn rẻ hơn rất nhiều so với bạn tự mua.",
      wrongExplanations: [
        "",
        "Sai. Cáp quang rộng hơn (Băng thông) không phản ánh trực tiếp nguyên lý kinh tế về mặt giá cả trong định nghĩa này.",
        "Sai. Tốc độ tải nhanh/Độ trễ thấp là ưu điểm của 'Go Global in Minutes' (Phủ sóng toàn cầu) thông qua các khu vực (Region) gần khách hàng.",
        "Sai. Thuê nhiều chuyên gia an ninh phản ánh sự mạnh mẽ về bảo mật, nhưng định nghĩa 'Economies of Scale' tập trung thuần túy vào chi phí."
      ],
      referenceFile: "12_Cloud_AWS_Azure.md",
      referenceSection: "6 Ưu điểm Cloud Computing"
    }
  ]
};

essaySets['essay_on_tap_10'] = {
  title: "Tự Luận - Đề Ôn Tập Số 10",
  description: "Câu hỏi thực hành tình huống nâng cao tổng hợp 10 Đề.",
  questions: [
    {
      question: "Mô tả toàn bộ luồng quy trình CI/CD hoàn chỉnh (từ khi Developer gõ lệnh `git push` cho đến khi ứng dụng chạy trên cụm Kubernetes) kết hợp giữa GitHub Actions, Docker Registry và ArgoCD.",
      answer: "<h3>Bước 1: Continuous Integration (CI) qua GitHub Actions</h3><p>Dev đẩy code lên nhánh `main`. Github Actions trigger tự động chạy Unit Test. Nếu Test qua, Actions dùng Docker để Build một Image mới, gắn Tag (ví dụ v1.2), rồi đẩy (Push) Image này lên Docker Registry (như DockerHub hoặc Amazon ECR).</p><h3>Bước 2: Cập nhật Cấu hình (Config Update)</h3><p>Cũng trong luồng Github Actions đó, nó sẽ tự động chạy một lệnh để sửa file `deployment.yaml` bên trong kho chứa cấu hình (Config Repo). Nó đổi từ dòng <code>image: myapp:v1.1</code> thành <code>image: myapp:v1.2</code>, sau đó tự động tạo commit báo hiệu bản cập nhật mới.</p><h3>Bước 3: Continuous Deployment (CD) qua ArgoCD</h3><p>ArgoCD đang đứng bên trong cụm Kubernetes, liên tục giám sát cái Config Repo kia. Nó phát hiện file `deployment.yaml` vừa có bản v1.2 mới. Nó lập tức lấy file về, ra lệnh cho Kubernetes tải Image v1.2 từ Docker Registry về, thay thế các Pod cũ và hoàn thành quy trình không chạm (Zero-touch deployment).</p>",
      referenceFile: "09_ArgoCD_GitOps.md",
      referenceSection: "Kiến trúc GitOps với ArgoCD",
      referenceSectionId: "gitops-với-kubernetes"
    }
  ]
};

// Insert "" at correct positions for trickyExplanations
if (quizSets['on_tap_10']) {
  quizSets['on_tap_10'].questions.forEach(q => {
    if (q.wrongExplanations && q.wrongExplanations.length === 3) {
      q.wrongExplanations.splice(q.correct, 0, "");
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Renamed old sets and generated Set 10 successfully.');
