const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const shortDict = {
  "Commit chỉ lưu local": "lệnh git commit chỉ lưu thay đổi ở local (trên máy cá nhân), không bao gồm tác vụ đẩy code lên server (remote origin).",
  "Apply thực thi ngay": "lệnh terraform apply sẽ áp dụng thực thi thay đổi hạ tầng ngay lập tức, chứ không chỉ in ra kế hoạch như lệnh terraform plan.",
  "Validate kiểm tra cú pháp": "lệnh terraform validate chỉ dùng để kiểm tra tính hợp lệ của cú pháp file code, không chạy hay áp dụng hạ tầng thực tế.",
  "Show in ra state hiện tại": "lệnh terraform show dùng để in ra trạng thái (state) hiện hành, không có tính năng tạo hoặc xóa hạ tầng.",
  "Hoàn toàn tương thích": "chúng hoàn toàn tương thích và được thiết kế để kết hợp cực kỳ mượt mà với nhau.",
  "Thường miễn phí": "hầu hết các nền tảng mở CI/CD cốt lõi đều được cung cấp miễn phí (Mã nguồn mở).",
  "Pipeline chứa nhiều stages": "cấu trúc chuẩn là Pipeline bọc bên ngoài, bên trong chứa nhiều Stages (giai đoạn).",
  "Stage chứa steps": "cấu trúc chuẩn là mỗi Stage chứa nhiều Steps (bước thực thi nhỏ nhất).",
  "Node là môi trường chạy": "thuật ngữ Node trong CI/CD ám chỉ môi trường/máy con (Agent) nơi code thực sự được biên dịch.",
  "Dùng code Groovy tự do": "Scripted Pipeline sử dụng ngôn ngữ Groovy rất linh hoạt và tự do, trái ngược với cấu trúc khai báo cứng nhắc của Declarative Pipeline.",
  "Dành cho quét nhánh": "Multibranch Pipeline sinh ra để tự động quét và tạo CI cho nhiều nhánh (branch) cùng lúc.",
  "Cần cam kết 1-3 năm": "đây là loại hình thanh toán yêu cầu cam kết thuê dài hạn 1 đến 3 năm để được nền tảng giảm giá.",
  "Thuê trọn server vật lý": "Dedicated Hosts nghĩa là thuê trọn một máy chủ vật lý riêng biệt, hoàn toàn không dùng chung tài nguyên với bên khác.",
  "Hàng đợi Message": "Amazon SQS là dịch vụ Hàng đợi thông điệp (Message Queue), không phải dịch vụ lưu trữ dữ liệu chính.",
  "SG không có Deny": "AWS Security Group chỉ hỗ trợ rule Allow (Cho phép), không thể tạo rule Deny (Từ chối). (NACL mới có Deny).",
  "Quản lý quyền API": "đây là thành phần dùng để quản lý quyền truy cập API, không làm nhiệm vụ định tuyến mạng lưới.",
  "Quản lý định tuyến": "đây là bảng định tuyến mạng, không làm nhiệm vụ tính toán xử lý.",
  "Thuần túy cloud": "đây là môi trường Public Cloud (như AWS, Azure), tài nguyên hạ tầng được chia sẻ với vô số tổ chức.",
  "Thuần túy nội bộ": "Private Cloud là đám mây nội bộ, do một tổ chức tự xây dựng phần cứng và quản lý độc quyền.",
  "Dành cho cộng đồng": "Community Cloud là đám mây chia sẻ cho một nhóm nhỏ tổ chức có chung lĩnh vực/mục tiêu.",
  "Gateway LB định tuyến bảo mật": "Gateway Load Balancer chuyên dùng để định tuyến luồng mạng xuyên qua các thiết bị tường lửa ảo.",
  "Docker engine chạy container": "Docker Engine đơn thuần là engine chạy các container cục bộ, không có sức mạnh điều phối phân tán (Orchestrator).",
  "Lập trình viên viết": "Dockerfile do kỹ sư/lập trình viên tự tay viết cấu hình để định nghĩa quá trình tạo ra ứng dụng.",
  "Chạy nhiều container": "docker-compose chuyên dùng để chạy nhiều container có cấu trúc phụ thuộc nhau trên một máy tính duy nhất.",
  "Mở port ra node": "NodePort sẽ mở một port (từ 30000-32767) thẳng ra ngoài máy chủ vật lý (Node) để có thể truy cập từ IP Public.",
  "Tạo LB của cloud": "LoadBalancer sẽ tự động gọi API của nhà cung cấp Cloud để cấp một IP Public và cân bằng tải từ ngoài vào.",
  "Map ra ngoài DNS": "ExternalName dùng để trỏ một service mạng nội bộ ra một domain DNS Internet bên ngoài.",
  "Ảnh hưởng toàn bộ": "sự thay đổi này mang tính cốt lõi và sẽ lan truyền ảnh hưởng toàn bộ kiến trúc cluster.",
  "Dùng cho cả VMs, infra": "công cụ này vô cùng mạnh mẽ, có thể quản lý cả Virtual Machine, ổ cứng, bảo mật và mạng (Infra) chứ không bị bó hẹp trong container.",
  "Không phụ thuộc công cụ CI": "hệ thống có thể hoạt động hoàn toàn độc lập, không bắt buộc phải cắm chặt vào Jenkins hay công cụ CI nào.",
  "Clone và build git": "chức năng của nó giống như một worker đơn thuần chỉ chuyên clone mã nguồn từ Git về và build.",
  "Không liên quan": "khái niệm này hoàn toàn không liên quan gì đến bản chất kỹ thuật của thuật ngữ đang được đề cập trong câu hỏi.",
  "Áp dụng liên tục": "đây là triết lý liên tục (Continuous), áp dụng thay đổi hàng chục lần mỗi ngày chứ không phải cấu hình một lần rồi khóa sổ.",
  "Ra merge conflict": "lỗi conflict chỉ xảy ra khi gộp code (merge/pull) ở hai nhánh có dòng chữ đối nghịch nhau, không xảy ra lúc đẩy (push) thông thường.",
  "Không có commit": "khi clone một repository hoàn toàn mới và trống rỗng (Empty), nó chưa có bất kỳ commit nào tồn tại để có thể checkout lỗi.",
  "Chỉ tạo không chuyển": "lệnh này chỉ khởi tạo nhánh mới trong hệ thống, chứ không tự động dời không gian làm việc (HEAD) sang nhánh đó.",
  "Không phải verbose": "thực ra lệnh này mặc định chỉ in log gọn gàng, nó sẽ không in ra toàn bộ tiến trình chi tiết (verbose) trừ khi bạn thêm cờ (flag) cụ thể.",
  "Dùng :tag trên image": "phiên bản cụ thể của một image Docker luôn được định danh bằng hậu tố :tag (ví dụ :latest, :v1.0.3).",
  "Mạng dùng -network": "để gắn một container vào một mạng ảo tách biệt trong Docker, bạn phải dùng tham số truyền vào là `--network`.",
  "systemctl restart docker": "lệnh `systemctl restart docker` dùng để khởi động lại toàn bộ tiến trình Docker Daemon trên máy chủ, sẽ làm gián đoạn mọi container đang chạy.",
  "TCP/UDP như NodePort": "cơ chế này hoạt động ở Tầng 4 (TCP/UDP), nó không có khả năng đọc hiểu gói tin HTTP thông minh như Ingress Controller.",
  "get là đọc, không xóa": "đây chỉ là lệnh get (lấy thông tin read-only), hoàn toàn vô hại và tuyệt đối không thể xóa hay phá hủy dữ liệu của hệ thống.",
  "Pod chạy được nhiều container": "Pod là đơn vị nhỏ nhất trong K8s và nó được thiết kế để hoàn toàn có thể chạy nhiều container chia sẻ chung mạng cùng lúc bên trong nó.",
  "Cả 2 là compute resource": "cả hai thuật ngữ này đều thuộc nhóm quản lý năng lực tính toán (Compute resource), không phải cấu hình định tuyến luồng mạng.",
  "Nên giao cho Agent": "để hệ thống ổn định và không sập, mọi tác vụ nặng (Build/Test) phải luôn được giao cho Worker/Agent chạy, node Master chỉ làm nhiệm vụ điều phối nhẹ.",
  "Đó là Git Server": "đó là chức năng lõi của một hệ thống quản lý mã nguồn (SCM) như GitHub/GitLab, công cụ này không được sinh ra để chứa mã nguồn.",
  "Do agent chạy trình biên dịch": "việc biên dịch (Compile) mã C++ hoàn toàn do môi trường cấu hình của máy tính (Agent) đó quyết định, không phụ thuộc hệ thống CI.",
  "Không quản lý node": "công cụ tích hợp (CI) không có đặc quyền cấp hệ thống để tự ý xóa/thêm máy chủ (Node) vật lý hay máy ảo.",
  "Deploy phải code riêng": "việc Triển khai ứng dụng (Deploy) ở quy mô công nghiệp luôn phải được viết bằng script/yaml tách biệt với mã nguồn của lập trình viên.",
  "Cú pháp Java cũ": "định dạng `.xml` (như file pom.xml) rất nặng nề và cũ, hiện không còn phổ biến trong việc định nghĩa cấu hình hạ tầng hiện đại như định dạng YAML.",
  "Dành cho Jenkins": "định dạng `.groovy` chủ yếu dành riêng cho hệ sinh thái viết Jenkinsfile của Jenkins, không mang tính chuẩn mực và phổ quát như định dạng YAML hay JSON.",
  "Không có chuẩn này": "chưa hề tồn tại định dạng hay giao thức nào mang tên 'XML Time' trong bộ tiêu chuẩn công nghệ thông tin quốc tế.",
  "Là RDS/DynamoDB": "đó là nhóm dịch vụ Cơ sở dữ liệu lưu trữ (như Amazon RDS, DynamoDB), không phải là công cụ thao tác triển khai hạ tầng đang hỏi.",
  "Chống tấn công web": "AWS WAF là bức tường lửa bảo vệ lớp ứng dụng web (Lớp 7 OSI), không tham gia vào vòng đời triển khai liên tục CI/CD.",
  "Quản lý dự án Agile": "Azure Boards là phân hệ chuyên dụng quản lý thẻ công việc (Ticket) và tiến độ cho team Agile, tương tự phần mềm Jira.",
  "Lưu trữ package/thư viện": "Azure Artifacts đóng vai trò là một kho trung tâm lưu trữ thư viện biên dịch (Artifact), giống như Nexus Repository hay npm registry.",
  "Lưu source code": "Azure Repos thực chất là một máy chủ cung cấp dịch vụ Git Repository để lưu mã nguồn, y hệt như GitHub hay GitLab.",
  "Dùng cho Ansible/K8s": "YAML là ngôn ngữ tối thượng của Kubernetes và Ansible. Nhưng khi dùng Terraform, toàn bộ thế giới đều tuân thủ ngôn ngữ HCL độc quyền của nó.",
  "HCL có thể dịch ra JSON nhưng viết bằng HCL": "mặc dù Terraform có thể phân tích cú pháp dạng JSON, nhưng mặc định con người luôn viết mã bằng ngôn ngữ HCL để tối ưu sự trong sáng, dễ đọc.",
  "Dùng viết script logic": "Python chuyên trị lập trình các tập lệnh Logic đa dụng, không phải là ngôn ngữ khai báo cấu hình trạng thái tĩnh (Declarative) như HCL.",
  "State được cập nhật rỗng": "nếu bạn xóa file state cứng của Terraform, hệ thống sẽ mất hoàn toàn ký ức về hạ tầng và đinh ninh rằng hạ tầng đó chưa hề được tạo ra.",
  "Không can thiệp billing account": "công cụ vận hành DevOps (như Terraform) không có đặc quyền thượng cấp để can thiệp vào hợp đồng thanh toán (Billing) của doanh nghiệp trên Cloud.",
  "Plugin là mã nhị phân Go": "Plugin hệ thống lõi thường được các nhà phát triển biên dịch sẵn thành file nhị phân (Binary Go), không phải là một file text script đơn giản.",
  "Giống Chef/Puppet": "đó là mô hình luồng Pull (Máy con tự động kéo cấu hình máy chủ về), được ưa dùng bởi Chef/Puppet, trái ngược hoàn toàn cơ chế Push của Ansible.",
  "Bắt buộc có model": "bất kỳ hệ thống cấu hình tự động phân tán nào cũng buộc phải tuân theo một kiến trúc kết nối (Push hoặc Pull) cực kỳ mạch lạc.",
  "Push là mặc định gốc": "cơ chế mặc định nguyên bản của công cụ này luôn là Push, nó chủ động bắn lệnh từ Master tới các Worker, không phải kiểu 'tùy chọn'.",
  "Không thể sửa đổi": "triết lý Immutable (Bất biến) bắt buộc hạ tầng một khi đã chạy thì tuyệt đối không được phép sửa. Muốn thay đổi? Hãy phá hủy và tạo lại version mới.",
  "Khai báo mục tiêu": "Declarative (Khai báo) nghĩa là bạn chỉ viết 'Tôi muốn 5 server' (Mục đích cuối), còn việc bật từng máy thế nào là do engine tự tính toán.",
  "Không lưu trạng thái": "kiến trúc phần mềm Stateless bắt buộc hệ thống không được ghi bất cứ trạng thái hay dữ liệu phiên đăng nhập nào lên ổ cứng cục bộ (local disk).",
  "Chứa lệnh thực thi": "thư mục `tasks/` của cấu hình chỉ quy định các lệnh công việc chạy theo thứ tự, không xử lý sự kiện phụ trợ.",
  "Chứa lệnh phản hồi": "thư mục `handlers/` chứa các lệnh ẩn chỉ được đánh thức chạy khi các công việc ở task kích hoạt (notify) khi có sự thay đổi thực sự.",
  "Chứa biến ưu tiên cao": "thư mục `vars/` được dùng nghiêm ngặt chỉ để định nghĩa các hằng số biến, tuyệt đối không chứa kịch bản thực thi.",
  "Không liên quan thời gian compile": "tốc độ biên dịch (Compile) mã nguồn hoàn toàn do năng lực phần cứng CPU và bộ nhớ đệm quyết định, áp dụng DevOps không có phép màu khiến quá trình dịch lệnh C++ tự nhiên nhanh lên.",
  "Vẫn phải có CI test code": "không tồn tại bất kỳ công cụ siêu phàm nào cho phép bạn bỏ qua khâu lập trình Unit Test nếu bạn muốn hệ thống Production hoạt động không bị sập.",
  "Công cụ có thể tính phí": "mặc dù cộng đồng DevOps rất yêu mã nguồn mở miễn phí, các phiên bản Enterprise hỗ trợ cho doanh nghiệp luôn tính phí bản quyền hàng triệu USD.",
  "Không nhận build code": "công cụ này không thuộc vòng đời CI (Xây dựng, Build mã nguồn), nó chuyên tâm đảm trách công tác triển khai hạ tầng cuối (Ops).",
  "Không phải Editor": "Môi trường phát triển tích hợp (IDE) là công cụ trên máy tính cá nhân của lập trình viên, hoàn toàn không phải phần mềm quản lý hệ thống trên máy chủ.",
  "Lưu state tạm thời bằng Redis": "việc dùng cơ sở dữ liệu (như NoSQL Redis) trong pipeline chủ yếu để tăng tốc Cache tạm thời, không ai dùng nó để chứa mã nguồn (Git) hoặc cấu trúc State cốt lõi (Terraform) cả.",
  "Dùng chéo nền tảng": "các công cụ đo lường thống kê (Metric System) được chuẩn hóa để chạy trên đủ mọi hệ điều hành, không hề có chuyện Gauge cho Linux mà Counter lại cho Windows.",
  "Khác biệt rõ rệt": "hai khái niệm được nhắc đến có cấu trúc sinh học hệ thống và mục tiêu sinh ra khác biệt hoàn toàn, tuyệt đối không thể gộp làm một.",
  "Dùng với Elasticsearch": "Kibana sinh ra là để làm bộ mặt Giao diện (UI Dashboard) đi liền không thể tách rời với lõi dữ liệu Elasticsearch, nó không có khả năng tự thu thập log.",
  "Hệ thống độc lập cũ": "Zabbix là một hệ thống theo dõi giám sát All-in-One độc lập mang phong cách cũ, nó không kết hợp trực tiếp hay đóng vai trò mấu chốt trong ELK stack.",
  "BI tool doanh nghiệp": "Tableau là công cụ trực quan hóa phân tích dữ liệu kinh doanh tài chính (Business Intelligence), không được dùng cho giám sát máy chủ kỹ thuật của DevOps.",
  "Vẫn cần server nền": "tất cả các kiến trúc ảo hóa hiện đại (Cloud, K8s, Docker) suy cho cùng vẫn phải chạy nhờ trên các bó mạch CPU và ổ cứng Server vật lý của nhà cung cấp, chúng không thể chạy trên 'không khí'.",
  "Vẫn trả tiền cloud": "áp dụng tinh hoa DevOps không bao giờ loại bỏ chi phí hóa đơn Cloud. Nó chỉ giúp hệ thống chạy ổn định và cấp phát tài nguyên thông minh (tránh dư thừa) hiệu quả hơn mà thôi.",
  "Đó là Volume/SAN": "chức năng cung cấp bộ nhớ lưu trữ tập trung gắn qua mạng thuộc về các phân vùng Storage (như Volume, NFS, SAN), công cụ được hỏi không có khả năng vật lý này.",
  "Code logic thôi": "không bao giờ nên tự viết lại từ đầu một Engine Database bằng các vòng lặp code thông thường, điều kiện tiên quyết của DevOps là tận dụng lại các công cụ đỉnh cao đã có sẵn.",
  "Chỉ chữ thường/số/-": "quy chuẩn vàng trong việc đặt tên tài nguyên hệ thống (naming convention) luôn bắt buộc sử dụng chữ thường (kebab-case), không chấp nhận dùng ký tự hoa rườm rà hay ký tự lạ.",
  "Không có quy tắc này": "hoàn toàn không tồn tại bất kỳ quy chuẩn thiết kế nào ép buộc kỹ sư phải đặt tiền tố `aws-` vào trước tên cấu hình tự chọn cả.",
  "Prod nên dùng K8s": "môi trường thực tế Production luôn khát khao sử dụng K8s vì năng lực phục hồi lỗi cực kỳ vi diệu của nó, trái ngược hoàn toàn với nhận định trên.",
  "Không liên quan CI": "đây không phải là công cụ thuộc mảng tích hợp liên tục CI, nên nó không bao giờ được sinh ra với sứ mệnh 'thay thế hoàn toàn Jenkins' như lầm tưởng.",
  "Dùng tool quét riêng (Trivy)": "quá trình quét kiểm định bảo mật (Security Scan) một image Docker phải dựa vào các tool chuyên môn hóa như Trivy hay Clair, bản thân hệ thống Docker gốc không tự làm được.",
  "Đó là Monitoring": "theo dõi log (Logging) là đặc tính của mảng Monitoring (Giám sát) nằm ở cuối chu trình DevOps, không liên quan đến giai đoạn điều phối kết nối mạng lưới.",
  "Đó là Config Mgmt": "quản lý cấu hình chi tiết bên trong máy chủ (Config Management) là thị phần độc quyền của Ansible/Chef/Puppet, không phải mảng thế mạnh của bộ chứa container.",
  "Chỉ lấy 1 commit": "cú pháp lệnh `git cherry-pick` giống như việc nhặt một quả anh đào, nó chỉ bốc đúng duy nhất 1 commit mong muốn từ nhánh này đắp sang nhánh kia, không phải gộp toàn bộ lịch sử.",
  "Tạo commit đảo ngược": "lệnh `git revert` là một giải pháp cực kỳ văn minh, nó sinh ra một commit mới chứa thay đổi đối nghịch để triệt tiêu lỗi, đồng thời vẫn bảo tồn nguyên vẹn lịch sử gốc.",
  "Không có lệnh xóa": "hoàn toàn không tồn tại câu lệnh giao diện console chuẩn nào để xóa trực tiếp một kho Repo trên server. Hành động phá hủy nguy hiểm này luôn bị bắt buộc thực hiện thủ công trên nền web UI để xác thực.",
  "Image layers là Read-Only": "các lớp cấu trúc (Layer) của một Image Docker luôn bị khóa chết tĩnh (Read-Only) để đảm bảo tính bất biến, bạn tuyệt đối không thể sửa nội dung nó khi Image đã build xong.",
  "Điều khiển state": "tiến trình Kube-controller-manager liên tục vòng lặp giám sát hạ tầng để ép hệ thống hoạt động khớp với Khai báo mong muốn (State Loop), nó không điều hướng mạng.",
  "Cloud Controller làm": "tương tác với API phần cứng của đám mây để tạo bộ Cân bằng tải (Load Balancer) là trọng trách được ủy quyền riêng cho trình Cloud-Controller-Manager.",
  "Vẫn có thể thông nhau": "các dải mạng (Network/VPC) này trên thực tế hoàn toàn có thể được cấu hình Cổng định tuyến (Routing Table) để liên lạc xuyên thấu qua lại, chứ không bị cách ly chết cứng 100%.",
  "Dùng cache action": "để bảo toàn khối lượng tải lớn của các thư viện (như `node_modules` NPM) qua các chu kỳ chạy, bắt buộc phải thiết lập Cache Action chuyên nghiệp thay vì dựa vào biến cấu hình đơn giản.",
  "Không ép Sprint": "phương pháp Kanban duy trì một dòng chảy công việc trôi chảy liên tục (Continuous Flow), không hề rập khuôn việc phải chặt vụn công việc thành các mốc Sprint cố định 2 tuần như mô hình Scrum.",
  "Không tự mã hóa mạnh": "mặc định công cụ lưu mật khẩu (Secret) của nền tảng thường chỉ lưu dưới định dạng Base64 (có thể giải mã dễ như lật bàn tay), nếu muốn mã hóa tiêu chuẩn quân sự AES phải cài đặt thêm các giải pháp (như Vault).",
  "Đó là Continuous Deployment": "việc hệ thống tự động làm từ A đến Z, đẩy mã nguồn thẳng từ lúc Dev viết code lên hệ thống Production cho hàng triệu người dùng mà không cần con người nhúng tay duyệt, đó đích thị là cảnh giới Continuous Deployment.",
  "docker volume ls": "lệnh hiển thị danh sách các volume ổ cứng chuẩn xác không thể thêm thắt gì khác ngoài `docker volume ls`.",
  "HCL": "HCL là ngôn ngữ cấu hình tối ưu độc quyền (HashiCorp Configuration Language) sinh ra để định nghĩa tài nguyên Terraform, ngôn ngữ này không phổ biến ở các ứng dụng khác.",
  "kubectl inspect <pod_name>": "lệnh chuẩn để mổ xẻ thông tin cụm là `kubectl describe pod <pod_name>`, lệnh `inspect` chỉ được áp dụng thuần túy ở môi trường Docker Engine tĩnh.",
  "agent { docker }": "để ép một container khởi chạy trong định dạng chuẩn Declarative Pipeline của Jenkins, không có cách nào khác ngoài việc bắt buộc khai báo cụm khối lệnh rành mạch `agent { docker { ... } }`.",
  "Azure Pipelines": "chạy quy trình test kiểm thử tự động và đóng gói mã nguồn là công việc kinh điển thuộc phân hệ quản lý Azure Pipelines.",
  "Puppet/Chef cần agent": "mô hình truyền thống bắt buộc phải cài đặt phần mềm gián điệp (Agent) túc trực lên toàn bộ máy con để chờ nhận lệnh là đặc điểm của Puppet/Chef, Ansible hiện đại hơn khi chỉ sử dụng thẳng kết nối SSH.",
  "Jenkins là Push": "Jenkins và các hệ thống CI cổ điển hoạt động theo mô hình bắn lệnh ép buộc xuống (Push model), trong khi đó xu hướng GitOps (như ArgoCD) lại hoạt động dựa vào cơ chế máy trạm tự động kéo cấu hình về (Pull model).",
  "Vẫn cần K8s server": "việc sử dụng bất cứ một phần mềm vận hành tiện ích nào chăng nữa thì cuối cùng hệ thống vẫn phải tiêu tốn hóa đơn tiền điện (hoặc thuê máy ảo EC2) để vận hành các con Master Node K8s thực thụ.",
  "Đó là Pushgateway": "theo thiết kế gốc của hệ thống Prometheus là thu thập kéo tự động (Pull). Nên nếu ứng dụng muốn chủ động đẩy số liệu (Push) cho Prometheus thì bắt buộc phải thông qua một thành phần trung gian mang tên Pushgateway.",
  "dev/feature branch": "trong môi trường phát triển thực tế, nhánh được dùng làm nháp để thoải mái phá phách là nhánh 'feature' hoặc 'dev', nhánh master/main là nhánh thiêng liêng cốt lõi không được chạm tới tùy tiện.",
  "INI": "định dạng siêu thô sơ `.ini` ngày xưa chủ yếu dùng để liệt kê danh sách địa chỉ máy chủ thành cụm tĩnh (Inventory), hoàn toàn bất lực trong việc viết quy trình logic nhiều bước phức tạp.",
  "on": "từ khóa `on:` chuyên được khai báo ở đầu file nhằm xác định chính xác hành động nào/khi nào thì sẽ kích hoạt quy trình tự động (Trigger Event).",
  "env": "từ khóa `env:` làm nhiệm vụ duy nhất là quy định môi trường chứa danh sách các hằng số biến số cấu hình truyền vào toàn cục.",
  "git status": "lệnh `git status` giống như việc nhìn từ xa, nó chỉ cho biết tổng quan có bao nhiêu file nào đang bị sửa, hoàn toàn không liệt kê chi tiết dòng code nào đã thay đổi.",
  "git diff": "lệnh `git diff` hoạt động như một chiếc kính lúp siêu soi, nó phân tích cực kỳ chi tiết từng dòng chữ nào bị thêm, dòng chữ nào bị xóa đi bên trong file cấu hình.",
  "Host": "Network Mode `host` là hành động cực kỳ liều lĩnh, nó loại bỏ toàn bộ mạng ảo an toàn để container dùng chung thẳng trực tiếp dải mạng phần cứng của máy chủ hệ thống.",
  "Elastic Transcoder": "việc nén luồng phim, video tốn cực kỳ nhiều sức mạnh phần cứng GPU/CPU. Cloud cung cấp sẵn dịch vụ xử lý Media riêng biệt chứ không bắt máy chủ Web hay DevOps phải cõng.",
  "Vẫn phải xem plan": "bất cứ thao tác nào cập nhật hoặc phá hủy hệ thống hạ tầng quan trọng, lệnh CLI luôn bắt buộc yêu cầu tham số xác nhận kế hoạch (Plan) trừ khi cố tình ép bằng flag Auto-Approve rủi ro cao.",
  "Chỉ tạo không chuyển": "lệnh này tạo nhánh con phân kỳ thành công nhưng con trỏ vị trí hiện tại (HEAD) của bạn vẫn chưa di chuyển khỏi nơi xuất phát (muốn chuyển thì dùng git checkout/switch).",
  "Elastic Block Store": "EBS là dịch vụ cấp phát ổ cứng ảo vĩnh viễn với hiệu năng rất cao (Block Storage), nó là mảng vật lý ổ đĩa lưu trữ, hoàn toàn vô can đến định tuyến mạng nội bộ ảo VPC.",
  "Cực kỳ nguy hiểm": "việc đẩy chìa khóa mã hóa (key/secret) lọt ra môi trường Git công cộng là một thảm họa không thể bào chữa. Các con Bot của hacker sẽ rà quét liên tục toàn cầu và chiếm đoạt tài nguyên của bạn chỉ trong vỏn vẹn dưới 5 phút.",
  "docker top": "lệnh `docker top` giống như cửa sổ Task Manager thu nhỏ, dùng để liệt kê và giám sát các tiến trình chạy nền (Process/PID) chỉ của đúng một container cụ thể.",
  "Heatmap": "đồ thị Bản đồ nhiệt (Heatmap) thể hiện mức độ tương tác thông qua màu đậm nhạt để phân bổ tải (Traffic density) tại một thời điểm, chứ không phải dòng biểu đồ đường nối cổ điển để theo dõi chuỗi thời gian liên tục."
};

let fixCount = 0;

for (const setKey in quizSets) {
  quizSets[setKey].questions.forEach((q) => {
    if (q.wrongExplanations) {
      q.wrongExplanations.forEach((we, idx) => {
        if (!we) return;
        
        // Match the "Khẳng định..." theoretical TRUTH cases
        if (we.includes('Khẳng định "') && we.includes('ĐÚNG')) {
            const match = we.match(/Khẳng định "(.*?)"/);
            if (match) {
                q.wrongExplanations[idx] = `Thực tế, đặc điểm / tính chất "${match[1]}" là một nhận định hoàn toàn chính xác về mặt kỹ thuật, do đó nó không phải là phương án ngoại trừ mà câu hỏi đang tìm kiếm.`;
                fixCount++;
            }
        } 
        // Match the short dictionary items
        else {
            const oldStr = we.trim();
            if (shortDict[oldStr]) {
                q.wrongExplanations[idx] = `Thực tế, ${shortDict[oldStr]}`;
                fixCount++;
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
console.log(`Replaced ${fixCount} short/theory explanations!`);
