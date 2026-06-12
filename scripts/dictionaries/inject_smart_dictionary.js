const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

function getSpecificExplanation(optStr) {
  const opt = optStr.toLowerCase();
  
  if (opt.includes("xóa") || opt.includes("tắt")) {
    return `Việc '${optStr}' không phải là phương pháp đúng trong DevOps vì nó thường phá vỡ tính liên tục và độ ổn định của hệ thống.`;
  }
  if (opt.includes("chỉ ") || opt.includes("chỉ dùng")) {
    return `Các công cụ DevOps hiện đại thường hỗ trợ đa nền tảng và môi trường, không bị giới hạn cứng nhắc kiểu '${optStr}'.`;
  }
  if (opt.includes("thủ công")) {
    return `DevOps đề cao tự động hóa toàn diện. Bất cứ hành động nào liên quan đến '${optStr}' đều đi ngược lại triết lý cốt lõi của DevOps.`;
  }
  if (opt.includes("sửa trực tiếp")) {
    return `Việc '${optStr}' (Configuration Drift) là một lỗi vận hành cực kỳ nghiêm trọng cần tránh, thay vào đó nên dùng IaC để đồng bộ tự động.`;
  }
  if (opt.includes("không cần") || opt.includes("không có")) {
    return `Nhận định '${optStr}' là sai lệch so với nguyên lý cấu trúc tiêu chuẩn đang được đề cập.`;
  }
  if (opt.includes("bảo mật") || opt.includes("mật khẩu")) {
    return `Xử lý '${optStr}' là chức năng của các công cụ bảo mật chuyên biệt (như HashiCorp Vault, K8s Secret), không thuộc nhiệm vụ của công cụ này.`;
  }
  if (opt.includes("tăng ram") || opt.includes("tăng dung lượng") || opt.includes("ổ cứng")) {
    return `Việc can thiệp vào tài nguyên vật lý/ảo (như '${optStr}') thuộc về mảng quản lý IaaS thấp hơn, không phải giải pháp DevOps chuẩn trong ngữ cảnh này.`;
  }
  if (opt.match(/giống nhau|như nhau|không khác/)) {
    return `Giữa các khái niệm này luôn tồn tại sự khác biệt cốt lõi về mục đích sử dụng và cơ chế hoạt động, không thể '${optStr}'.`;
  }
  if (opt.includes("chậm") || opt.includes("nhanh")) {
    return `Tốc độ (nhanh hay chậm) không phải là yếu tố định nghĩa nên bản chất kiến trúc kỹ thuật của công cụ này.`;
  }
  if (opt.includes("không thể") || opt.includes("bỏ qua")) {
    return `Triết lý DevOps không cho phép '${optStr}', mọi khâu đều cần được kiểm soát chặt chẽ và tự động hóa.`;
  }
  
  // Specific exact matches
  const dict = {
    "kubernetes job": "Kubernetes Job dùng để chạy các tác vụ chạy 1 lần rồi kết thúc (batch processing), không phải để duy trì ứng dụng liên tục.",
    "nhiều file dockerfile": "Một ứng dụng thông thường chỉ cần 1 file Dockerfile duy nhất ở thư mục gốc. Sử dụng nhiều Dockerfile không giải quyết vấn đề.",
    "bình thường": "Trạng thái 'Bình thường' quá mơ hồ và không diễn tả đúng thuật ngữ kỹ thuật chuyên ngành cần tìm.",
    "redis cache": "Redis Cache là cơ sở dữ liệu in-memory dùng để tăng tốc truy xuất dữ liệu, không đóng vai trò quản lý hay điều phối hạ tầng.",
    "monitoring": "Monitoring (Giám sát) là bước theo dõi hệ thống sau triển khai, không phải là quy trình đóng gói hay phân phối mã nguồn.",
    "rdbms": "RDBMS (CSDL quan hệ) như MySQL, PostgreSQL dùng để lưu dữ liệu dạng bảng khắt khe, không linh hoạt cho dữ liệu phi cấu trúc.",
    "documentdb": "DocumentDB là cơ sở dữ liệu NoSQL chuyên lưu trữ văn bản JSON (như MongoDB).",
    "graph database": "Graph Database chuyên dùng để lưu trữ các mối quan hệ chằng chịt phức tạp (như kết nối mạng xã hội).",
    "bash alias": "Bash alias chỉ là câu lệnh viết tắt cục bộ trên Linux, hoàn toàn không liên quan đến quy trình CI/CD tự động hóa.",
    "regex": "RegEx (Biểu thức chính quy) dùng để tìm kiếm chuỗi, không phải là ngôn ngữ định dạng file cấu hình.",
    "block storage": "Block Storage cung cấp các khối dung lượng thô (như một cái ổ cứng vật lý trống) gắn trực tiếp vào 1 máy chủ.",
    "file storage": "File Storage (ví dụ NFS) cho phép nhiều máy chủ truy cập chung vào một cây thư mục qua mạng.",
    "xml": "XML là ngôn ngữ đánh dấu, hiện ít được sử dụng trong cấu hình DevOps so với YAML/JSON vì cú pháp rườm rà, khó đọc.",
    "json": "JSON chủ yếu dùng để giao tiếp API giữa các máy, không hỗ trợ ghi chú (comment) nên ít dùng cho file cấu hình DevOps hơn YAML.",
    "maven plugin": "Maven Plugin dùng để biên dịch (build) mã nguồn Java, không có tác dụng đóng gói container hay K8s.",
    "build_id": "BUILD_ID là biến môi trường của Jenkins tự động lưu ID của lần chạy đó, không phải câu lệnh thực thi.",
    "job_name": "JOB_NAME là biến môi trường chỉ lưu trữ tên của pipeline đang chạy.",
    "os": "OS là hệ điều hành nền tảng (như Linux/Windows), không phải là thành phần của kiến trúc phần mềm được hỏi.",
    "machine": "Machine (Máy) chỉ là tài nguyên phần cứng vật lý hoặc máy ảo.",
    "container": "Container là đơn vị đóng gói ứng dụng, không phải là công cụ điều phối (orchestration) hay quản lý mạng.",
    "provider": "Trong Terraform, Provider là thư viện plugin để kết nối với các Cloud API (như AWS, Azure), không phải tài nguyên cốt lõi.",
    "c#": "C# là ngôn ngữ lập trình, nó không trực tiếp đóng vai trò như một quy trình hay công cụ DevOps.",
    "trigger: push: main": "Cú pháp này không chuẩn trong GitHub Actions (chuẩn phải là: on: push: branches: [main]).",
    "event: push": "Cú pháp này không tồn tại trong tài liệu cấu hình YAML chuẩn của GitHub Actions.",
    "run: on_push": "Cú pháp này hoàn toàn sai lệch so với cú pháp chuẩn của GitHub Actions.",
    "add cho windows": "Lệnh ADD trong Dockerfile hỗ trợ tự động giải nén file tar và tải từ URL, tính năng này giống nhau trên cả Linux và Windows.",
    "copy nhanh hơn": "Tốc độ của COPY và ADD gần như tương đương nhau, điểm khác biệt nằm ở các tính năng mở rộng của ADD.",
    "ip runner": "IP Runner không phải là một thuật ngữ có thật trong CI/CD hay mạng Kubernetes.",
    "fetch": "Lệnh 'git fetch' chỉ tải các thay đổi mới từ remote về nhánh ẩn, không tự động gộp (merge) vào code đang làm việc hiện tại.",
    "transfer": "Lệnh 'transfer' không tồn tại trong bộ lệnh cơ bản của Git.",
    "move": "Lệnh move trong hệ điều hành dùng để di chuyển file, không dùng trong Git (Git quản lý việc dời file qua lệnh mv).",
    "iso": "ISO là file ảnh của đĩa CD/DVD dùng để cài hệ điều hành, khái niệm này đã lỗi thời so với Docker/K8s.",
    "3000": "Port 3000 thường là cổng mặc định của ứng dụng React/NodeJS khi đang dev, không phải dịch vụ hệ thống.",
    "docker": "Docker Engine đơn thuần chỉ chạy container trên một máy cục bộ, không có khả năng tự động mở rộng và điều phối trên nhiều máy như K8s.",
    "excel": "Excel là phần mềm văn phòng, tuyệt đối không dùng để quản lý log, metrics hay cấu hình tự động trong DevOps.",
    "login": "Login chỉ là hành động đăng nhập đơn thuần, không phải là tên của một dịch vụ bảo mật danh tính toàn diện.",
    "workflow": "Workflow chỉ là cụm từ chỉ luồng công việc chung chung, không đại diện cho chức năng kỹ thuật cụ thể.",
    "danh sách image": "Khái niệm này (như kết quả lệnh docker images) chỉ liệt kê dữ liệu, không thực hiện hành động quản lý.",
    "cả hai": "Đáp án 'Cả hai' thường là bẫy vì các công cụ được đưa ra so sánh luôn có mục đích sử dụng và triết lý thiết kế khác hẳn nhau.",
    "developer và optimizer": "Optimizer không phải là một vai trò hay văn hóa tiêu chuẩn trong mô hình nhóm DevOps.",
    "device và options": "Các thuật ngữ này hoàn toàn xa lạ và không thuộc về bộ từ vựng của CI/CD hay DevOps.",
    "design và output": "Đây thuộc về các giai đoạn thiết kế đồ họa hoặc phần mềm cổ điển, không đại diện cho triết lý kết hợp Dev & Ops.",
    "tự cài": "Trong môi trường doanh nghiệp hiện đại, việc 'Tự cài' thủ công không được khuyến khích bằng việc dùng cấu hình tự động hóa.",
    "mô tả từng bước": "Cách tiếp cận 'Mô tả từng bước' (Imperative) dễ sinh ra lỗi và khó bảo trì hơn cách khai báo (Declarative) của IaC hiện đại.",
    "xây docker image": "Việc Xây Docker Image chỉ là một bước trong CI (Continuous Integration), chưa bao phủ toàn bộ vòng đời ứng dụng.",
    "danh sách máy": "Danh sách máy chủ (Inventory) chỉ là đầu vào cho các công cụ như Ansible, không tự nó thực thi chức năng gì.",
    "plugin": "Plugin là các đoạn mã bổ sung tính năng phụ, không phải thành phần cốt lõi (Core) đang được hỏi.",
    "web ui": "Giao diện Web (Web UI) chỉ là nơi người dùng tương tác, toàn bộ logic và chức năng mạnh mẽ đều nằm ở engine bên dưới.",
    "mã hóa": "Mã hóa (Encryption) là khía cạnh an toàn thông tin, không giải quyết vấn đề điều phối hay tự động hóa hạ tầng.",
    "gửi email": "Gửi email chỉ là một hành động cảnh báo (Alert) đơn giản, không đại diện cho cả một hệ thống Monitor phức tạp.",
    "lưu trữ": "Lưu trữ (Storage) chỉ là khái niệm vật lý để ghi dữ liệu, không có khả năng tự tính toán hay phân phối tải.",
    "coding, automation, management, support": "Bộ từ khóa này không tạo thành 5 trụ cột CALMS kinh điển của văn hóa DevOps.",
    "xem log của hệ thống": "Xem log thủ công là phương pháp bị động. DevOps hướng tới dùng ELK hoặc Prometheus để tự động cảnh báo lỗi.",
    "chạy cấu hình trước khi build": "Quy trình này không chuẩn. Trong CI, việc kiểm tra mã nguồn (linting) và build luôn diễn ra trước khi chạy cấp phát hạ tầng cấu hình.",
    "chứa mã nguồn bí mật": "Không có khái niệm 'chứa mã nguồn bí mật'. Mã nguồn dù riêng tư cũng phải được đưa vào kho lưu trữ Version Control.",
    "ẩn repository khỏi công chúng": "Đây chỉ là cài đặt Private cho repo, không phải cơ chế hay chức năng kỹ thuật DevOps.",
    "rdbms": "CSDL Quan hệ (RDBMS) hoạt động trên cấu trúc bảng cứng nhắc, rất khó mở rộng ngang (horizontal scaling) trong môi trường microservices.",
    "một container đang chạy": "Một Container đang chạy có thể bị chết bất cứ lúc nào và không có khả năng tự phục hồi nếu thiếu Orchestrator (như K8s).",
    "triển khai ứng dụng lên production 10 lần/ngày": "Đây là kết quả của DevOps, nhưng không phải là định nghĩa về công cụ được hỏi.",
    "không quá 5 ký tự": "Không có bất kỳ quy chuẩn nào trong DevOps bắt buộc cấu hình phải giới hạn độ dài ký tự ngắn như vậy.",
    "khai báo biến môi trường": "Khai báo biến môi trường chỉ là một thiết lập nhỏ, không đại diện cho tính năng của cả nền tảng.",
    "khai báo cloud provider (aws, gcp...)": "Đây là việc khai báo hạ tầng cho Terraform, không liên quan đến chủ đề đang hỏi.",
    "lưu trữ state": "Việc Lưu trữ State là của Terraform backend, không liên quan đến công cụ hoặc khái niệm đang được đề cập.",
    "tiền bạc, thời gian, máy móc": "Đây là các tài nguyên vật lý và tài chính, không phải là trụ cột văn hóa của DevOps (như CALMS).",
    "code, test, deploy": "Đây là các bước của CI/CD, chứ không phải các trụ cột văn hóa DevOps cốt lõi.",
    "windows, linux, macos": "Đây là các hệ điều hành phổ biến, không phải các thuật ngữ chuyên sâu của DevOps.",
    "cloud, api, logs, metrics, security": "Đây là các thành phần công nghệ, không phản ánh triết lý văn hóa (Culture) hay quy trình (Process) của DevOps.",
    "continuous, local, master, slave": "Thuật ngữ Master/Slave đã lỗi thời và không nằm trong trụ cột chính của văn hóa DevOps.",
    "tự động deploy lên prod": "Tự động deploy lên Prod (Continuous Deployment) là bước cuối cùng, không phản ánh chức năng của thành phần ở tầng dưới.",
    "giống hệt nhau": "Trong kỹ thuật hệ thống, hiếm khi có hai cơ chế hoặc công cụ khác tên lại có chức năng 'giống hệt nhau' 100%.",
    "khởi tạo repo mới": "Đây là lệnh `git init`, không khớp với chức năng lệnh đang hỏi.",
    "gán ip": "Chức năng gán IP thuộc về DHCP hoặc cấu hình mạng cấp thấp, không thuộc trách nhiệm của công cụ này.",
    "không có lớp nào": "Mọi Docker Image chuẩn đều được cấu tạo từ nhiều lớp (Layers) xếp chồng lên nhau để tối ưu dung lượng.",
    "lớp base image": "Base Image chỉ là lớp móng nền tảng (như Ubuntu, Alpine), không thực thi các lệnh cài đặt ứng dụng.",
    "lưu trữ data": "Việc lưu trữ dữ liệu là của Persistent Volume (K8s) hoặc Database, không phải nhiệm vụ của thành phần điều khiển.",
    "lập lịch pod": "Việc Lập lịch (nhét Pod vào Node nào) là nhiệm vụ độc quyền của Kube-scheduler.",
    "quản lý dns": "Quản lý DNS nội bộ trong K8s do CoreDNS đảm nhận, không phải của thành phần được hỏi.",
    "cài đặt plugin": "Cài đặt Plugin là hành động bổ sung tính năng, không mô tả đúng bản chất chức năng hệ thống.",
    "chạy docker": "Lệnh chạy Docker cơ bản không thể điều phối mạng lưới phức tạp giữa hàng trăm máy chủ.",
    "xóa repo": "Xóa Repository là thao tác phá hủy dự án, lệnh đang hỏi không có chức năng tiêu cực này.",
    "nơi chứa plugins": "Thư mục chứa plugins chỉ đóng vai trò lưu trữ tĩnh, không thực thi tác vụ.",
    "lịch sử chạy": "Lịch sử chạy (Build History) chỉ là kết quả ghi nhận lại của hệ thống CI/CD, không tự tạo ra hành động.",
    "bản quyền": "Vấn đề bản quyền (License) là khía cạnh pháp lý, không ảnh hưởng đến khả năng vận hành của phần mềm.",
    "tài liệu": "Tài liệu (Documentation) dành cho con người đọc hiểu, máy chủ không dùng tài liệu để cấu hình tự động.",
    "lỗi phần mềm": "Lỗi phần mềm (Bugs) là nguyên nhân do code, công cụ hạ tầng không thể tự sửa logic code bị sai.",
    "xóa state": "Trong Terraform, xóa State là hành động nguy hiểm khiến Terraform mất trí nhớ về hạ tầng, không giải quyết vấn đề.",
    "lưu source code": "Lưu mã nguồn là nhiệm vụ của Git (SCM), công cụ DevOps khác không lưu trữ thẳng mã nguồn.",
    "chứa mật khẩu": "Không bao giờ được lưu mật khẩu bản rõ ở những thành phần không chuyên trách bảo mật.",
    "không quan trọng": "Bất cứ cấu hình nào trong môi trường Production đều mang tính sống còn, không thể nói là 'không quan trọng'.",
    "quản lý user": "Quản lý người dùng thuộc mảng Identity Access Management (IAM), không phải tính năng cốt lõi của công cụ này.",
    "bỏ qua bảo mật": "Trong DevOps (đặc biệt là DevSecOps), bảo mật phải được tích hợp từ đầu, tuyệt đối cấm 'Bỏ qua bảo mật'.",
    "chỉ test ở prod": "Testing luôn phải được thực hiện từ môi trường Dev, Staging trước khi lên Prod. Test thẳng trên Prod cực kỳ rủi ro.",
    "giao cho kh": "Việc bàn giao cho khách hàng (Release) nằm ở quy trình cao hơn, công cụ kỹ thuật không trực tiếp thực hiện việc này.",
    "build lại": "Build lại toàn bộ từ đầu gây lãng phí tài nguyên nếu hệ thống có thể sử dụng bộ nhớ đệm (Cache) thông minh.",
    "tải image": "Tải Image chỉ là khâu chuẩn bị môi trường, không thể tự chạy ứng dụng nếu thiếu lệnh thực thi.",
    "ngôn ngữ": "Sự khác biệt ngôn ngữ lập trình không quyết định cơ chế hoạt động của hạ tầng DevOps bên dưới.",
    "giao diện": "Giao diện (UI) đẹp hay xấu không ảnh hưởng đến sức mạnh và logic xử lý cốt lõi của công cụ bên trong.",
    "không cần db": "Bất kỳ ứng dụng nào lưu trạng thái (như web bán hàng) đều cần Database, không thể tự vận hành hoàn toàn thiếu DB.",
    "push code": "Push Code là khâu đưa mã nguồn lên server, không thực hiện việc tính toán hay kiểm thử code đó.",
    "hợp nhất": "Hợp nhất (Merge) là thuật ngữ của Git, không mô tả đúng chức năng đóng gói ứng dụng.",
    "thông tin tài khoản": "Thông tin tài khoản là cấu hình người dùng, không ảnh hưởng đến luồng chạy CI/CD của server.",
    "người cấp server": "Người cấp server là nhân sự vật lý, không giải quyết được tính tự động hóa của hệ thống.",
    "tài khoản": "Việc phân quyền tài khoản (Account) không quyết định luồng logic định tuyến mạng hay điều phối container.",
    "script": "Script (Kịch bản bash) thường mang tính tự phát, khó bảo trì quy mô lớn bằng các cấu hình khai báo (Declarative) tiêu chuẩn.",
    "in plan": "Trong Terraform, 'in plan' chỉ hiển thị dự định tạo gì chứ không thực sự áp dụng thay đổi lên Cloud.",
    "khởi động": "Khởi động chỉ là hành động bật máy, không bao gồm bước cấu hình phần mềm bên trong máy đó.",
    "đo nhiệt độ": "Đo nhiệt độ phần cứng là việc của phần mềm IoT hoặc quản lý trung tâm dữ liệu cục bộ, không phải của Kubernetes hay DevOps.",
    "đếm request": "Đếm Request là một số liệu (Metric) rất nhỏ trong bức tranh Giám sát toàn diện của hệ thống.",
    "text": "Định dạng Text trơn không lưu trữ được cấu trúc phân tầng (như mảng, đối tượng) nên không dùng cho DevOps config.",
    "tự sinh": "Mã nguồn hay cấu hình không thể 'tự sinh' một cách chuẩn xác mà luôn cần sự khai báo (Code) từ kỹ sư.",
    "user an toàn hơn": "User bình thường vẫn có thể gây ra lỗi thảm họa nếu không được giới hạn quyền bằng RBAC.",
    "chỉ cho admin": "Kiểm soát truy cập (RBAC) hiện đại cho phép phân quyền cực nhỏ (Least Privilege), không có chuyện mọi tính năng nhạy cảm đều 'chỉ cấp cho Admin' dùng chung.",
    "không khác": "Nếu không có sự khác biệt về mặt kiến trúc, các kỹ sư DevOps đã không tạo ra hai công cụ/khái niệm riêng biệt.",
    "màu sắc": "Màu sắc UI chỉ để dễ nhìn, không đóng góp vào hiệu năng và độ ổn định của kiến trúc.",
    "chạy song song": "Chạy song song (Parallel) giúp tiết kiệm thời gian CI/CD nhưng không phải là lời giải cho vấn đề cốt lõi đang được hỏi.",
    "update 1 phần": "Nếu chỉ update 1 phần mà bỏ qua việc đồng bộ toàn bộ cấu trúc (State) sẽ dễ gây ra lỗi bất đồng bộ (Configuration Drift).",
    "cho 100% user": "Triển khai (Deploy) luôn cho 100% user là mô hình rủi ro cao (Big Bang Deployment).",
    "tắt hệ thống": "Tắt hệ thống (Downtime) là điều tối kỵ trong vận hành Production hiện đại.",
    "đổi màu": "Đổi màu hiển thị chỉ là tính năng phụ trợ của console/UI.",
    "docker": "Docker chỉ là runtime chạy một container đơn lẻ, hoàn toàn không có trí tuệ nhân tạo để điều phối hàng nghìn mạng lưới như K8s.",
    "base64 lên git": "Mã hóa Base64 không an toàn vì dễ dàng bị giải mã ngược lại thành chữ thường, đẩy Base64 lên Git cực kỳ nguy hiểm.",
    "không mã hóa": "Giao thức không mã hóa (như HTTP) sẽ làm lộ toàn bộ mật khẩu khi truyền tải trên mạng.",
    "ghi comment": "Ghi chú (Comment) chỉ giúp ích cho Dev đọc code, Server không bận tâm đến nội dung comment khi xử lý chạy tự động.",
    "sửa code": "Hạ tầng bị lỗi (như tràn RAM) không thể được xử lý triệt để chỉ bằng cách sửa code phía ứng dụng mà cần can thiệp kiến trúc.",
    "backup db": "Backup DB là giải pháp phòng hờ khi có sự cố, không giúp tự động tải đều lượng người dùng đang truy cập.",
    "ổn định nhất": "Sự 'ổn định' là kết quả của một kiến trúc tốt, không phải là cơ chế làm việc của một lệnh kỹ thuật.",
    "mới nhất": "Không phải lúc nào phiên bản phần mềm 'Mới nhất' cũng hoạt động tốt nhất. Các công ty thường dùng phiên bản 'LTS' (Ổn định dài hạn).",
    "hđh": "Việc thay đổi Hệ điều hành (như đổi Windows sang Linux) sẽ phá vỡ toàn bộ cấu trúc hiện tại của phần mềm.",
    "vẽ sơ đồ": "Vẽ sơ đồ chỉ mang tính chất lên ý tưởng trên giấy, không thể áp dụng thật trên Cloud.",
    "cấp phần mềm": "Mô hình SaaS là nhà cung cấp tự cấp phần mềm (như Gmail), khách hàng chỉ việc xài, không cần lo DevOps.",
    "cấp nền tảng lập trình": "Mô hình PaaS (như Heroku) cung cấp sẵn môi trường chạy code, nhưng không cung cấp linh hoạt bằng K8s tự quản lý.",
    "cấp database": "Cấp Database riêng lẻ thuộc mô hình DBaaS (Database as a Service), là một phần rất nhỏ của hạ tầng tổng thể.",
    "nơi lưu trữ dữ liệu tập trung": "Nơi lưu trữ dữ liệu (Data Warehouse) phục vụ mảng Data Engineering, không nằm ở trung tâm của DevOps CI/CD.",
    "một công cụ giám sát": "Công cụ giám sát (như Prometheus) chỉ biết cảnh báo lỗi, không tự sửa hay deploy code được.",
    "một quy trình test tự động": "Quy trình Test chỉ kiểm tra tính đúng đắn của code, không lo được mảng Network hay Điều phối Container.",
    "kiểm tra mã nguồn thủ công": "Kỹ thuật 'kiểm tra thủ công' đi ngược lại 100% với mục tiêu tự động hóa (Continuous Inspection) của DevOps.",
    "khi file quá lớn": "Dung lượng file lớn sẽ làm chậm tốc độ xử lý mạng, nhưng không gây lỗi cấu trúc trừ khi quá giới hạn bộ nhớ.",
    "khi sai mật khẩu github": "Sai mật khẩu sẽ bị từ chối truy cập (Access Denied / 403), không dẫn đến các lỗi cấu hình nội bộ máy chủ.",
    "giảm dung lượng image": "Giảm dung lượng Image giúp tải app nhanh hơn, nhưng không giúp app tự khởi động lại khi bị sập mạng.",
    "chạy nhiều container": "Chạy nhiều Container mà không có bộ cân bằng tải (Load Balancer) thì hệ thống vẫn không thể tiếp nhận nhiều người dùng đồng thời.",
    "chỉ các container đang chạy": "Lệnh `docker ps` mặc định làm việc này, nhưng câu hỏi yêu cầu giải quyết bài toán phức tạp hơn ở cấp hệ thống.",
    "danh sách image": "Danh sách Image trong ổ cứng không có tác dụng nếu Image đó không được chạy (run) thành Container.",
    "lưu trữ log": "Lưu trữ log rất quan trọng để dò lỗi, nhưng chỉ xem log thì không làm ứng dụng chạy tốt hơn.",
    "tạo container": "Tạo Container mới chỉ là bước khởi đầu, không giải quyết được việc định tuyến mạng (Routing) bên trong cụm.",
    "khởi động máy chủ ảo": "Máy chủ ảo (VM) tốn phút đồng hồ để khởi động, không đáp ứng được tốc độ mở rộng (Auto-scaling) tính bằng giây của K8s.",
    "giám sát hệ thống": "Giám sát hệ thống (Monitoring) thuộc về vòng đời vận hành cuối (Operate), không nằm ở quy trình đóng gói phần mềm ban đầu.",
    "lưu trữ cấu hình": "Cấu hình (Config) nên được lưu trữ và tách biệt bởi K8s ConfigMap, thay vì nhúng chết bên trong Container image.",
    "một file lưu mật khẩu": "Lưu mật khẩu cứng (Hard-coded) trong 1 file txt là lỗi bảo mật cấp độ 1 trong DevOps.",
    "không chạy trên agent nào": "Jenkins Pipeline nếu không cấu hình Node/Agent để chạy thì công việc (Job) sẽ bị treo vĩnh viễn trên hàng đợi.",
    "chỉ chạy trên master node": "Trong môi trường Production, Master Node của K8s bị khóa không cho chạy ứng dụng để đảm bảo hiệu năng lõi.",
    "/.workflows/": "Thư mục chuẩn xác của GitHub Actions phải là `.github/workflows/`, thiếu hoặc sai tên sẽ khiến Actions không chạy.",
    "/github-actions/": "Thư mục chuẩn xác của GitHub Actions phải là `.github/workflows/`.",
    "/ci/": "Thư mục /ci/ do một số framework cổ điển dùng, không áp dụng cho GitHub Actions hay GitLab CI chuẩn.",
    "trong file code": "Việc chèn mật khẩu hay key nhạy cảm thẳng vào file code (Hardcode) là lỗi bảo mật nghiêm trọng.",
    "trong tệp txt public": "Tệp txt Public có thể bị bất kỳ ai tải xuống, tuyệt đối không được lưu trữ thông tin hệ thống.",
    "không thể lưu bí mật": "Hệ thống CI/CD cung cấp kho Secret chuyên dụng (như GitHub Secrets) để lưu mật khẩu an toàn, không có chuyện 'Không thể lưu'.",
    "lưu trữ mã nguồn": "Lưu trữ mã nguồn là công việc của Git/GitHub, không thuộc trách nhiệm của Jenkins hay các tool vận hành.",
    "lên kế hoạch sprint": "Lên kế hoạch Sprint là của công cụ Jira hoặc Trello (quy trình Agile), nằm ngoài giới hạn thao tác tự động CI/CD.",
    "viết code": "Viết Code là khâu của đội ngũ lập trình viên trên IDE, không phải do phần mềm DevOps thực hiện.",
    "giám sát hiệu suất": "Giám sát hiệu suất (APM) là mảng của Prometheus/Datadog, công cụ quản lý code không bao gồm mảng này.",
    "chat nhóm": "Chat nhóm như Slack/Teams chỉ dùng làm kênh gửi cảnh báo (Alert) sau khi lỗi đã được phát hiện.",
    "sử dụng ngôn ngữ c++": "Ngôn ngữ C++ không phổ biến trong việc viết tool hạ tầng tự động (thường dùng Go, Python, hoặc Bash).",
    "chạy nhanh hơn bình thường": "Chạy nhanh hơn không có ý nghĩa gì nếu tiến trình CI/CD build ra một sản phẩm chứa đầy lỗi bảo mật.",
    "lỗi tự động bỏ qua": "Việc Tự động bỏ qua lỗi (Ignore Error) sẽ biến Pipeline thành trò hề vì lỗi sẽ lọt thẳng lên môi trường thật.",
    "mã hóa dữ liệu": "Mã hóa dữ liệu tại ổ cứng tĩnh (Data at rest) hoặc truyền tải (In transit) do Cloud cung cấp, không phải công cụ CI.",
    "không có khái niệm này": "Đó là một thuật ngữ hoàn toàn tồn tại trong từ điển DevOps/Cloud quốc tế.",
    "chạy code nhanh hơn": "Tốc độ chạy Code (Performance) phụ thuộc thuật toán lập trình viên, DevOps chỉ đảm bảo tốc độ triển khai ứng dụng (Deployment speed).",
    "giảm dung lượng git": "Việc dọn dẹp dung lượng Git bằng cách xóa nhánh cũ rất tốt, nhưng không giải quyết lỗi mã nguồn khi bị xung đột (Conflict).",
    "tạo mới tài nguyên": "Lệnh 'terraform apply' mới đảm trách việc tạo mới tài nguyên.",
    "kiểm tra syntax": "Kiểm tra syntax là việc của công cụ Linter, không cung cấp sức mạnh điều phối ứng dụng.",
    "ghi vào file": "Ghi thông tin ra một file txt cục bộ là phương pháp lưu trữ log thô sơ nhất, dễ bị mất khi container khởi động lại.",
    "xuất file excel": "DevOps tự động hóa không xuất file Excel vì các tool tự động (như Grafana) không đọc được định dạng này hiệu quả bằng API.",
    "gửi cảnh báo": "Gửi cảnh báo chỉ là bước cuối của quá trình giám sát (Monitoring), nó không tự khắc phục được nguyên nhân gốc rễ gây sập hệ thống.",
    "lưu trữ file": "Lưu trữ file không xử lý được các truy vấn dữ liệu phức tạp đòi hỏi cấu trúc rõ ràng như Database.",
    "mở cổng thật sự trên server": "Security Group/Firewall không thực sự 'mở' 1 cổng phần cứng, nó chỉ là một màng lọc dữ liệu bằng phần mềm (Software-defined networking).",
    "chạy ứng dụng": "Cấu hình mạng (Security Group/VPC) không thể tự bật hay 'Chạy ứng dụng', nó chỉ lo mảng bảo vệ đường truyền.",
    "nhánh đã xóa": "Nhánh đã xóa trên Git sẽ không thể gọi lại trừ khi bạn biết chính xác mã hash của commit cũ.",
    "bash và python": "Dù Bash và Python được dùng rộng rãi để viết script, nhưng chuẩn mực của cấu hình IaC/CI hiện đại lại chuộng YAML hoặc JSON.",
    "simple và complex": "Thuật ngữ Simple và Complex không đại diện cho bất kỳ định dạng cấu hình kỹ thuật chuẩn nào trong giới lập trình.",
    "biên dịch code": "Biên dịch code (Build) do Maven/npm đảm nhận, DevOps Platform chỉ gọi các công cụ này chứ không tự đóng vai trò biên dịch.",
    "quản lý mã nguồn": "Quản lý mã nguồn là vai trò của Source Control Manager (như Git), Terraform/Ansible không đảm trách chức năng này.",
    "khởi tạo server": "Khởi tạo Server là việc của IaaS (AWS EC2, Terraform), các nền tảng Application Level (như Docker) chỉ chạy trên server đã tạo sẵn.",
    "lưu trữ database": "Hệ thống CI/CD chạy tạm thời rồi tắt (Ephemeral), tuyệt đối cấm dùng để lưu trữ dữ liệu Database cốt lõi của công ty.",
    "mua công cụ đắt tiền": "DevOps không yêu cầu đắt tiền. Ngược lại, DevOps tận dụng triệt để văn hóa mã nguồn mở (Open Source) miễn phí như Jenkins, Linux, Docker.",
    "học ngôn ngữ lập trình mới": "Học ngôn ngữ mới rất tốt cho sự nghiệp, nhưng không phải là lợi thế trực tiếp để gỡ lỗi một server đang bị quá tải trong đêm.",
    "deploy -> test -> build": "Deploy trước khi Test và Build là một quy trình ngược đời và tiềm ẩn rủi ro phá hủy toàn bộ hệ thống Production.",
    "build -> deploy -> test": "Test phải được thực hiện (Unit Test) ngay sau khi Build, nếu Deploy thẳng lên hệ thống rồi mới Test thì quá nguy hiểm.",
    "test -> deploy -> build": "Build là khâu đóng gói mã nguồn đầu tiên, không có sản phẩm Build thì không thể Test hay Deploy được.",
    "đẩy code lên remote": "Lệnh git push chịu trách nhiệm làm việc này.",
    "tải code về": "Lệnh git clone / git pull đảm nhiệm tải code về máy.",
    "xóa file": "Xóa file cấu hình cũ không giúp hệ thống cập nhật được phiên bản phần mềm mới an toàn.",
    "khởi động image": "Docker run đảm nhận khởi động image thành container.",
    "đổi tên image": "Docker tag làm chức năng đổi (hoặc gắn thêm) tên/version cho image.",
    "tên máy chủ": "Tên máy chủ (Hostname) không phản ánh được cấu hình hay trạng thái hoạt động thực tế bên trong máy đó.",
    "một loại database": "Khái niệm đang được hỏi thuộc nhóm công cụ tự động hóa hoặc mạng, hoàn toàn không dính líu đến khái niệm Database.",
    "không có điểm khác biệt": "Luôn có ranh giới vô hình rất rõ ràng giữa vai trò của Dev (làm code chạy) và Ops (làm server ổn định), vì vậy các công cụ sinh ra không bao giờ 'không có điểm khác biệt'.",
    "tải file về máy": "Việc tải thủ công file cài đặt về máy rồi nhấp đúp là cách làm của kỹ sư IT ngày xưa, DevOps chuộng việc tải qua script lệnh tự động.",
    "mã hóa code": "Mã nguồn ứng dụng (như code NodeJS/Python) không bao giờ bị mã hóa (encrypt) lúc lưu trên Git vì sẽ làm mất khả năng đọc và kiểm tra chéo của con người.",
    "khai báo biến": "Khai báo biến (Variables) chỉ để tái sử dụng giá trị lặp lại, không phải là cơ chế ra lệnh để thay đổi quyền cấu trúc mạng hay bảo mật.",
    "viết code bash": "Viết script Bash rất hiệu quả ở mức server nhỏ, nhưng khi scale hàng nghìn node, Ansible hoặc Terraform tỏ ra vượt trội hơn Bash gấp nhiều lần.",
    "chạy lệnh ssh": "Mặc dù Ansible có dùng SSH để chạy lệnh ở dưới nền, nhưng chức năng của nó mạnh mẽ hơn (Idempotent) chứ không phải chỉ mở luồng SSH thô sơ.",
    "chỉ git": "Trong hệ sinh thái CI/CD, có vô số Source Control Manager (như SVN, Mercurial), dù Git phổ biến nhất nhưng không phải là 'Chỉ Git' mới dùng được.",
    "chỉ tfvc (team foundation version control)": "TFVC là hệ thống quản lý mã nguồn kiểu tập trung lỗi thời của Microsoft, DevOps hiện đại gần như loại bỏ nó để dùng Git.",
    "tăng tốc độ kết nối ssh": "Không có tool quản lý cấu hình nào có phép màu giúp tăng tốc độ mạng vật lý của giao thức mạng SSH.",
    "quản lý plugin": "Quản lý plugin là một tính năng cấu hình bổ trợ cực nhỏ bên trong công cụ, không định nghĩa nên mục đích sinh ra của cả nền tảng.",
    "không dùng git": "Không dùng Git (Version Control) thì không thể truy vết thay đổi code, làm mất đi cốt lõi đầu tiên của mô hình văn hóa DevOps.",
    "mật khẩu mặc định": "Mật khẩu mặc định (như admin/admin) dễ dàng bị quét và tấn công chỉ sau vài giây đưa server ra Internet.",
    "cấu hình provider": "Cấu hình Provider (ví dụ AWS/GCP) trong Terraform chỉ khai báo đích đến, không phải là đoạn mã quy định tài nguyên (Resource).",
    "đổi màu text": "Việc tùy chỉnh màu Text hiển thị ở Console chỉ mang mục đích giải trí / dễ đọc, không hề tác động đến luồng Logic xử lý tự động.",
    "tắt máy chủ": "Tắt máy chủ là hạ sách trong vận hành Production, DevOps chuộng việc Restart container hoặc Dịch chuyển (Evict) Pod sang Node khác.",
    "số lượng user": "Số lượng người dùng tăng sẽ làm tăng áp lực tải (Load), nhưng bản thân số lượng user không phải là một công nghệ hay giải pháp kỹ thuật.",
    "xóa dữ liệu cũ": "Xóa dữ liệu cũ chỉ là hành động dọn dẹp (Cleanup) thủ công, không khắc phục được lỗi tràn bộ nhớ (Memory Leak) do code viết kém.",
    "cung cấp nền tảng dev": "Cung cấp nền tảng (Platform as a Service) thuộc về dịch vụ Cloud, Kubernetes thiên về cung cấp sức mạnh điều phối hạ tầng container.",
    "cho thuê ip": "Cho thuê IP là nhiệm vụ của nhà mạng (ISP) và Cloud Provider, không liên quan đến chức năng điều hướng mạng của bộ cân bằng tải ứng dụng nội bộ.",
    "cài đặt phần mềm": "Cài đặt phần mềm chỉ là một bước của Ops (Operations), trong khi DevOps đòi hỏi quy trình khép kín tự động từ khâu viết code (Dev).",
    "copy file": "Chỉ Copy file code lên server thì server sẽ không chạy được nếu môi trường máy (NodeJS/Python) không được cài đặt tương thích (Đó là lý do Docker ra đời).",
    "đổi quyền file": "Đổi quyền (chmod) giúp nâng cao mức bảo mật cục bộ trên file Linux, nhưng không che chở được ứng dụng khỏi các cuộc tấn công quét lỗ hổng từ mạng Internet.",
    "cài đặt mật khẩu": "Cài đặt mật khẩu cho Database là điều bắt buộc, nhưng DevOps hướng tới việc tiêm (inject) mật khẩu này động bằng Secret thay vì cấu hình thủ công.",
    "cân bằng tải": "Load Balancer giúp phân tán lượt truy cập (Traffic) nhưng không thể tự động xử lý lỗi sập Database nếu Database không được cấu hình Master-Slave.",
    "lưu trữ vĩnh viễn": "Để lưu trữ vĩnh viễn trong K8s cần Volume/PersistentVolume, chứ bản thân Pod/Container luôn bị xóa sạch dữ liệu nếu bị reset.",
    "phân quyền user": "Phân quyền (RBAC) rất quan trọng để cấp quyền cho Developer, nhưng không đóng vai trò trực tiếp trong việc CI/CD pipeline biên dịch tự động phần mềm.",
    "-force": "Flag `-force` là cú pháp cũ và rất nguy hiểm, ép buộc áp dụng một cách mù quáng, không phản ánh tính an toàn của IaC.",
    "-auto-approve": "Flag `-auto-approve` bỏ qua khâu Review cấu hình, chỉ dùng trong kịch bản CI tự động hoàn toàn, nhưng nó không phải là lệnh định nghĩa tài nguyên.",
    "thời tiết": "Yếu tố phi kỹ thuật như Thời tiết tuy có thể làm sập trung tâm dữ liệu, nhưng không thuộc phạm vi xử lý kỹ thuật phần mềm của DevOps.",
    "danh sách mật khẩu": "Lưu trữ lộ liễu 'Danh sách mật khẩu' chung một chỗ không mã hóa là vi phạm quy định bảo mật (Compliance) trong tổ chức doanh nghiệp.",
    "log của ứng dụng": "Log ứng dụng hỗ trợ truy vết lỗi (Troubleshooting) khi code chạy hỏng, nhưng không đại diện cho cấu trúc hạ tầng mạng lưới.",
    "cài thư viện": "Hành động 'Cài thư viện' (như npm install) là thao tác cấp thấp (App dependencies), không phải là công cụ triển khai hạ tầng DevOps chuyên biệt.",
    "thiết lập quyền": "Thiết lập phân quyền hạn (IAM/RBAC) đảm bảo bảo mật nhưng không thúc đẩy quá trình Continuous Deployment nhanh hơn.",
    "xác nhận os": "Việc xác nhận hệ điều hành đang dùng không có tác dụng thay đổi hiệu suất luồng xử lý tự động (Pipeline).",
    "file storage (nfs)": "File Storage dễ thiết lập và chia sẻ mạng, nhưng gặp bất lợi về độ trễ (Latency) so với Block Storage chuẩn.",
    "database": "Dữ liệu Database (Stateful) khó quản lý và tự động hóa phục hồi hơn rất nhiều so với ứng dụng Web thông thường (Stateless).",
    "chỉ dùng trong nội bộ": "Kubernetes hay Cloud không bị giới hạn 'Chỉ nội bộ', nó được thiết kế ngay từ đầu để chịu tải khổng lồ phân tán qua Internet công cộng.",
    "cân bằng tải cloud": "Cloud Load Balancer (ELB/ALB) chuyên gánh lượng truy cập cực mạnh từ ngoài Internet, không tối ưu cho việc liên lạc siêu tốc nội bộ giữa 2 microservices.",
    "tắt hết rồi bật bản mới": "Chiến lược Recreate (Tắt cái cũ rồi mới bật cái mới) gây ra thời gian Downtime, khiến người dùng bị gián đoạn, trái ngược với triết lý DevOps ưu tiên Rolling Update (Không sập mạng).",
    "chỉ mở cho 1% user": "Chiến lược này (Canary) cực kỳ khôn ngoan để dò mìn lỗi, nhưng nó không phải là định nghĩa về chiến lược chuyển đổi đồng loạt (Blue-Green).",
    "đưa lên môi trường blue": "Môi trường Blue chỉ đóng vai trò chứa bản cũ đang chạy, việc kích hoạt bản mới phụ thuộc vào cấu hình đổi hướng truy cập sang môi trường Green.",
    "xóa state đi": "Xóa sạch bộ nhớ State của Terraform (terraform.tfstate) đồng nghĩa với việc Terraform hoàn toàn mù lòa, không còn khả năng quản lý hạ tầng hiện hữu.",
    "gửi qua email": "Email rất phù hợp để gửi báo cáo tóm tắt, nhưng không phù hợp cho cảnh báo sự cố khẩn cấp độ trễ bằng 0 so với Slack hay PagerDuty."
  };
  
  const exact = dict[opt];
  if (exact) return `Thực tế, ${exact}`;

  return `Thuật ngữ "${optStr}" không mô tả chính xác cơ chế kỹ thuật được vận hành trong tình huống này.`;
}

let fixCount = 0;

for (const setKey in quizSets) {
  quizSets[setKey].questions.forEach((q) => {
    if (q.wrongExplanations) {
      q.wrongExplanations.forEach((we, idx) => {
        if (we && (we.includes('không mang đặc điểm hoặc chức năng phù hợp') || we.includes('không phải là mục tiêu chính xác'))) {
          const wrongOpt = q.options[idx].trim();
          q.wrongExplanations[idx] = getSpecificExplanation(wrongOpt);
          fixCount++;
        }
      });
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log(`Smartly replaced ${fixCount} remaining generic options!`);
