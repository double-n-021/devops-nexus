const studyMaterials = {
  "devops_intro": {
    title: "DevOps Introduction",
    icon: "🚀",
    fileName: "01_DevOps_Introduction.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ DevOps là gì?","id":"devops-là-gì"},{"level":3,"title":"⭐ Nguyên tắc DevOps – Mô hình CAMS","id":"nguyên-tắc-devops-mô-hình-cams"},{"level":3,"title":"🔥 Tại sao cần DevOps?","id":"tại-sao-cần-devops"},{"level":2,"title":"🏗️ DevOps Practices (Các thực hành DevOps)","id":"devops-practices-các-thực-hành-devops"},{"level":3,"title":"⭐ 1. CI/CD (Tích hợp liên tục (Continuous Integration) / Triển khai liên tục (Continuous Deployment))","id":"1-cicd-tích-hợp-liên-tục-continuous-integration-triển-khai-liên-tục-continuous-deployment"},{"level":3,"title":"⭐ 2. Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)","id":"2-cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac"},{"level":3,"title":"⭐ 3. Containerization (Container hóa)","id":"3-containerization-container-hóa"},{"level":3,"title":"⭐ 4. Orchestration (Điều phối)","id":"4-orchestration-điều-phối"},{"level":3,"title":"📌 5. Monitoring (Giám sát)","id":"5-monitoring-giám-sát"},{"level":3,"title":"⭐ 6. Microservices","id":"6-microservices"},{"level":3,"title":"📌 7. Serverless","id":"7-serverless"},{"level":3,"title":"⭐ 8. Cloud Computing","id":"8-cloud-computing"},{"level":3,"title":"📌 9. DevSecOps","id":"9-devsecops"},{"level":3,"title":"📌 10. NoOps","id":"10-noops"},{"level":3,"title":"📌 11. MLOps","id":"11-mlops"},{"level":2,"title":"🔧 DevOps Tools (Công cụ DevOps)","id":"devops-tools-công-cụ-devops"},{"level":2,"title":"🔄 Quy trình hoạt động – Use Case CI/CD Pipeline","id":"quy-trình-hoạt-động-use-case-cicd-pipeline"},{"level":3,"title":"Luồng hoạt động One-Click Deployment:","id":"luồng-hoạt-động-oneclick-deployment"},{"level":3,"title":"Luồng Docker cơ bản:","id":"luồng-docker-cơ-bản"},{"level":3,"title":"Luồng Kubernetes:","id":"luồng-kubernetes"},{"level":2,"title":"🔀 So sánh các khái niệm liên quan","id":"so-sánh-các-khái-niệm-liên-quan"},{"level":3,"title":"⭐ DevOps vs Agile","id":"devops-vs-agile"},{"level":3,"title":"⭐ Container vs Virtual Machine","id":"container-vs-virtual-machine"},{"level":3,"title":"Monolithic vs Microservices","id":"monolithic-vs-microservices"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"⚠️ Các lưu ý thực tế","id":"các-lưu-ý-thực-tế"},{"level":2,"title":"❓ Các câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"các-câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="01-devops-introduction-giới-thiệu-devops">01 - DevOps Introduction (Giới thiệu DevOps)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "DevOps Introduction" – Lecturer: Tuan Le-Anh, UIT-HCM</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>DevOps là gì</strong> và tại sao cần DevOps.</li>
<li class="study-li">Nắm các <strong>nguyên tắc cốt lõi</strong> (CAMS) của DevOps.</li>
<li class="study-li">Phân biệt DevOps với Agile.</li>
<li class="study-li">Tổng quan các <strong>thực hành (practices)</strong> và <strong>công cụ (tools)</strong> DevOps.</li>
<li class="study-li">Hiểu luồng làm việc CI/CD từ code đến production.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="devops-là-gì">⭐ DevOps là gì?</h3>

<li class="study-li"><strong>DevOps = Development + Operations</strong> — là sự kết hợp giữa nhóm phát triển phần mềm (Dev) và nhóm vận hành hệ thống (Ops).</li>
<li class="study-li">Mục tiêu: Rút ngắn vòng đời phát triển phần mềm, đảm bảo chất lượng, triển khai liên tục và ổn định.</li>
<li class="study-li">DevOps <strong>không phải là một công cụ cụ thể</strong>, mà là một <strong>văn hóa, phương pháp luận và tập hợp các thực hành</strong>.</li>

<h3 class="study-h3" id="nguyên-tắc-devops-mô-hình-cams">⭐ Nguyên tắc DevOps – Mô hình CAMS</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Nguyên tắc</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><strong>C</strong>ulture (Văn hóa)</td><td>Giao tiếp, hợp tác giữa con người, quy trình kỹ thuật và công cụ</td></tr>
<tr><td><strong>A</strong>utomation (Tự động hóa)</td><td>Tự động hóa các quy trình lặp lại (build, test, deploy)</td></tr>
<tr><td><strong>M</strong>easurement (Đo lường)</td><td>Theo dõi KPIs để cải tiến liên tục</td></tr>
<tr><td><strong>S</strong>haring (Chia sẻ)</td><td>Chia sẻ phản hồi, best practices và kiến thức giữa các nhóm</td></tr></tbody></table></div>

<h3 class="study-h3" id="tại-sao-cần-devops">🔥 Tại sao cần DevOps?</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lợi ích</th><th>Giải thích</th></tr></thead><tbody><tr><td><strong>Speed / Rapid Delivery</strong></td><td>Tăng tốc chu trình phát triển, phát hành nhanh hơn</td></tr>
<tr><td><strong>Reliability</strong></td><td>Đảm bảo chất lượng qua testing và monitoring tự động</td></tr>
<tr><td><strong>Better Collaboration</strong></td><td>Phá bỏ rào cản giữa Dev và Ops</td></tr>
<tr><td><strong>Scale</strong></td><td>Quản lý hạ tầng và ứng dụng ở quy mô lớn</td></tr>
<tr><td><strong>Security</strong></td><td>Tích hợp bảo mật vào quy trình (DevSecOps)</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="devops-practices-các-thực-hành-devops">🏗️ DevOps Practices (Các thực hành DevOps)</h2>

<h3 class="study-h3" id="1-cicd-tích-hợp-liên-tục-continuous-integration-triển-khai-liên-tục-continuous-deployment">⭐ 1. CI/CD (Tích hợp liên tục (Continuous Integration) / Triển khai liên tục (Continuous Deployment))</h3>

<li class="study-li"><strong>CI (Tích hợp liên tục):</strong> Developers liên tục merge code vào repository chung, tự động build và test.</li>
<li class="study-li"><strong>CD (Triển khai liên tục):</strong> Tự động đưa code đã qua test lên môi trường staging/production.</li>
<li class="study-li">📌 CI/CD là <strong>trái tim của DevOps</strong>, xuất hiện trong hầu hết các câu hỏi thi.</li>

<h3 class="study-h3" id="2-cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac">⭐ 2. Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)</h3>

<li class="study-li">Quản lý hạ tầng (servers, networks, storage) thông qua <strong>code</strong> thay vì cấu hình thủ công.</li>
<li class="study-li">Công cụ: <strong>Terraform</strong>, <strong>CloudFormation</strong>, <strong>Ansible</strong>.</li>
<li class="study-li">Ưu điểm: Reproducible (tái tạo được), version controlled, có thể review.</li>

<h3 class="study-h3" id="3-containerization-container-hóa">⭐ 3. Containerization (Container hóa)</h3>

<li class="study-li"><strong>Containers vs. Virtual Machines:</strong></li>
<li class="study-li-nested">Container nhẹ hơn VM, chia sẻ kernel OS, khởi động nhanh.</li>
<li class="study-li-nested">VM có hypervisor riêng, cách ly hoàn toàn nhưng nặng hơn.</li>
<li class="study-li"><strong>Docker</strong> là công cụ container hóa phổ biến nhất.</li>
<li class="study-li">Ưu điểm: Fast deployment, migration dễ dàng, scalability tốt, chia sẻ tài nguyên linh hoạt.</li>

<h3 class="study-h3" id="4-orchestration-điều-phối">⭐ 4. Orchestration (Điều phối)</h3>

<li class="study-li">Tự động hóa việc triển khai, scaling và quản lý các containerized applications.</li>
<li class="study-li">Công cụ: <strong>Kubernetes</strong> (K8s).</li>

<h3 class="study-h3" id="5-monitoring-giám-sát">📌 5. Monitoring (Giám sát)</h3>

<li class="study-li">Theo dõi hiệu năng và độ ổn định của services và hạ tầng.</li>
<li class="study-li">Công cụ: <strong>Prometheus</strong> (thu thập metrics) + <strong>Grafana</strong> (trực quan hóa).</li>

<h3 class="study-h3" id="6-microservices">⭐ 6. Microservices</h3>

<li class="study-li"><strong>Monolithic vs. Microservices:</strong></li>
<li class="study-li-nested"><strong>Monolithic:</strong> Toàn bộ ứng dụng là 1 khối, deploy cùng lúc.</li>
<li class="study-li-nested"><strong>Microservices:</strong> Ứng dụng chia thành nhiều service nhỏ, độc lập, giao tiếp qua API.</li>
<li class="study-li">Kiến trúc web application điển hình: Frontend → API Gateway → Microservices → Database.</li>

<h3 class="study-h3" id="7-serverless">📌 7. Serverless</h3>

<li class="study-li"><strong>Function as a Service (FaaS):</strong> Chỉ viết function, không cần quản lý server.</li>
<li class="study-li"><strong>Pay as you go:</strong> Chỉ trả tiền khi function được gọi.</li>
<li class="study-li">Ví dụ: AWS Lambda, Azure Functions.</li>

<h3 class="study-h3" id="8-cloud-computing">⭐ 8. Cloud Computing</h3>

<li class="study-li">3 mô hình dịch vụ chính:</li>


<div class="table-container"><table class="study-table"><thead><tr><th>Mô hình</th><th>Giải thích</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>IaaS</strong> (Infrastructure as a Service)</td><td>Thuê hạ tầng: compute, storage, network</td><td>AWS EC2, Azure VMs</td></tr>
<tr><td><strong>PaaS</strong> (Platform as a Service)</td><td>Thuê nền tảng để chạy ứng dụng</td><td>Heroku, Google App Engine</td></tr>
<tr><td><strong>SaaS</strong> (Software as a Service)</td><td>Sử dụng phần mềm qua trình duyệt</td><td>Gmail, Office 365</td></tr></tbody></table></div>

<li class="study-li">3 nhà cung cấp Cloud lớn: <strong>AWS</strong>, <strong>Azure</strong>, <strong>Google Cloud Platform (GCP)</strong>.</li>

<h3 class="study-h3" id="9-devsecops">📌 9. DevSecOps</h3>

<li class="study-li">Tích hợp bảo mật (Security) vào toàn bộ quy trình DevOps.</li>
<li class="study-li">Security không phải là bước cuối mà được <strong>shift-left</strong> — đưa vào từ đầu pipeline.</li>

<h3 class="study-h3" id="10-noops">📌 10. NoOps</h3>

<li class="study-li">Tự động hóa hoàn toàn các quy trình vận hành → không cần đội ngũ Ops riêng.</li>
<li class="study-li">Là mục tiêu lý tưởng, thực tế ít đạt được 100%.</li>

<h3 class="study-h3" id="11-mlops">📌 11. MLOps</h3>

<li class="study-li">Áp dụng DevOps cho Machine Learning pipeline.</li>
<li class="study-li">Tự động hóa: training, evaluation, deployment, monitoring mô hình ML.</li>

<hr class="study-hr">

<h2 class="study-h2" id="devops-tools-công-cụ-devops">🔧 DevOps Tools (Công cụ DevOps)</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Công cụ</th><th>Loại</th><th>Đặc điểm nổi bật</th></tr></thead><tbody><tr><td><strong>Jenkins</strong></td><td>CI/CD platform</td><td>Dễ cài đặt, hỗ trợ Distributed builds, plugin ecosystem lớn</td></tr>
<tr><td><strong>GitLab CI</strong></td><td>CI/CD platform</td><td>Tích hợp sẵn với GitLab, dễ cấu hình</td></tr>
<tr><td><strong>Ansible</strong></td><td>Configuration Management</td><td>Cho deployment nhỏ, nhanh, tạm thời; agentless</td></tr>
<tr><td><strong>Puppet</strong></td><td>Configuration Management</td><td>Cho deployment phức tạp, lâu dài; agent-based</td></tr>
<tr><td><strong>Terraform</strong></td><td>Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code)</td><td>Quản lý hạ tầng bằng code, hỗ trợ multi-cloud</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="quy-trình-hoạt-động-use-case-cicd-pipeline">🔄 Quy trình hoạt động – Use Case CI/CD Pipeline</h2>

<h3 class="study-h3" id="luồng-hoạt-động-oneclick-deployment">Luồng hoạt động One-Click Deployment:</h3>
<div class="mermaid">sequenceDiagram
    participant Dev
    participant GitHub as GitHub Repo
    participant Jenkins
    participant DockerHub
    participant Target as Dev/Stag/Prod

    Dev->>GitHub: 1. Push code
    GitHub-->>Jenkins: 2. Webhook Trigger
    Jenkins->>Jenkins: 3. Build & Test
    Jenkins->>DockerHub: 4. Push Image
    Jenkins->>Target: 5. Deploy Command
    Target->>DockerHub: 6. Pull Image</div>

<h3 class="study-h3" id="luồng-docker-cơ-bản">Luồng Docker cơ bản:</h3>
<div class="mermaid">graph LR
    Code[Mã nguồn (Source Code) + Dockerfile] -->|docker build| IMG[Docker Image]
    IMG -->|docker push| HUB[(Docker Hub)]
    HUB -->|docker pull| HOST[Host Machine]
    HOST -->|docker run| CONT((Container))</div>

<h3 class="study-h3" id="luồng-kubernetes">Luồng Kubernetes:</h3>
<div class="mermaid">graph TD
    HUB[(Docker Hub)] -->|Pull Image| M[Master Node]
    M -->|Schedule| N1[Worker Node 1]
    M -->|Schedule| N2[Worker Node 2]
    
    subgraph Nodes
        N1
        N2
    end
    
    SVC{Service} -->|Route traffic| Nodes</div>

<hr class="study-hr">

<h2 class="study-h2" id="so-sánh-các-khái-niệm-liên-quan">🔀 So sánh các khái niệm liên quan</h2>

<h3 class="study-h3" id="devops-vs-agile">⭐ DevOps vs Agile</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Agile</th><th>DevOps</th></tr></thead><tbody><tr><td>Phạm vi</td><td>Phát triển phần mềm</td><td>Phát triển + Vận hành</td></tr>
<tr><td>Mục tiêu</td><td>Phát triển nhanh, linh hoạt</td><td>Phát triển + Triển khai liên tục</td></tr>
<tr><td>Chuỗi giao tiếp</td><td>Product Owner → Dev Team</td><td>Dev → Ops → Monitoring → Feedback</td></tr>
<tr><td>Công cụ</td><td>JIRA, Scrum boards</td><td>Jenkins, Docker, K8s, Terraform</td></tr></tbody></table></div>

<h3 class="study-h3" id="container-vs-virtual-machine">⭐ Container vs Virtual Machine</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Container</th><th>Virtual Machine</th></tr></thead><tbody><tr><td>Kích thước</td><td>Nhẹ (MB)</td><td>Nặng (GB)</td></tr>
<tr><td>Khởi động</td><td>Giây</td><td>Phút</td></tr>
<tr><td>Cách ly</td><td>Chia sẻ kernel OS</td><td>Hypervisor riêng</td></tr>
<tr><td>Hiệu năng</td><td>Gần native</td><td>Overhead do hypervisor</td></tr>
<tr><td>Ví dụ</td><td>Docker</td><td>VMware, VirtualBox</td></tr></tbody></table></div>

<h3 class="study-h3" id="monolithic-vs-microservices">Monolithic vs Microservices</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Monolithic</th><th>Microservices</th></tr></thead><tbody><tr><td>Cấu trúc</td><td>1 khối duy nhất</td><td>Nhiều service nhỏ</td></tr>
<tr><td>Deploy</td><td>Toàn bộ cùng lúc</td><td>Từng service độc lập</td></tr>
<tr><td>Scale</td><td>Scale toàn bộ</td><td>Scale từng service</td></tr>
<tr><td>Công nghệ</td><td>1 stack duy nhất</td><td>Mỗi service có thể dùng stack khác</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td><strong>CI</strong></td><td>Tích hợp liên tục (Continuous Integration) – tích hợp code liên tục</td></tr>
<tr><td><strong>CD</strong></td><td>Triển khai liên tục (Continuous Deployment)/Delivery – triển khai liên tục</td></tr>
<tr><td><strong>IaC</strong></td><td>Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) – hạ tầng dưới dạng code</td></tr>
<tr><td><strong>IaaS/PaaS/SaaS</strong></td><td>3 mô hình dịch vụ Cloud</td></tr>
<tr><td><strong>FaaS</strong></td><td>Function as a Service – serverless computing</td></tr>
<tr><td><strong>KPI</strong></td><td>Key Performance Indicator – chỉ số hiệu suất</td></tr>
<tr><td><strong>DevSecOps</strong></td><td>Dev + Security + Operations</td></tr>
<tr><td><strong>MLOps</strong></td><td>Machine Learning Operations</td></tr>
<tr><td><strong>NoOps</strong></td><td>No Operations – tự động hóa hoàn toàn Ops</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="các-lưu-ý-thực-tế">⚠️ Các lưu ý thực tế</h2>

<p>1. DevOps <strong>không phải chỉ là tool</strong>, mà là <strong>văn hóa làm việc</strong>. Đừng nhầm lẫn DevOps = Jenkins/Docker.</p>
<p>2. CI/CD pipeline nên được thiết kế theo từng môi trường: Dev → Staging → Production.</p>
<p>3. Containerization không thay thế hoàn toàn VM — nhiều hệ thống production vẫn dùng cả hai.</p>
<p>4. Monitoring là bước <strong>bắt buộc</strong>, không phải tùy chọn — giúp phát hiện lỗi trước khi user bị ảnh hưởng.</p>
<p>5. Security phải được tích hợp từ đầu (shift-left) chứ không phải kiểm tra ở cuối.</p>

<hr class="study-hr">

<h2 class="study-h2" id="các-câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Các câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>DevOps là gì? Nêu các nguyên tắc cốt lõi của DevOps (CAMS).</strong></p>
<p>2. ⭐ <strong>Phân biệt CI và CD. Vai trò của mỗi giai đoạn trong pipeline.</strong></p>
<p>3. ⭐ <strong>So sánh Container và Virtual Machine.</strong></p>
<p>4. ⭐ <strong>Phân biệt IaaS, PaaS, SaaS. Cho ví dụ từng loại.</strong></p>
<p>5. 🔥 <strong>So sánh kiến trúc Monolithic và Microservices. Khi nào nên dùng Microservices?</strong></p>
<p>6. 📌 <strong>DevSecOps khác DevOps ở điểm nào?</strong></p>
<p>7. 📌 <strong>Nêu các thực hành (practices) chính của DevOps.</strong></p>
<p>8. 📌 <strong>Liệt kê và phân loại các công cụ DevOps phổ biến.</strong></p>
<p>9. <strong>So sánh Ansible và Puppet trong quản lý cấu hình.</strong></p>
<p>10. <strong>Mô tả luồng hoạt động của một CI/CD pipeline điển hình.</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] Định nghĩa DevOps = Dev + Ops</li>
<li class="study-li">[ ] 4 nguyên tắc CAMS: Culture, Automation, Measurement, Sharing</li>
<li class="study-li">[ ] 5 lợi ích DevOps: Speed, Reliability, Collaboration, Scale, Security</li>
<li class="study-li">[ ] Phân biệt CI vs CD</li>
<li class="study-li">[ ] Hiểu IaC là gì và tại sao cần</li>
<li class="study-li">[ ] Container vs VM (kích thước, khởi động, cách ly)</li>
<li class="study-li">[ ] Docker là gì, Kubernetes làm gì</li>
<li class="study-li">[ ] 3 mô hình Cloud: IaaS, PaaS, SaaS</li>
<li class="study-li">[ ] Monolithic vs Microservices</li>
<li class="study-li">[ ] DevSecOps = Security tích hợp vào DevOps</li>
<li class="study-li">[ ] Luồng CI/CD: Code → Build → Test → Deploy</li>
<li class="study-li">[ ] Các công cụ: Jenkins, GitLab CI, Ansible, Puppet, Terraform</li>
`
  },
  "git_github": {
    title: "Git & GitHub",
    icon: "🔀",
    fileName: "02_Git_va_GitHub.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ Kiểm soát phiên bản (Version Control) System (VCS) là gì?","id":"kiểm-soát-phiên-bản-version-control-system-vcs-là-gì"},{"level":3,"title":"⭐ Phân loại VCS","id":"phân-loại-vcs"},{"level":2,"title":"🏗️ Kiến trúc Git","id":"kiến-trúc-git"},{"level":3,"title":"⭐ Git Design – Mục tiêu thiết kế","id":"git-design-mục-tiêu-thiết-kế"},{"level":3,"title":"⭐ Git Design – Lựa chọn kỹ thuật","id":"git-design-lựa-chọn-kỹ-thuật"},{"level":3,"title":"🔥 Ba không gian làm việc trong Git","id":"ba-không-gian-làm-việc-trong-git"},{"level":2,"title":"🔧 Các lệnh Git quan trọng","id":"các-lệnh-git-quan-trọng"},{"level":3,"title":"Lệnh cơ bản (Essential Commands)","id":"lệnh-cơ-bản-essential-commands"},{"level":3,"title":"⭐ So sánh 3 lệnh git diff","id":"so-sánh-3-lệnh-git-diff"},{"level":3,"title":"Lệnh Reset và Undo","id":"lệnh-reset-và-undo"},{"level":2,"title":"🌿 Branching & Merging","id":"branching-merging"},{"level":3,"title":"⭐ Branch trong Git","id":"branch-trong-git"},{"level":3,"title":"⭐ Merge","id":"merge"},{"level":3,"title":"🔥 Xử lý Merge Conflict","id":"xử-lý-merge-conflict"},{"level":3,"title":"📌 Branch Naming Best Practices","id":"branch-naming-best-practices"},{"level":2,"title":"🌐 Remote Repository","id":"remote-repository"},{"level":3,"title":"⭐ Khái niệm Remote","id":"khái-niệm-remote"},{"level":3,"title":"⭐ Các lệnh Remote quan trọng","id":"các-lệnh-remote-quan-trọng"},{"level":3,"title":"📌 Pull = Fetch + Merge","id":"pull-fetch-merge"},{"level":3,"title":"⭐ Pull Request (Merge Request) là gì?","id":"pull-request-merge-request-là-gì"},{"level":2,"title":"🔄 Git Workflows","id":"git-workflows"},{"level":3,"title":"⭐ Centralized Workflow","id":"centralized-workflow"},{"level":3,"title":"⭐ Feature Branch Workflow","id":"feature-branch-workflow"},{"level":3,"title":"⭐ Decentralized (Forking) Workflow","id":"decentralized-forking-workflow"},{"level":2,"title":"🔧 Lệnh nâng cao","id":"lệnh-nâng-cao"},{"level":3,"title":"⭐ Bare Repository","id":"bare-repository"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"⚠️ Các lưu ý thực tế & bẫy thường gặp","id":"các-lưu-ý-thực-tế-bẫy-thường-gặp"},{"level":2,"title":"❓ Các câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"các-câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="02-git-amp-github-hệ-thống-quản-lý-phiên-bản">02 - Git &amp; GitHub (Hệ thống quản lý phiên bản)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "Git for Beginners" (Anthony Baire) + "Git &amp; GitHub Handbook" (JS Mastery)</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>Kiểm soát phiên bản (Version Control) System (VCS)</strong> là gì, tại sao cần sử dụng.</li>
<li class="study-li">Nắm vững kiến trúc và thiết kế của Git (decentralized, DAG, SHA-1).</li>
<li class="study-li">Thành thạo các lệnh Git cơ bản và nâng cao.</li>
<li class="study-li">Hiểu cơ chế <strong>Staging Area (Index)</strong>, <strong>Branching</strong>, <strong>Merging</strong>, và xử lý <strong>Conflict</strong>.</li>
<li class="study-li">Làm việc với <strong>Remote Repository</strong> (push, pull, fetch, clone).</li>
<li class="study-li">Hiểu các workflow phổ biến: Centralized, Team, Decentralized, Pull Request.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="kiểm-soát-phiên-bản-version-control-system-vcs-là-gì">⭐ Kiểm soát phiên bản (Version Control) System (VCS) là gì?</h3>

<p>Hệ thống quản lý phiên bản — công cụ theo dõi và quản lý các thay đổi đối với file (code, tài liệu, v.v.) theo thời gian.</p>

<p><strong>5 use case chính của VCS:</strong></p>


<div class="table-container"><table class="study-table"><thead><tr><th>Use case</th><th>Mô tả</th></tr></thead><tbody><tr><td>📌 <strong>Keeping history</strong></td><td>Lưu lại toàn bộ lịch sử thay đổi, có thể revert về bất kỳ phiên bản nào</td></tr>
<tr><td>📌 <strong>Working with others</strong></td><td>Chia sẻ file, merge thay đổi, tránh ghi đè lẫn nhau</td></tr>
<tr><td>📌 <strong>Branching</strong></td><td>Tạo các nhánh song song (main, develop, release, hotfix)</td></tr>
<tr><td>📌 <strong>External contributors</strong></td><td>Cho phép đóng góp bên ngoài qua patches hoặc pull requests</td></tr>
<tr><td>📌 <strong>Scaling</strong></td><td>Hỗ trợ dự án lớn (VD: Linux kernel — 10000+ changesets/version, 1000+ contributors)</td></tr></tbody></table></div>

<h3 class="study-h3" id="phân-loại-vcs">⭐ Phân loại VCS</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Loại</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Kiến trúc</strong></td><td>Centralized</td><td>Mọi người làm việc trên cùng 1 repo duy nhất (SVN, CVS)</td></tr>
<tr><td><strong>Decentralized</strong></td><td>Mỗi người có repo riêng, sync với nhau (<strong>Git</strong>, Mercurial)</td></tr>
<tr><td><strong>Concurrency</strong></td><td>Lock before edit</td><td>Khóa file trước khi sửa</td></tr>
<tr><td><strong>Merge after edit</strong></td><td>Merge sau khi sửa (có thể conflict)</td></tr>
<tr><td><strong>History layout</strong></td><td>Tree</td><td>Merge không được ghi nhận</td></tr>
<tr><td><strong>DAG</strong></td><td>Direct Acyclic Graph — merge được ghi nhận (<strong>Git</strong>)</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="kiến-trúc-git">🏗️ Kiến trúc Git</h2>

<h3 class="study-h3" id="git-design-mục-tiêu-thiết-kế">⭐ Git Design – Mục tiêu thiết kế</h3>

<li class="study-li"><strong>Distributed workflow</strong> (phi tập trung)</li>
<li class="study-li"><strong>Easy merging</strong> (merge thường xuyên hơn commit)</li>
<li class="study-li"><strong>Integrity</strong> (bảo toàn dữ liệu qua SHA-1 hash)</li>
<li class="study-li"><strong>Speed &amp; Scalability</strong> (nhanh, scale tốt)</li>

<h3 class="study-h3" id="git-design-lựa-chọn-kỹ-thuật">⭐ Git Design – Lựa chọn kỹ thuật</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Chi tiết</th></tr></thead><tbody><tr><td><strong>Data structures</strong></td><td>Blobs (file), Trees (thư mục), Commits, Tags</td></tr>
<tr><td><strong>Branch</strong></td><td>Chỉ là 1 pointer trỏ đến commit cuối cùng</td></tr>
<tr><td><strong>Commit ID</strong></td><td>SHA-1 hash (160 bits) — tính từ files + metadata + parent commits</td></tr>
<tr><td><strong>Staging Area</strong></td><td>Vùng trung gian (index) giữa working tree và repository</td></tr>
<tr><td><strong>Merge</strong></td><td>Pluggable merge strategies</td></tr></tbody></table></div>

<h3 class="study-h3" id="ba-không-gian-làm-việc-trong-git">🔥 Ba không gian làm việc trong Git</h3>

<div class="mermaid">graph LR
    W[Working Directory] -- git add --> S[Staging Area]
    S -- git commit --> R[Repository .git]
    W -. git checkout .- S
    
    style W fill:#fffde7,stroke:#fbc02d,stroke-width:2px;
    style S fill:#e8f5e9,stroke:#4caf50,stroke-width:2px;
    style R fill:#e3f2fd,stroke:#2196f3,stroke-width:2px;</div>

<p>📌 <strong>Lưu ý quan trọng:</strong> Git có 3 không gian (khác với VCS khác chỉ có 2: working copy + repository). Staging Area cho phép bạn chọn lựa chính xác những gì sẽ vào commit tiếp theo.</p>

<hr class="study-hr">

<h2 class="study-h2" id="các-lệnh-git-quan-trọng">🔧 Các lệnh Git quan trọng</h2>

<h3 class="study-h3" id="lệnh-cơ-bản-essential-commands">Lệnh cơ bản (Essential Commands)</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th><th>Ví dụ</th></tr></thead><tbody><tr><td>⭐ <code class="study-inline-code">git init</code></td><td>Khởi tạo repo mới</td><td><code class="study-inline-code">git init myproject</code></td></tr>
<tr><td>⭐ <code class="study-inline-code">git clone &lt;url&gt;</code></td><td>Clone repo từ remote</td><td><code class="study-inline-code">git clone https://github.com/user/repo.git</code></td></tr>
<tr><td>⭐ <code class="study-inline-code">git add &lt;file&gt;</code></td><td>Thêm file vào staging area</td><td><code class="study-inline-code">git add .</code> (thêm tất cả)</td></tr>
<tr><td>⭐ <code class="study-inline-code">git commit -m "msg"</code></td><td>Tạo commit với message</td><td><code class="study-inline-code">git commit -m "fix login bug"</code></td></tr>
<tr><td>⭐ <code class="study-inline-code">git status</code></td><td>Xem trạng thái hiện tại</td><td>Hiển thị file modified, staged, untracked</td></tr>
<tr><td>⭐ <code class="study-inline-code">git log</code></td><td>Xem lịch sử commit</td><td><code class="study-inline-code">git log --oneline --graph</code></td></tr>
<tr><td>⭐ <code class="study-inline-code">git diff</code></td><td>So sánh thay đổi</td><td><code class="study-inline-code">git diff</code> / <code class="study-inline-code">git diff --staged</code> / <code class="study-inline-code">git diff HEAD</code></td></tr>
<tr><td><code class="study-inline-code">git rm &lt;file&gt;</code></td><td>Xóa file khỏi index + working copy</td><td><code class="study-inline-code">git rm hello.txt</code></td></tr>
<tr><td><code class="study-inline-code">git mv</code></td><td>Di chuyển/đổi tên file</td><td><code class="study-inline-code">git mv old.txt new.txt</code></td></tr>
<tr><td><code class="study-inline-code">git tag</code></td><td>Tạo/xóa tag đánh dấu phiên bản</td><td><code class="study-inline-code">git tag v1.0</code></td></tr></tbody></table></div>

<h3 class="study-h3" id="so-sánh-3-lệnh-git-diff">⭐ So sánh 3 lệnh git diff</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>So sánh giữa</th></tr></thead><tbody><tr><td><code class="study-inline-code">git diff</code></td><td>Staging Area ↔ Working Directory</td></tr>
<tr><td><code class="study-inline-code">git diff --staged</code></td><td>Last Commit (HEAD) ↔ Staging Area</td></tr>
<tr><td><code class="study-inline-code">git diff HEAD</code></td><td>Last Commit (HEAD) ↔ Working Directory</td></tr></tbody></table></div>

<h3 class="study-h3" id="lệnh-reset-và-undo">Lệnh Reset và Undo</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th></tr></thead><tbody><tr><td>⭐ <code class="study-inline-code">git reset</code></td><td>Hủy thay đổi trong staging area, giữ working copy</td></tr>
<tr><td>⭐ <code class="study-inline-code">git reset --hard</code></td><td>Hủy <strong>tất cả</strong> — cả staging area lẫn working copy</td></tr>
<tr><td><code class="study-inline-code">git reset --soft</code></td><td>Chỉ di chuyển HEAD, giữ nguyên staging + working</td></tr>
<tr><td><code class="study-inline-code">git reset --mixed</code></td><td>(Mặc định) Di chuyển HEAD + reset staging, giữ working</td></tr>
<tr><td><code class="study-inline-code">git checkout -- &lt;file&gt;</code></td><td>Khôi phục file từ index (bỏ unstaged changes)</td></tr>
<tr><td>⭐ <code class="study-inline-code">git revert &lt;commit&gt;</code></td><td>Tạo commit mới đảo ngược commit cũ (an toàn cho shared repo)</td></tr></tbody></table></div>

<p>📌 <strong>Phân biệt reset vs revert:</strong></p>
<li class="study-li"><code class="study-inline-code">reset</code> — thay đổi lịch sử (nguy hiểm nếu đã push)</li>
<li class="study-li"><code class="study-inline-code">revert</code> — tạo commit mới để undo (an toàn cho shared history)</li>

<hr class="study-hr">

<h2 class="study-h2" id="branching-amp-merging">🌿 Branching &amp; Merging</h2>

<h3 class="study-h3" id="branch-trong-git">⭐ Branch trong Git</h3>

<li class="study-li">Branch <strong>chỉ là 1 pointer</strong> trỏ đến commit mới nhất.</li>
<li class="study-li">Branch mặc định khi <code class="study-inline-code">git init</code> là <code class="study-inline-code">master</code> (hoặc <code class="study-inline-code">main</code>).</li>
<li class="study-li">Tạo branch rất nhanh và nhẹ (chỉ tạo 1 file pointer 41 bytes).</li>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th></tr></thead><tbody><tr><td>⭐ <code class="study-inline-code">git checkout -b &lt;name&gt;</code></td><td>Tạo branch mới + chuyển sang</td></tr>
<tr><td><code class="study-inline-code">git checkout &lt;branch&gt;</code></td><td>Chuyển sang branch khác</td></tr>
<tr><td><code class="study-inline-code">git branch</code></td><td>Liệt kê tất cả branches</td></tr>
<tr><td><code class="study-inline-code">git branch -d &lt;name&gt;</code></td><td>Xóa branch (an toàn — chỉ xóa nếu đã merge)</td></tr>
<tr><td><code class="study-inline-code">git branch -D &lt;name&gt;</code></td><td>Xóa branch (không an toàn — xóa vô điều kiện)</td></tr></tbody></table></div>

<h3 class="study-h3" id="merge">⭐ Merge</h3>

<pre class="study-code"><code>git checkout master
git merge develop    # Merge develop vào master</code></pre>

<li class="study-li">Kết quả merge được <strong>commit tự động</strong> (trừ khi có conflict).</li>
<li class="study-li">Commit merge có <strong>2 parents</strong> → lịch sử merge được ghi nhận.</li>
<li class="study-li">Git chỉ merge những thay đổi <strong>kể từ common ancestor</strong> gần nhất.</li>

<h3 class="study-h3" id="xử-lý-merge-conflict">🔥 Xử lý Merge Conflict</h3>

<p>Khi cùng 1 dòng bị sửa ở 2 branch khác nhau → <strong>CONFLICT</strong>:</p>

<pre class="study-code"><code>Here are lines that are unchanged
&lt;&lt;&lt;&lt;&lt;&lt;&lt; yours:file.txt
Conflict resolution is hard;
let's go shopping.
=======
Git makes conflict resolution easy.
&gt;&gt;&gt;&gt;&gt;&gt;&gt; theirs:file.txt
And here is another line</code></pre>

<p><strong>Cách giải quyết:</strong></p>
<p>1. Sửa file thủ công → <code class="study-inline-code">git add &lt;file&gt;</code> → <code class="study-inline-code">git commit</code></p>
<p>2. Hoặc dùng tool: <code class="study-inline-code">git mergetool</code> (xxdiff, kdiff3, emerge)</p>

<h3 class="study-h3" id="branch-naming-best-practices">📌 Branch Naming Best Practices</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Prefix</th><th>Mục đích</th><th>Ví dụ</th></tr></thead><tbody><tr><td><code class="study-inline-code">feature/</code></td><td>Tính năng mới</td><td><code class="study-inline-code">feature/user-authentication</code></td></tr>
<tr><td><code class="study-inline-code">bugfix/</code></td><td>Sửa lỗi</td><td><code class="study-inline-code">bugfix/navbar-alignment</code></td></tr>
<tr><td><code class="study-inline-code">hotfix/</code></td><td>Sửa lỗi khẩn cấp trên production</td><td><code class="study-inline-code">hotfix/critical-bug</code></td></tr>
<tr><td><code class="study-inline-code">release/</code></td><td>Chuẩn bị phát hành</td><td><code class="study-inline-code">release/v2.0</code></td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="remote-repository">🌐 Remote Repository</h2>

<h3 class="study-h3" id="khái-niệm-remote">⭐ Khái niệm Remote</h3>

<li class="study-li"><strong>Remote repository</strong>: Bản sao của repo trên server (GitHub, GitLab, Bitbucket).</li>
<li class="study-li"><strong>origin</strong>: Tên mặc định cho remote repo khi dùng <code class="study-inline-code">git clone</code>.</li>
<li class="study-li">Remote branches: <code class="study-inline-code">origin/master</code>, <code class="study-inline-code">origin/develop</code> — nằm trong namespace riêng.</li>

<h3 class="study-h3" id="các-lệnh-remote-quan-trọng">⭐ Các lệnh Remote quan trọng</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">git remote add origin &lt;url&gt;</code></td><td>Thêm remote repo</td></tr>
<tr><td><code class="study-inline-code">git remote -v</code></td><td>Xem danh sách remote repos</td></tr>
<tr><td>⭐ <code class="study-inline-code">git push</code></td><td>Đẩy commits lên remote</td></tr>
<tr><td><code class="study-inline-code">git push -u origin master</code></td><td>Push + set upstream tracking</td></tr>
<tr><td>⭐ <code class="study-inline-code">git pull</code></td><td>= <code class="study-inline-code">git fetch</code> + <code class="study-inline-code">git merge</code></td></tr>
<tr><td>⭐ <code class="study-inline-code">git fetch</code></td><td>Tải commits mới từ remote (KHÔNG merge)</td></tr>
<tr><td>⭐ <code class="study-inline-code">git clone &lt;url&gt;</code></td><td>Clone toàn bộ remote repo về local</td></tr></tbody></table></div>

<h3 class="study-h3" id="pull-fetch-merge">📌 Pull = Fetch + Merge</h3>

<pre class="study-code"><code>git pull  ≡  git fetch  +  git merge origin/&lt;branch&gt;</code></pre>

<li class="study-li"><code class="study-inline-code">fetch</code> chỉ tải về, cho phép review trước khi merge.</li>
<li class="study-li"><code class="study-inline-code">pull</code> tải về VÀ merge ngay lập tức.</li>

<h3 class="study-h3" id="pull-request-merge-request-là-gì">⭐ Pull Request (Merge Request) là gì?</h3>

<li class="study-li">Cơ chế để <strong>contributor bên ngoài</strong> đề xuất thay đổi vào repo chính.</li>
<li class="study-li">Quy trình: Fork → Clone → Tạo branch → Commit → Push lên fork → Tạo Pull Request.</li>
<li class="study-li">Maintainer review code → Approve → Merge vào main branch.</li>

<hr class="study-hr">

<h2 class="study-h2" id="git-workflows">🔄 Git Workflows</h2>

<h3 class="study-h3" id="centralized-workflow">⭐ Centralized Workflow</h3>
<li class="study-li">Mọi người push/pull trên cùng 1 remote repo, 1 branch (master).</li>
<li class="study-li">Đơn giản nhất, phù hợp team nhỏ.</li>

<h3 class="study-h3" id="feature-branch-workflow">⭐ Feature Branch Workflow</h3>
<li class="study-li">Mỗi tính năng mới → 1 branch riêng → merge vào main khi xong.</li>
<li class="study-li">Cho phép code review qua Pull Request.</li>

<h3 class="study-h3" id="decentralized-forking-workflow">⭐ Decentralized (Forking) Workflow</h3>
<li class="study-li">Mỗi contributor có fork riêng.</li>
<li class="study-li">Gửi Pull Request về repo chính.</li>
<li class="study-li">Phổ biến trong Open Source.</li>

<hr class="study-hr">

<h2 class="study-h2" id="lệnh-nâng-cao">🔧 Lệnh nâng cao</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th><th>📌 Ghi nhớ</th></tr></thead><tbody><tr><td>⭐ <code class="study-inline-code">git stash</code></td><td>Tạm lưu thay đổi chưa commit</td><td>Hữu ích khi cần switch branch gấp</td></tr>
<tr><td><code class="study-inline-code">git stash pop</code></td><td>Khôi phục stash gần nhất + xóa khỏi danh sách</td></tr>
<tr><td><code class="study-inline-code">git stash list</code></td><td>Xem danh sách stash</td></tr>
<tr><td>⭐ <code class="study-inline-code">git cherry-pick &lt;commit&gt;</code></td><td>Merge 1 commit cụ thể vào branch hiện tại</td></tr>
<tr><td><code class="study-inline-code">git bisect</code></td><td>Tìm commit gây bug bằng binary search</td></tr>
<tr><td><code class="study-inline-code">git blame &lt;file&gt;</code></td><td>Xem ai sửa từng dòng, khi nào</td></tr>
<tr><td>⭐ <code class="study-inline-code">git rebase &lt;branch&gt;</code></td><td>Apply commits lên đầu branch khác</td><td>Tạo history sạch hơn merge</td></tr>
<tr><td><code class="study-inline-code">git rebase -i</code></td><td>Interactive rebase — gộp, sửa, xóa commits</td></tr>
<tr><td><code class="study-inline-code">git reflog</code></td><td>Xem log tất cả thay đổi HEAD</td><td>Recovery khi lỡ xóa branch</td></tr>
<tr><td><code class="study-inline-code">git format-patch</code></td><td>Tạo patch files từ commits</td></tr>
<tr><td><code class="study-inline-code">git am</code></td><td>Áp dụng patch files</td></tr></tbody></table></div>

<h3 class="study-h3" id="bare-repository">⭐ Bare Repository</h3>

<pre class="study-code"><code>git init --bare --shared myrepo.git</code></pre>
<li class="study-li">Repo <strong>không có working copy</strong> — chỉ có <code class="study-inline-code">.git/</code> data.</li>
<li class="study-li">Dùng làm <strong>shared/central repo</strong> trên server.</li>
<li class="study-li">Cập nhật qua <code class="study-inline-code">git push</code> từ local repos.</li>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>Repository (Repo)</strong></td><td>Kho lưu trữ toàn bộ lịch sử của dự án</td></tr>
<tr><td>⭐ <strong>Remote Repository</strong></td><td>Repo trên server (GitHub, GitLab)</td></tr>
<tr><td>⭐ <strong>Working Directory/Tree</strong></td><td>Thư mục làm việc chứa file đang chỉnh sửa</td></tr>
<tr><td>⭐ <strong>Staging Area / Index</strong></td><td>Vùng trung gian, chứa file chuẩn bị commit</td></tr>
<tr><td>⭐ <strong>Commit</strong></td><td>Snapshot của project tại 1 thời điểm</td></tr>
<tr><td>⭐ <strong>Branch</strong></td><td>Nhánh — pointer trỏ đến commit mới nhất</td></tr>
<tr><td>⭐ <strong>HEAD</strong></td><td>Con trỏ tham chiếu đến commit hiện tại</td></tr>
<tr><td>⭐ <strong>Merge</strong></td><td>Gộp thay đổi từ branch khác vào branch hiện tại</td></tr>
<tr><td>⭐ <strong>Pull Request</strong></td><td>Yêu cầu merge code vào repo chính</td></tr>
<tr><td><strong>Detached HEAD</strong></td><td>HEAD trỏ đến commit cụ thể thay vì branch</td></tr>
<tr><td><strong>Origin</strong></td><td>Tên mặc định của remote repo</td></tr>
<tr><td><strong>Upstream</strong></td><td>Remote branch mà local branch tracking theo</td></tr>
<tr><td><strong>Fork</strong></td><td>Bản sao của repo trên GitHub account của bạn</td></tr>
<tr><td><strong>SHA-1 Hash</strong></td><td>Mã hash 160-bit định danh commit</td></tr>
<tr><td><strong>DAG</strong></td><td>Directed Acyclic Graph — cấu trúc lịch sử Git</td></tr>
<tr><td><strong>.gitignore</strong></td><td>File chỉ định các file/folder mà Git sẽ bỏ qua</td></tr>
<tr><td><strong>Bare repository</strong></td><td>Repo không có working directory</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="các-lưu-ý-thực-tế-amp-bẫy-thường-gặp">⚠️ Các lưu ý thực tế &amp; bẫy thường gặp</h2>

<p>1. 🔥 <strong>Commit thường xuyên</strong>, mỗi commit chỉ chứa thay đổi độc lập.</p>
<p>2. 📌 <strong>Commit message</strong> nên mô tả <strong>lý do</strong> thay đổi (quan trọng hơn mô tả thay đổi gì).</p>
<p>3. ⚠️ <code class="study-inline-code">git diff</code> không có tham số → so sánh với <strong>index</strong>, KHÔNG phải với commit cuối.</p>
<p>→ Dùng <code class="study-inline-code">git diff HEAD</code> để so với commit cuối.</p>
<p>4. ⚠️ <code class="study-inline-code">git reset</code> chỉ reset index, giữ working copy.</p>
<p>→ Dùng <code class="study-inline-code">git reset --hard</code> để reset cả hai.</p>
<p>5. ⚠️ <strong>KHÔNG dùng <code class="study-inline-code">--force</code></strong> trừ khi hiểu rõ mình đang làm gì!</p>
<p>6. ⚠️ <code class="study-inline-code">git checkout</code> vào tag/commit cụ thể → <strong>Detached HEAD</strong> — commits có thể bị mất nếu không tạo branch.</p>
<p>7. 📌 Dùng <code class="study-inline-code">.gitignore</code> để bỏ qua file generated (<em>.o, </em>.jar, node_modules, v.v.).</p>
<p>8. 📌 Pull thường xuyên để tránh tích lũy conflicts.</p>
<p>9. 📌 Thư mục <code class="study-inline-code">.git/</code> chứa toàn bộ lịch sử — <strong>ĐỪNG XÓA</strong>.</p>

<hr class="study-hr">

<h2 class="study-h2" id="các-câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Các câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>VCS là gì? Phân biệt Centralized VCS và Decentralized VCS.</strong></p>
<p>2. ⭐ <strong>Git là gì? Để tạo 1 Git repo thì cần những lệnh gì?</strong> (<code class="study-inline-code">git init</code>, <code class="study-inline-code">git add</code>, <code class="study-inline-code">git commit</code>)</p>
<p>3. ⭐ <strong>Remote repo là gì? Phân biệt local repo và remote repo.</strong></p>
<p>4. ⭐ <strong>Pull Request là gì? Quy trình tạo Pull Request?</strong></p>
<p>5. ⭐ <strong>Giải thích 3 vùng làm việc của Git: Working Directory, Staging Area, Repository.</strong></p>
<p>6. 🔥 <strong>Phân biệt <code class="study-inline-code">git pull</code> và <code class="study-inline-code">git fetch</code>.</strong></p>
<p>7. 🔥 <strong>Phân biệt <code class="study-inline-code">git reset</code> và <code class="study-inline-code">git revert</code>. Khi nào dùng cái nào?</strong></p>
<p>8. 🔥 <strong>Phân biệt <code class="study-inline-code">git reset --soft</code>, <code class="study-inline-code">--mixed</code>, <code class="study-inline-code">--hard</code>.</strong></p>
<p>9. 📌 <strong>Giải thích cơ chế merge trong Git. Conflict xảy ra khi nào và cách xử lý?</strong></p>
<p>10. 📌 <strong><code class="study-inline-code">git clone</code> thực chất thực hiện những bước gì?</strong> (init + remote add + fetch + checkout)</p>
<p>11. 📌 <strong>Branch trong Git hoạt động như thế nào? Tại sao tạo branch trong Git nhanh?</strong></p>
<p>12. 📌 <strong>Bare repository là gì? Khi nào sử dụng?</strong></p>
<p>13. 📌 <strong>Detached HEAD state là gì? Xảy ra khi nào?</strong></p>
<p>14. <strong>Giải thích lệnh <code class="study-inline-code">git stash</code> và use case.</strong></p>
<p>15. <strong><code class="study-inline-code">git rebase</code> khác <code class="study-inline-code">git merge</code> ở điểm nào?</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] VCS là gì, 2 loại: Centralized vs Decentralized</li>
<li class="study-li">[ ] Git = Decentralized VCS, dùng DAG, SHA-1 hash</li>
<li class="study-li">[ ] 3 vùng: Working Directory → Staging Area → Repository</li>
<li class="study-li">[ ] Các lệnh cơ bản: init, clone, add, commit, status, log, diff</li>
<li class="study-li">[ ] 3 loại git diff: <code class="study-inline-code">diff</code>, <code class="study-inline-code">diff --staged</code>, <code class="study-inline-code">diff HEAD</code></li>
<li class="study-li">[ ] Phân biệt reset (--soft, --mixed, --hard) vs revert</li>
<li class="study-li">[ ] Branch = pointer, tạo/xóa/merge branch</li>
<li class="study-li">[ ] Merge conflict: dấu hiệu <code class="study-inline-code">&lt;&lt;&lt;&lt;&lt;&lt;&lt; ======= &gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>, cách fix</li>
<li class="study-li">[ ] Remote: origin, push, pull, fetch, clone</li>
<li class="study-li">[ ] Pull = Fetch + Merge</li>
<li class="study-li">[ ] Pull Request = đề xuất merge code</li>
<li class="study-li">[ ] git clone = init + remote add + fetch + checkout</li>
<li class="study-li">[ ] Bare repository cho server</li>
<li class="study-li">[ ] Detached HEAD state</li>
<li class="study-li">[ ] .gitignore, commit best practices</li>
<li class="study-li">[ ] Lệnh nâng cao: stash, cherry-pick, rebase, bisect, blame</li>
<li class="study-li">[ ] Branch naming: feature/, bugfix/, hotfix/, release/</li>
`
  },
  "docker": {
    title: "Docker & Docker Swarm",
    icon: "🐳",
    fileName: "03_Docker_va_Docker_Swarm.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ Quá trình tiến hóa triển khai ứng dụng","id":"quá-trình-tiến-hóa-triển-khai-ứng-dụng"},{"level":3,"title":"⭐ So sánh Monolithic vs Microservices","id":"so-sánh-monolithic-vs-microservices"},{"level":3,"title":"⭐ Hypervisor – 2 loại","id":"hypervisor-2-loại"},{"level":2,"title":"🏗️ Kiến trúc Docker","id":"kiến-trúc-docker"},{"level":3,"title":"⭐ Docker là gì?","id":"docker-là-gì"},{"level":3,"title":"⭐ Docker Architecture (Client-Server)","id":"docker-architecture-clientserver"},{"level":3,"title":"🔥 VM vs Docker Container","id":"vm-vs-docker-container"},{"level":3,"title":"⭐ Docker Image vs Container","id":"docker-image-vs-container"},{"level":2,"title":"🔧 Docker Commands","id":"docker-commands"},{"level":3,"title":"Lệnh quản lý Image","id":"lệnh-quản-lý-image"},{"level":3,"title":"⭐ Lệnh quản lý Container","id":"lệnh-quản-lý-container"},{"level":3,"title":"⭐ Port Mapping","id":"port-mapping"},{"level":2,"title":"📄 Dockerfile","id":"dockerfile"},{"level":3,"title":"⭐ Dockerfile là gì?","id":"dockerfile-là-gì"},{"level":3,"title":"⭐ Các chỉ thị Dockerfile quan trọng","id":"các-chỉ-thị-dockerfile-quan-trọng"},{"level":3,"title":"Ví dụ Dockerfile:","id":"ví-dụ-dockerfile"},{"level":2,"title":"🌐 Docker Networking","id":"docker-networking"},{"level":3,"title":"⭐ 4 loại Docker Network","id":"4-loại-docker-network"},{"level":3,"title":"🔥 Bridge Network – Default vs User-defined","id":"bridge-network-default-vs-userdefined"},{"level":2,"title":"📦 Docker Volumes","id":"docker-volumes"},{"level":3,"title":"⭐ Tại sao cần Volumes?","id":"tại-sao-cần-volumes"},{"level":3,"title":"2 loại Volume Mount","id":"2-loại-volume-mount"},{"level":2,"title":"🐙 Docker Compose","id":"docker-compose"},{"level":3,"title":"⭐ Docker Compose là gì?","id":"docker-compose-là-gì"},{"level":3,"title":"Cấu trúc docker-compose.yml:","id":"cấu-trúc-dockercomposeyml"},{"level":3,"title":"Lệnh Docker Compose:","id":"lệnh-docker-compose"},{"level":3,"title":"📌 Compose Versions:","id":"compose-versions"},{"level":2,"title":"🐝 Docker Swarm","id":"docker-swarm"},{"level":3,"title":"⭐ Container Orchestration là gì?","id":"container-orchestration-là-gì"},{"level":3,"title":"⭐ Docker Swarm là gì?","id":"docker-swarm-là-gì"},{"level":3,"title":"⭐ Docker Swarm Architecture","id":"docker-swarm-architecture"},{"level":3,"title":"Lệnh Docker Swarm quan trọng","id":"lệnh-docker-swarm-quan-trọng"},{"level":3,"title":"🔥 Ingress Routing Mesh","id":"ingress-routing-mesh"},{"level":3,"title":"📌 Docker Stack","id":"docker-stack"},{"level":3,"title":"📌 Persistent Storage trong Swarm","id":"persistent-storage-trong-swarm"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"🔀 So sánh quan trọng","id":"so-sánh-quan-trọng"},{"level":3,"title":"⭐ Docker Compose vs Docker Stack","id":"docker-compose-vs-docker-stack"},{"level":3,"title":"⭐ Docker Swarm vs Kubernetes (cơ bản)","id":"docker-swarm-vs-kubernetes-cơ-bản"},{"level":2,"title":"⚠️ Lưu ý thực tế","id":"lưu-ý-thực-tế"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="03-docker-amp-docker-swarm-container-hóa-amp-điều-phối">03 - Docker &amp; Docker Swarm (Container hóa &amp; Điều phối)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "Introduction to Docker &amp; Docker Swarm" – Vikram (kunchalavikram1427)</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu tiến trình triển khai ứng dụng: <strong>Monolithic → VMs → Containers</strong>.</li>
<li class="study-li">Nắm vững <strong>kiến trúc Docker</strong>, các thành phần chính và nguyên lý hoạt động.</li>
<li class="study-li">Thành thạo các lệnh Docker cơ bản: Images, Containers, Networking, Volumes.</li>
<li class="study-li">Hiểu và viết <strong>Dockerfile</strong>, <strong>Docker Compose</strong>.</li>
<li class="study-li">Nắm kiến trúc và cách vận hành <strong>Docker Swarm</strong> (Container Orchestration).</li>
<li class="study-li">Phân biệt <strong>Bridge, Host, None, Overlay</strong> network.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="quá-trình-tiến-hóa-triển-khai-ứng-dụng">⭐ Quá trình tiến hóa triển khai ứng dụng</h3>

<pre class="study-code"><code>Monolithic (1 khối)  →  Microservices trên VMs  →  Microservices trên Containers
     ❌ Khó scale          ❌ Boot chậm, nặng         ✅ Nhẹ, nhanh, portable</code></pre>

<h3 class="study-h3" id="so-sánh-monolithic-vs-microservices">⭐ So sánh Monolithic vs Microservices</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Monolithic</th><th>Microservices</th></tr></thead><tbody><tr><td>Cấu trúc</td><td>1 khối duy nhất</td><td>Nhiều service nhỏ, độc lập</td></tr>
<tr><td>Deploy</td><td>Toàn bộ cùng lúc</td><td>Từng service riêng biệt</td></tr>
<tr><td>Scale</td><td>Scale cả ứng dụng</td><td>Scale từng service</td></tr>
<tr><td>Công nghệ</td><td>1 tech stack</td><td>Mỗi service có thể dùng tech khác</td></tr>
<tr><td>Testing</td><td>Đơn giản hơn</td><td>Phức tạp (distributed system)</td></tr>
<tr><td>Chi phí</td><td>Thấp ban đầu</td><td>Cao ban đầu nhưng linh hoạt</td></tr></tbody></table></div>

<h3 class="study-h3" id="hypervisor-2-loại">⭐ Hypervisor – 2 loại</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Mô tả</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>Type 1 (Bare-metal)</strong></td><td>Chạy trực tiếp trên phần cứng</td><td>VMware ESXi, Microsoft Hyper-V</td></tr>
<tr><td><strong>Type 2 (Hosted)</strong></td><td>Chạy trên hệ điều hành host</td><td>VirtualBox, VMware Player</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="kiến-trúc-docker">🏗️ Kiến trúc Docker</h2>

<h3 class="study-h3" id="docker-là-gì">⭐ Docker là gì?</h3>

<p>Docker là công cụ <strong>virtualization</strong> giúp phát triển, triển khai và quản lý ứng dụng bằng <strong>containers</strong>.</p>

<p><strong>Container</strong> = gói phần mềm nhẹ, độc lập, chứa tất cả libraries, config, dependencies cần thiết để chạy ứng dụng.</p>

<h3 class="study-h3" id="docker-architecture-clientserver">⭐ Docker Architecture (Client-Server)</h3>

<pre class="study-code"><code>┌──────────────┐     REST API     ┌──────────────┐     ┌──────────────┐
│ Docker Client│ ──────────────→  │ Docker Daemon │ ──→ │  Docker      │
│ (CLI)        │                  │ (dockerd)     │     │  Registry    │
└──────────────┘                  └──────────────┘     │  (Docker Hub)│
                                        │               └──────────────┘
                                  ┌─────┴─────┐
                                  │ Containers │
                                  └───────────┘</code></pre>

<li class="study-li"><strong>Docker Client</strong>: Giao diện CLI, gửi lệnh đến Docker Daemon.</li>
<li class="study-li"><strong>Docker Daemon (dockerd)</strong>: Xử lý build, run, distribute containers.</li>
<li class="study-li"><strong>Docker Registry</strong>: Nơi lưu trữ Docker Images (mặc định: Docker Hub).</li>

<h3 class="study-h3" id="vm-vs-docker-container">🔥 VM vs Docker Container</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Virtual Machine</th><th>Docker Container</th></tr></thead><tbody><tr><td>⭐ Cách ly</td><td>Hardware-level (Hypervisor)</td><td><strong>OS-level</strong> (chia sẻ kernel)</td></tr>
<tr><td>⭐ Kích thước</td><td>Vài GB</td><td><strong>KB/MB</strong></td></tr>
<tr><td>⭐ Boot time</td><td>Phút</td><td><strong>Giây</strong></td></tr>
<tr><td>OS riêng</td><td>Mỗi VM có OS riêng</td><td>Chia sẻ OS host</td></tr>
<tr><td>Tài nguyên</td><td>Nhiều tài nguyên</td><td>Ít tài nguyên</td></tr>
<tr><td>Di chuyển</td><td>Dễ di chuyển đến host mới</td><td>Hủy và tạo lại</td></tr></tbody></table></div>

<h3 class="study-h3" id="docker-image-vs-container">⭐ Docker Image vs Container</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Khái niệm</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Docker Image</strong></td><td>Template <strong>read-only</strong> chứa binaries + dependencies. Lưu trong Registry.</td></tr>
<tr><td><strong>Docker Container</strong></td><td><strong>Instance đang chạy</strong> của Docker Image. Có read-write layer riêng.</td></tr></tbody></table></div>

<p>📌 <strong>Copy-on-Write (COW)</strong>: Container copy file từ image layer (read-only) lên write layer trước khi sửa.</p>

<hr class="study-hr">

<h2 class="study-h2" id="docker-commands">🔧 Docker Commands</h2>

<h3 class="study-h3" id="lệnh-quản-lý-image">Lệnh quản lý Image</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">docker pull &lt;image&gt;</code></td><td>Tải image từ registry</td></tr>
<tr><td><code class="study-inline-code">docker images</code> / <code class="study-inline-code">docker image ls</code></td><td>Liệt kê images</td></tr>
<tr><td><code class="study-inline-code">docker image inspect &lt;image&gt;</code></td><td>Xem chi tiết image</td></tr>
<tr><td><code class="study-inline-code">docker build -t &lt;name&gt; .</code></td><td>Build image từ Dockerfile</td></tr>
<tr><td><code class="study-inline-code">docker push &lt;username&gt;/&lt;image&gt;</code></td><td>Push image lên Docker Hub</td></tr>
<tr><td><code class="study-inline-code">docker history &lt;image&gt;</code></td><td>Xem các layers của image</td></tr></tbody></table></div>

<h3 class="study-h3" id="lệnh-quản-lý-container">⭐ Lệnh quản lý Container</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">docker run &lt;image&gt;</code></td><td>Tạo + chạy container</td></tr>
<tr><td><code class="study-inline-code">docker run -d &lt;image&gt;</code></td><td>Chạy <strong>detached</strong> (background)</td></tr>
<tr><td><code class="study-inline-code">docker run -d -p 8080:80 nginx</code></td><td>Map port host:container</td></tr>
<tr><td><code class="study-inline-code">docker run -it &lt;image&gt; bash</code></td><td>Chạy interactive + terminal</td></tr>
<tr><td><code class="study-inline-code">docker ps</code></td><td>Liệt kê containers đang chạy</td></tr>
<tr><td><code class="study-inline-code">docker ps -a</code></td><td>Liệt kê tất cả (cả đã dừng)</td></tr>
<tr><td><code class="study-inline-code">docker stop &lt;id&gt;</code></td><td>Dừng container</td></tr>
<tr><td><code class="study-inline-code">docker start &lt;id&gt;</code></td><td>Khởi động lại container đã dừng</td></tr>
<tr><td><code class="study-inline-code">docker rm &lt;id&gt;</code></td><td>Xóa container</td></tr>
<tr><td><code class="study-inline-code">docker exec -it &lt;id&gt; bash</code></td><td>Truy cập shell container đang chạy</td></tr>
<tr><td><code class="study-inline-code">docker logs &lt;name&gt;</code></td><td>Xem log container</td></tr>
<tr><td><code class="study-inline-code">docker top &lt;container&gt;</code></td><td>Xem processes trong container</td></tr>
<tr><td><code class="study-inline-code">docker stats &lt;container&gt;</code></td><td>Xem CPU, RAM usage</td></tr>
<tr><td><code class="study-inline-code">docker commit &lt;container&gt; &lt;image&gt;</code></td><td>Lưu container thành image mới</td></tr></tbody></table></div>

<p>📌 <strong>Container chỉ chạy khi process bên trong còn sống.</strong> Khi process kết thúc → container tự dừng.</p>

<h3 class="study-h3" id="port-mapping">⭐ Port Mapping</h3>

<pre class="study-code"><code>docker run -d -p &lt;host_port&gt;:&lt;container_port&gt; &lt;image&gt;
# Ví dụ: docker run -d -p 8080:80 nginx
# Truy cập: http://localhost:8080</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="dockerfile">📄 Dockerfile</h2>

<h3 class="study-h3" id="dockerfile-là-gì">⭐ Dockerfile là gì?</h3>

<p>File text chứa <strong>build instructions</strong> để tạo Docker Image tự động.</p>

<h3 class="study-h3" id="các-chỉ-thị-dockerfile-quan-trọng">⭐ Các chỉ thị Dockerfile quan trọng</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Chỉ thị</th><th>Chức năng</th><th>Ví dụ</th></tr></thead><tbody><tr><td>⭐ <code class="study-inline-code">FROM</code></td><td>Base image</td><td><code class="study-inline-code">FROM python:alpine3.7</code></td></tr>
<tr><td><code class="study-inline-code">MAINTAINER</code></td><td>Tác giả (deprecated, dùng LABEL)</td></tr>
<tr><td>⭐ <code class="study-inline-code">COPY</code></td><td>Copy file từ host vào image</td><td><code class="study-inline-code">COPY . /app</code></td></tr>
<tr><td>⭐ <code class="study-inline-code">RUN</code></td><td>Chạy lệnh khi <strong>build</strong> image</td><td><code class="study-inline-code">RUN pip install flask</code></td></tr>
<tr><td>⭐ <code class="study-inline-code">CMD</code></td><td>Lệnh chạy khi <strong>container start</strong></td><td><code class="study-inline-code">CMD python ./app.py</code></td></tr>
<tr><td><code class="study-inline-code">ENTRYPOINT</code></td><td>Lệnh chạy khi start (không bị override dễ)</td></tr>
<tr><td>⭐ <code class="study-inline-code">EXPOSE</code></td><td>Khai báo port</td><td><code class="study-inline-code">EXPOSE 5000</code></td></tr>
<tr><td><code class="study-inline-code">WORKDIR</code></td><td>Đặt working directory mặc định</td><td><code class="study-inline-code">WORKDIR /app</code></td></tr>
<tr><td><code class="study-inline-code">VOLUME</code></td><td>Khai báo volume</td></tr>
<tr><td><code class="study-inline-code">ENV</code></td><td>Đặt biến môi trường</td></tr></tbody></table></div>

<h3 class="study-h3" id="ví-dụ-dockerfile">Ví dụ Dockerfile:</h3>
<pre class="study-code"><code>FROM python:alpine3.7
COPY . /app
WORKDIR /app
RUN pip install flask
EXPOSE 5000
CMD python ./app.py</code></pre>

<p>Build và chạy:</p>
<pre class="study-code"><code>docker build -t flaskapp .
docker run -d -p 80:5000 flaskapp</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="docker-networking">🌐 Docker Networking</h2>

<h3 class="study-h3" id="4-loại-docker-network">⭐ 4 loại Docker Network</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Network</th><th>Đặc điểm</th><th>Use case</th></tr></thead><tbody><tr><td>⭐ <strong>bridge</strong> (mặc định)</td><td>Mỗi container có private IP, cách ly với host. Cần port mapping để truy cập từ bên ngoài.</td><td>Chạy containers trên cùng 1 host</td></tr>
<tr><td>⭐ <strong>host</strong></td><td>Container dùng trực tiếp network host, KHÔNG port mapping</td><td>Khi cần performance tối đa</td></tr>
<tr><td><strong>none</strong></td><td>Không có network interface, hoàn toàn cách ly</td><td>Chạy container không cần mạng</td></tr>
<tr><td>⭐ <strong>overlay</strong></td><td>Mạng spanning across nhiều Docker hosts</td><td><strong>Docker Swarm cluster</strong></td></tr></tbody></table></div>

<h3 class="study-h3" id="bridge-network-default-vs-userdefined">🔥 Bridge Network – Default vs User-defined</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Default Bridge</th><th>User-defined Bridge</th></tr></thead><tbody><tr><td>⭐ <strong>DNS resolution</strong></td><td>❌ Không hỗ trợ (chỉ IP)</td><td>✅ Resolve bằng container name</td></tr>
<tr><td>Tạo tự động</td><td>Có</td><td>Phải tạo thủ công</td></tr>
<tr><td>Cách ly</td><td>Cơ bản</td><td>Tốt hơn</td></tr></tbody></table></div>

<pre class="study-code"><code># Tạo custom bridge
docker network create --driver bridge my-net
# Chạy container trên custom bridge
docker run -d --name web --net my-net nginx</code></pre>

<p>📌 <strong>Rất quan trọng cho thi:</strong> User-defined bridge network cho phép DNS resolution bằng tên container, default bridge thì KHÔNG.</p>

<hr class="study-hr">

<h2 class="study-h2" id="docker-volumes">📦 Docker Volumes</h2>

<h3 class="study-h3" id="tại-sao-cần-volumes">⭐ Tại sao cần Volumes?</h3>

<li class="study-li">Container layer là <strong>ephemeral</strong> — dữ liệu mất khi container bị xóa.</li>
<li class="study-li">Volumes giúp <strong>persist data</strong> và <strong>share data</strong> giữa host và container.</li>

<h3 class="study-h3" id="2-loại-volume-mount">2 loại Volume Mount</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Mô tả</th><th>Lệnh</th></tr></thead><tbody><tr><td>⭐ <strong>Named Volume</strong></td><td>Docker quản lý tại <code class="study-inline-code">/var/lib/docker/volumes/</code></td><td><code class="study-inline-code">docker run -v myvol:/app nginx</code></td></tr>
<tr><td>⭐ <strong>Bind Mount</strong></td><td>Map trực tiếp thư mục host</td><td><code class="study-inline-code">docker run -v /host/path:/container/path nginx</code></td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="docker-compose">🐙 Docker Compose</h2>

<h3 class="study-h3" id="docker-compose-là-gì">⭐ Docker Compose là gì?</h3>

<p>Công cụ chạy <strong>multi-container</strong> applications bằng 1 file YAML duy nhất.</p>

<h3 class="study-h3" id="cấu-trúc-dockercomposeyml">Cấu trúc docker-compose.yml:</h3>
<pre class="study-code"><code>version: '3.3'
services:
  wordpress:
    image: wordpress
    depends_on:
      - mysql
    ports:
      - 8080:80
    environment:
      WORDPRESS_DB_HOST: mysql
    volumes:
      - ./data:/var/www/html
    networks:
      - my_net
  mysql:
    image: mariadb
    environment:
      MYSQL_ROOT_PASSWORD: wordpress
    volumes:
      - mysql-data:/var/lib/mysql
    networks:
      - my_net
volumes:
  mysql-data:
networks:
  my_net:</code></pre>

<h3 class="study-h3" id="lệnh-docker-compose">Lệnh Docker Compose:</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">docker-compose up -d</code></td><td>Khởi chạy tất cả services</td></tr>
<tr><td><code class="study-inline-code">docker-compose down</code></td><td>Dừng và xóa tất cả</td></tr>
<tr><td><code class="study-inline-code">docker-compose ps</code></td><td>Xem trạng thái</td></tr>
<tr><td><code class="study-inline-code">docker-compose build</code></td><td>Chỉ build images</td></tr>
<tr><td><code class="study-inline-code">docker-compose logs</code></td><td>Xem log</td></tr></tbody></table></div>

<h3 class="study-h3" id="compose-versions">📌 Compose Versions:</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Version</th><th>Đặc điểm</th></tr></thead><tbody><tr><td>v1</td><td>Không hỗ trợ named volumes, networks. Dùng default bridge, không DNS</td></tr>
<tr><td>v2</td><td>DNS resolution qua container names. Links deprecated</td></tr>
<tr><td><strong>v3</strong></td><td>Hỗ trợ <strong>Docker Swarm</strong> (thêm section <code class="study-inline-code">deploy</code>)</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="docker-swarm">🐝 Docker Swarm</h2>

<h3 class="study-h3" id="container-orchestration-là-gì">⭐ Container Orchestration là gì?</h3>

<p>Quản lý vòng đời containers trong hệ thống lớn, bao gồm:</p>
<li class="study-li">Provisioning &amp; deployment tự động</li>
<li class="study-li"><strong>Scaling</strong> lên/xuống</li>
<li class="study-li"><strong>Load balancing</strong> &amp; service discovery</li>
<li class="study-li">Di chuyển container khi node gặp sự cố</li>
<li class="study-li"><strong>Độ sẵn sàng cao (High Availability)</strong> (HA)</li>

<h3 class="study-h3" id="docker-swarm-là-gì">⭐ Docker Swarm là gì?</h3>

<p>Docker Swarm là giải pháp <strong>container orchestration tích hợp sẵn</strong> trong Docker Engine.</p>

<p><strong>Khả năng:</strong></p>
<li class="study-li">Deploy containers thay thế khi có lỗi</li>
<li class="study-li">Scale số lượng containers</li>
<li class="study-li">Rolling update &amp; rollback</li>
<li class="study-li">Drain node để maintenance mà không downtime</li>

<h3 class="study-h3" id="docker-swarm-architecture">⭐ Docker Swarm Architecture</h3>

<pre class="study-code"><code>┌─────────────────────────────────────────────────┐
│                  Swarm Cụm (Cluster)                   │
│                                                  │
│  ┌──────────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Manager Node │  │ Worker 1 │  │ Worker 2 │  │
│  │ - Scheduler  │  │          │  │          │  │
│  │ - Discovery  │  │ Tasks    │  │ Tasks    │  │
│  │ - Store (KV) │  │          │  │          │  │
│  └──────────────┘  └──────────┘  └──────────┘  │
│          ↕ APIs over HTTP  ↕                     │
│                Overlay Network                   │
└─────────────────────────────────────────────────┘</code></pre>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Chức năng</th></tr></thead><tbody><tr><td>⭐ <strong>Manager</strong></td><td>Quản lý cluster, chấp nhận lệnh từ client</td></tr>
<tr><td>⭐ <strong>Worker</strong></td><td>Chạy tasks được scheduler phân công</td></tr>
<tr><td><strong>Scheduler</strong></td><td>Phân bổ containers lên nodes theo rules và filters</td></tr>
<tr><td><strong>Discovery Service</strong></td><td>Phát hiện nodes mới</td></tr>
<tr><td><strong>Store</strong></td><td>Lưu trạng thái cluster (key-value DB)</td></tr></tbody></table></div>

<h3 class="study-h3" id="lệnh-docker-swarm-quan-trọng">Lệnh Docker Swarm quan trọng</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lệnh</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">docker swarm init --advertise-addr &lt;IP&gt;</code></td><td>Khởi tạo cluster, node hiện tại thành Manager</td></tr>
<tr><td><code class="study-inline-code">docker swarm join --token &lt;token&gt; &lt;IP&gt;:2377</code></td><td>Node mới join cluster làm Worker</td></tr>
<tr><td><code class="study-inline-code">docker node ls</code></td><td>Liệt kê nodes</td></tr>
<tr><td>⭐ <code class="study-inline-code">docker service create --replicas 5 -p 80:80 --name web nginx</code></td><td>Tạo service</td></tr>
<tr><td><code class="study-inline-code">docker service ls</code></td><td>Liệt kê services</td></tr>
<tr><td><code class="study-inline-code">docker service ps &lt;name&gt;</code></td><td>Xem tasks của service</td></tr>
<tr><td>⭐ <code class="study-inline-code">docker service scale web=10</code></td><td>Scale service</td></tr>
<tr><td><code class="study-inline-code">docker service update --image nginx:1.18 web</code></td><td>Cập nhật image</td></tr>
<tr><td><code class="study-inline-code">docker service update --image &lt;img&gt; --update-parallelism 2 --update-delay 10s web</code></td><td><strong>Rolling update</strong></td></tr>
<tr><td><code class="study-inline-code">docker service update --rollback &lt;name&gt;</code></td><td>Rollback</td></tr>
<tr><td><code class="study-inline-code">docker node update --availability drain &lt;node&gt;</code></td><td>Drain node (maintenance)</td></tr>
<tr><td><code class="study-inline-code">docker node update --availability active &lt;node&gt;</code></td><td>Undrain node</td></tr>
<tr><td><code class="study-inline-code">docker service update --force &lt;name&gt;</code></td><td>Force rebalance workload</td></tr></tbody></table></div>

<h3 class="study-h3" id="ingress-routing-mesh">🔥 Ingress Routing Mesh</h3>

<li class="study-li">Mọi node trong Swarm đều <strong>chấp nhận request</strong> trên published port, <strong>kể cả node không chạy container</strong>.</li>
<li class="study-li">Ingress network có <strong>built-in load balancer (IPVS)</strong> tự động phân phối request đến containers.</li>
<li class="study-li">Cho phép nhiều containers trong cùng host dùng <strong>cùng host port</strong> mà không conflict.</li>

<h3 class="study-h3" id="docker-stack">📌 Docker Stack</h3>

<li class="study-li"><strong>Production-grade Docker Compose</strong> cho Swarm.</li>
<li class="study-li">Cùng cú pháp Compose nhưng thêm section <code class="study-inline-code">deploy</code> (replicas, placement constraints).</li>
<li class="study-li">Stack <strong>KHÔNG hỗ trợ <code class="study-inline-code">build</code></strong> — cần images đã build sẵn.</li>

<pre class="study-code"><code>docker stack deploy -c docker-compose.yml myapp
docker stack ls
docker stack ps myapp
docker stack rm myapp</code></pre>

<h3 class="study-h3" id="persistent-storage-trong-swarm">📌 Persistent Storage trong Swarm</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Quy mô</th><th>Giải pháp</th></tr></thead><tbody><tr><td>Single host</td><td>Named mount, Bind mount</td></tr>
<tr><td><strong>Cụm (Cluster)</strong></td><td>NFS, GlusterFS, Ceph, RexRay, PortWorx</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>Container</strong></td><td>Instance đang chạy của Docker Image</td></tr>
<tr><td>⭐ <strong>Image</strong></td><td>Template read-only để tạo containers</td></tr>
<tr><td>⭐ <strong>Dockerfile</strong></td><td>File chứa build instructions cho Image</td></tr>
<tr><td>⭐ <strong>Docker Compose</strong></td><td>Tool chạy multi-container bằng YAML file</td></tr>
<tr><td>⭐ <strong>Docker Swarm</strong></td><td>Điều phối vùng chứa (Container orchestration) tích hợp trong Docker</td></tr>
<tr><td>⭐ <strong>Bridge Network</strong></td><td>Mạng mặc định, containers có private IP</td></tr>
<tr><td>⭐ <strong>Host Network</strong></td><td>Container dùng trực tiếp mạng host</td></tr>
<tr><td>⭐ <strong>Overlay Network</strong></td><td>Mạng spanning nhiều Docker hosts (Swarm)</td></tr>
<tr><td><strong>Ingress Routing Mesh</strong></td><td>Cơ chế routing cho Swarm services</td></tr>
<tr><td><strong>IPVS</strong></td><td>IP Virtual Server — load balancer trong ingress</td></tr>
<tr><td>⭐ <strong>Docker Hub</strong></td><td>Public Docker registry mặc định</td></tr>
<tr><td><strong>Docker Daemon</strong></td><td>Background process xử lý Docker operations</td></tr>
<tr><td><strong>Copy-on-Write (COW)</strong></td><td>Cơ chế copy file từ read-only layer khi cần sửa</td></tr>
<tr><td><strong>Docker Stack</strong></td><td>Deploy multi-service app lên Swarm</td></tr>
<tr><td><strong>Drain</strong></td><td>Tháo workload khỏi node để maintenance</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="so-sánh-quan-trọng">🔀 So sánh quan trọng</h2>

<h3 class="study-h3" id="docker-compose-vs-docker-stack">⭐ Docker Compose vs Docker Stack</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Docker Compose</th><th>Docker Stack</th></tr></thead><tbody><tr><td>Môi trường</td><td>Development, single host</td><td><strong>Production, Swarm cluster</strong></td></tr>
<tr><td>Hỗ trợ <code class="study-inline-code">build</code></td><td>✅</td><td>❌ (cần pre-built images)</td></tr>
<tr><td>Section <code class="study-inline-code">deploy</code></td><td>❌</td><td>✅ (replicas, constraints)</td></tr>
<tr><td>Lệnh</td><td><code class="study-inline-code">docker-compose up</code></td><td><code class="study-inline-code">docker stack deploy</code></td></tr></tbody></table></div>

<h3 class="study-h3" id="docker-swarm-vs-kubernetes-cơ-bản">⭐ Docker Swarm vs Kubernetes (cơ bản)</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Docker Swarm</th><th>Kubernetes</th></tr></thead><tbody><tr><td>Độ phức tạp</td><td>Đơn giản</td><td>Phức tạp hơn</td></tr>
<tr><td>Tích hợp</td><td>Built-in Docker Engine</td><td>Cần cài riêng</td></tr>
<tr><td>Scaling</td><td>Đơn giản</td><td>Mạnh mẽ hơn</td></tr>
<tr><td>Cộng đồng</td><td>Nhỏ hơn</td><td>Lớn hơn nhiều</td></tr>
<tr><td>Production</td><td>Workload nhỏ-vừa</td><td>Workload lớn</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="lưu-ý-thực-tế">⚠️ Lưu ý thực tế</h2>

<p>1. 🔥 Container <strong>không phải OS đầy đủ</strong> — chỉ chạy 1 process cụ thể.</p>
<p>2. 📌 Default bridge <strong>KHÔNG</strong> hỗ trợ DNS resolution bằng tên container → dùng <strong>user-defined bridge</strong>.</p>
<p>3. 📌 Dữ liệu trong container <strong>bị mất</strong> khi xóa container → luôn dùng <strong>Volumes</strong> cho dữ liệu quan trọng.</p>
<p>4. ⚠️ Trong Swarm, nếu dùng custom image → phải <strong>push lên registry</strong> để các worker nodes pull được.</p>
<p>5. 📌 Docker home directory: <code class="study-inline-code">/var/lib/docker</code> — lưu tất cả images, containers, volumes, networks.</p>
<p>6. 📌 Swarm sau khi undrain node <strong>KHÔNG tự rebalance</strong> → phải dùng <code class="study-inline-code">docker service update --force</code>.</p>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>So sánh VM và Docker Container (ít nhất 5 tiêu chí).</strong></p>
<p>2. ⭐ <strong>Kiến trúc Docker gồm những thành phần nào? Mô tả chức năng từng thành phần.</strong></p>
<p>3. ⭐ <strong>Phân biệt Docker Image và Docker Container.</strong></p>
<p>4. ⭐ <strong>Phân biệt 3 loại Docker Network: Bridge, Host, None.</strong> Giải thích khi nào dùng loại nào.</p>
<p>5. 🔥 <strong>Default bridge và User-defined bridge khác nhau ở điểm nào?</strong> (DNS resolution!)</p>
<p>6. 🔥 <strong>Container Orchestration là gì? Docker Swarm giải quyết vấn đề gì?</strong></p>
<p>7. 🔥 <strong>Thuật toán/cơ chế Docker Swarm dùng là gì?</strong> (Raft consensus cho Manager, IPVS cho load balancing, Ingress routing mesh)</p>
<p>8. 📌 <strong>Docker Compose dùng để làm gì? Cấu trúc file docker-compose.yml.</strong></p>
<p>9. 📌 <strong>Giải thích Ingress Routing Mesh trong Docker Swarm.</strong></p>
<p>10. 📌 <strong>Docker Volume là gì? Phân biệt Named Volume và Bind Mount.</strong></p>
<p>11. 📌 <strong>Dockerfile gồm những chỉ thị nào? Phân biệt CMD và ENTRYPOINT.</strong></p>
<p>12. <strong>Phân biệt Docker Compose và Docker Stack.</strong></p>
<p>13. <strong>Overlay network dùng khi nào và tại sao cần?</strong></p>
<p>14. <strong>Làm sao drain node để maintenance mà không downtime?</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] Monolithic → Microservices → Containers (tiến trình)</li>
<li class="study-li">[ ] Hypervisor Type 1 vs Type 2</li>
<li class="study-li">[ ] VM vs Container (5+ tiêu chí)</li>
<li class="study-li">[ ] Docker Architecture: Client, Daemon, Registry</li>
<li class="study-li">[ ] Docker Image (read-only) vs Container (running instance)</li>
<li class="study-li">[ ] Copy-on-Write mechanism</li>
<li class="study-li">[ ] Docker commands: run, ps, stop, rm, exec, logs, build, push, pull</li>
<li class="study-li">[ ] Port mapping: <code class="study-inline-code">-p host:container</code></li>
<li class="study-li">[ ] Dockerfile directives: FROM, RUN, CMD, COPY, EXPOSE, WORKDIR</li>
<li class="study-li">[ ] 4 loại Network: Bridge, Host, None, Overlay</li>
<li class="study-li">[ ] Default Bridge vs User-defined Bridge (DNS!)</li>
<li class="study-li">[ ] Docker Volumes: Named vs Bind</li>
<li class="study-li">[ ] Docker Compose: cấu trúc YAML, lệnh up/down</li>
<li class="study-li">[ ] Docker Swarm: Manager, Worker, Scheduler</li>
<li class="study-li">[ ] Swarm commands: init, join, service create/scale/update</li>
<li class="study-li">[ ] Ingress Routing Mesh + IPVS load balancer</li>
<li class="study-li">[ ] Docker Stack vs Docker Compose</li>
<li class="study-li">[ ] Swarm persistent storage: NFS, GlusterFS</li>
`
  },
  "kubernetes": {
    title: "Kubernetes",
    icon: "☸️",
    fileName: "04_Kubernetes.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ Container Orchestration là gì?","id":"container-orchestration-là-gì"},{"level":3,"title":"⭐ Kubernetes là gì?","id":"kubernetes-là-gì"},{"level":3,"title":"📌 Kubernetes Distributions","id":"kubernetes-distributions"},{"level":2,"title":"🏗️ Kiến trúc Kubernetes","id":"kiến-trúc-kubernetes"},{"level":3,"title":"⭐ Tổng quan Cụm (Cluster)","id":"tổng-quan-cụm-cluster"},{"level":3,"title":"⭐ Thành phần Master Node","id":"thành-phần-master-node"},{"level":3,"title":"⭐ Thành phần Worker Node","id":"thành-phần-worker-node"},{"level":3,"title":"⭐ Kubectl","id":"kubectl"},{"level":2,"title":"📦 Kubernetes Objects","id":"kubernetes-objects"},{"level":3,"title":"⭐ Pod","id":"pod"},{"level":3,"title":"⭐ Imperative vs Declarative","id":"imperative-vs-declarative"},{"level":3,"title":"⭐ Manifest File (YAML)","id":"manifest-file-yaml"},{"level":3,"title":"⭐ Labels & Selectors","id":"labels-selectors"},{"level":3,"title":"⭐ ReplicaSet","id":"replicaset"},{"level":3,"title":"🔥 Deployment","id":"deployment"},{"level":3,"title":"⭐ Deployment Strategies","id":"deployment-strategies"},{"level":3,"title":"⭐ Namespace","id":"namespace"},{"level":2,"title":"🌐 Kubernetes Services","id":"kubernetes-services"},{"level":3,"title":"⭐ Service là gì?","id":"service-là-gì"},{"level":3,"title":"⭐ 3 loại Service","id":"3-loại-service"},{"level":3,"title":"⭐ Cụm (Cluster)IP (chi tiết)","id":"cụm-clusterip-chi-tiết"},{"level":3,"title":"⭐ NodePort (chi tiết)","id":"nodeport-chi-tiết"},{"level":3,"title":"⭐ LoadBalancer","id":"loadbalancer"},{"level":3,"title":"📌 Kube-proxy vs Port Forwarding","id":"kubeproxy-vs-port-forwarding"},{"level":2,"title":"🚪 Ingress","id":"ingress"},{"level":3,"title":"⭐ Tại sao cần Ingress?","id":"tại-sao-cần-ingress"},{"level":3,"title":"⭐ Ingress = Ingress Controller + Ingress Rules","id":"ingress-ingress-controller-ingress-rules"},{"level":3,"title":"2 kiểu routing:","id":"2-kiểu-routing"},{"level":2,"title":"💾 Kubernetes Volumes","id":"kubernetes-volumes"},{"level":3,"title":"⭐ Tại sao cần Volumes?","id":"tại-sao-cần-volumes"},{"level":3,"title":"Các loại Volume","id":"các-loại-volume"},{"level":3,"title":"⭐ PV và PVC","id":"pv-và-pvc"},{"level":2,"title":"📅 Scheduling","id":"scheduling"},{"level":3,"title":"Các cơ chế scheduling","id":"các-cơ-chế-scheduling"},{"level":3,"title":"⭐ Taints & Tolerations","id":"taints-tolerations"},{"level":2,"title":"🔀 So sánh quan trọng","id":"so-sánh-quan-trọng"},{"level":3,"title":"⭐ Docker Swarm vs Kubernetes","id":"docker-swarm-vs-kubernetes"},{"level":3,"title":"⭐ Pod vs ReplicaSet vs Deployment","id":"pod-vs-replicaset-vs-deployment"},{"level":3,"title":"⭐ Cụm (Cluster)IP vs NodePort vs LoadBalancer","id":"cụm-clusterip-vs-nodeport-vs-loadbalancer"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"⚠️ Lưu ý thực tế","id":"lưu-ý-thực-tế"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="04-kubernetes-k8s-điều-phối-container">04 - Kubernetes (K8s) – Điều phối Container</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "Introduction to Kubernetes" – Vikram (kunchalavikram1427)</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>Container Orchestration</strong> là gì và tại sao cần.</li>
<li class="study-li">Nắm vững <strong>kiến trúc Kubernetes</strong>: Master Node, Worker Node và các thành phần.</li>
<li class="study-li">Phân biệt và sử dụng các K8s objects: <strong>Pod, ReplicaSet, Deployment, Service, Namespace, Volume, Ingress</strong>.</li>
<li class="study-li">Hiểu 3 loại Service: <strong>Cụm (Cluster)IP, NodePort, LoadBalancer</strong> và khi nào dùng.</li>
<li class="study-li">Nắm cơ chế <strong>Scheduling</strong>: nodeName, nodeSelector, nodeAffinity, Taints/Tolerations.</li>
<li class="study-li">So sánh Docker Swarm vs Kubernetes.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="container-orchestration-là-gì">⭐ Container Orchestration là gì?</h3>

<p>Tự động hóa toàn bộ vòng đời containers trong cluster:</p>
<li class="study-li">Provisioning &amp; Deployment</li>
<li class="study-li"><strong>Scaling</strong> lên/xuống</li>
<li class="study-li">Load balancing &amp; Khám phá dịch vụ (Service discovery)</li>
<li class="study-li">Health monitoring</li>
<li class="study-li">Di chuyển container khi node gặp sự cố</li>
<li class="study-li">Phân bổ tài nguyên</li>

<h3 class="study-h3" id="kubernetes-là-gì">⭐ Kubernetes là gì?</h3>

<li class="study-li">Viết tắt: <strong>K8s</strong> (K + 8 ký tự + s)</li>
<li class="study-li">Open-source Container Management tool, phát triển bởi <strong>Google</strong>, hiện thuộc <strong>CNCF</strong></li>
<li class="study-li">Viết bằng <strong>Golang</strong></li>
<li class="study-li">Cung cấp: container runtime, orchestration, self-healing, service discovery, load balancing, auto-scaling</li>

<h3 class="study-h3" id="kubernetes-distributions">📌 Kubernetes Distributions</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>Cloud Managed</strong></td><td>EKS (AWS), AKS (Azure), GKE (Google)</td></tr>
<tr><td><strong>Self Managed</strong></td><td>OpenShift (RedHat), Docker Enterprise</td></tr>
<tr><td><strong>Local Dev/Test</strong></td><td>Minikube, MicroK8s</td></tr>
<tr><td><strong>Vanilla</strong></td><td>Kubeadm (bare-metal)</td></tr>
<tr><td><strong>Lightweight</strong></td><td>K3s (Rancher) — cho Edge devices</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="kiến-trúc-kubernetes">🏗️ Kiến trúc Kubernetes</h2>

<h3 class="study-h3" id="tổng-quan-cụm-cluster">⭐ Tổng quan Cụm (Cluster)</h3>

<div class="mermaid">graph TD
    subgraph "MASTER NODE"
        API[API Server]
        ETCD[(ETCD)]
        SCHED[Scheduler]
        CTRL[Controller Manager]
    end
    
    subgraph "WORKER NODE 1"
        K1[Kubelet]
        KP1[Kube-proxy]
        D1[Container Runtime]
        P1((Pods))
        K1 -.- KP1 -.- D1 -.- P1
    end
    
    subgraph "WORKER NODE 2"
        K2[Kubelet]
        KP2[Kube-proxy]
        D2[Container Runtime]
        P2((Pods))
        K2 -.- KP2 -.- D2 -.- P2
    end
    
    CLI>kubectl CLI] -->|API Call| API
    API --- ETCD
    API --- SCHED
    API --- CTRL
    
    API == Điều khiển ==> K1
    API == Điều khiển ==> K2
    
    classDef master fill:#ffebee,stroke:#ff5252,stroke-width:2px;
    classDef worker fill:#e8f5e9,stroke:#4caf50,stroke-width:2px;
    class API,ETCD,SCHED,CTRL master;
    class K1,KP1,D1,P1,K2,KP2,D2,P2 worker;</div>

<h3 class="study-h3" id="thành-phần-master-node">⭐ Thành phần Master Node</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <strong>API Server</strong></td><td>Điểm truy cập chính vào cluster. Xác nhận + thực thi REST commands. Cầu nối giao tiếp giữa tất cả thành phần</td></tr>
<tr><td>🔥 <strong>ETCD</strong></td><td>Key-value store phân tán, lưu <strong>toàn bộ trạng thái</strong> cluster. Distributed, đảm bảo không conflict giữa các Masters</td></tr>
<tr><td>🔥 <strong>Scheduler</strong></td><td>Phân bổ Pods lên các Nodes phù hợp (dựa trên resources, constraints)</td></tr>
<tr><td>🔥 <strong>Controller Manager</strong></td><td>"Bộ não" điều phối — theo dõi và phản hồi khi nodes/pods/endpoints gặp sự cố. Đảm bảo desired state = actual state</td></tr></tbody></table></div>

<h3 class="study-h3" id="thành-phần-worker-node">⭐ Thành phần Worker Node</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <strong>Kubelet</strong></td><td>Agent trên mỗi Worker, giao tiếp với Master, quản lý vòng đời Pods trên node đó, báo cáo health</td></tr>
<tr><td>🔥 <strong>Kube-proxy</strong></td><td>Đảm bảo network traffic được route đúng đến các services (internal + external). Dựa trên network policies</td></tr>
<tr><td><strong>Container Runtime</strong></td><td>Docker/containerd — chạy containers thực tế</td></tr></tbody></table></div>

<h3 class="study-h3" id="kubectl">⭐ Kubectl</h3>

<li class="study-li">Command-line tool tương tác với K8s cluster</li>
<li class="study-li">Giao tiếp qua API Server</li>

<pre class="study-code"><code>kubectl version              # Xem phiên bản
kubectl cluster-info         # Thông tin cluster
kubectl get nodes -o wide    # Liệt kê nodes</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="kubernetes-objects">📦 Kubernetes Objects</h2>

<h3 class="study-h3" id="pod">⭐ Pod</h3>

<li class="study-li">Đơn vị <strong>nhỏ nhất</strong> có thể deploy trong K8s</li>
<li class="study-li">K8s KHÔNG chạy container trực tiếp, mà bọc trong <strong>Pod</strong></li>
<li class="study-li">Mỗi Pod có <strong>IP riêng</strong> trong cluster</li>
<li class="study-li">Các containers trong cùng Pod <strong>chia sẻ storage + network</strong>, giao tiếp qua <code class="study-inline-code">localhost</code></li>
<li class="study-li">📌 <strong>Khuyến nghị: 1 container per Pod</strong> (multi-container pod rất hiếm)</li>
<li class="study-li">Pods là <strong>ephemeral</strong> — có thể bị hủy và tạo lại bất kỳ lúc nào</li>

<h3 class="study-h3" id="imperative-vs-declarative">⭐ Imperative vs Declarative</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Cách</th><th>Mô tả</th><th>Dùng khi</th></tr></thead><tbody><tr><td><strong>Imperative</strong></td><td>Chạy lệnh trực tiếp: <code class="study-inline-code">kubectl run</code>, <code class="study-inline-code">kubectl create</code></td><td>Testing, thử nghiệm</td></tr>
<tr><td><strong>Declarative</strong></td><td>Viết YAML file, dùng <code class="study-inline-code">kubectl apply -f</code></td><td>⭐ <strong>Production</strong></td></tr></tbody></table></div>

<h3 class="study-h3" id="manifest-file-yaml">⭐ Manifest File (YAML)</h3>

<p>Cấu trúc cơ bản:</p>
<pre class="study-code"><code>apiVersion: v1          # Phiên bản API
kind: Pod               # Loại object (Pod, Deployment, Service...)
metadata:               # Thông tin nhận dạng
  name: nginx-pod
  labels:
    app: webapp
spec:                   # Cấu hình mong muốn
  containers:
  - name: nginx-container
    image: nginx
    ports:
    - containerPort: 80</code></pre>

<h3 class="study-h3" id="labels-amp-selectors">⭐ Labels &amp; Selectors</h3>

<li class="study-li"><strong>Labels</strong>: key/value gắn vào objects (pods, services, nodes) để phân nhóm logic</li>
<li class="study-li"><strong>Selectors</strong>: lọc objects dựa trên labels</li>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại Selector</th><th>Operators</th><th>Dùng bởi</th></tr></thead><tbody><tr><td><strong>Equality-based</strong></td><td><code class="study-inline-code">=</code>, <code class="study-inline-code">==</code>, <code class="study-inline-code">!=</code></td><td>ReplicationController, Services</td></tr>
<tr><td><strong>Set-based</strong></td><td><code class="study-inline-code">in</code>, <code class="study-inline-code">notin</code>, <code class="study-inline-code">exists</code></td><td><strong>ReplicaSets, Deployments</strong></td></tr></tbody></table></div>

<pre class="study-code"><code>kubectl get pods -l environment=production
kubectl get pods -l 'environment in (production, qa)'</code></pre>

<h3 class="study-h3" id="replicaset">⭐ ReplicaSet</h3>

<li class="study-li">Đảm bảo <strong>đúng số lượng</strong> Pod replicas luôn chạy</li>
<li class="study-li">Tự động thay thế Pods bị lỗi</li>
<li class="study-li">Dùng <strong>set-based selectors</strong> (khác ReplicationController dùng equality-based)</li>
<li class="study-li">⚠️ ReplicationController đã <strong>deprecated</strong>, thay bằng ReplicaSet</li>

<h3 class="study-h3" id="deployment">🔥 Deployment</h3>

<li class="study-li"><strong>Cách được khuyến nghị</strong> để deploy Pods + ReplicaSets</li>
<li class="study-li">Cung cấp <strong>declarative updates</strong>: mô tả desired state, Controller tự đưa về state đó</li>
<li class="study-li">Tính năng chính:</li>
<li class="study-li-nested">Deploy ReplicaSet</li>
<li class="study-li-nested"><strong>Cập nhật cuốn chiếu (Rolling updates)</strong> (mặc định)</li>
<li class="study-li-nested"><strong>Rollback</strong> đến version cũ</li>
<li class="study-li-nested"><strong>Scale</strong> deployment</li>
<li class="study-li-nested">Pause/Resume deployment</li>

<h3 class="study-h3" id="deployment-strategies">⭐ Deployment Strategies</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Strategy</th><th>Mô tả</th><th>Downtime</th></tr></thead><tbody><tr><td><strong>Recreate</strong></td><td>Hủy toàn bộ old → deploy new</td><td>✅ Có downtime</td></tr>
<tr><td>⭐ <strong>RollingUpdate</strong> (mặc định)</td><td>Thay dần từng pod, đảm bảo luôn có pod chạy</td><td>❌ Không downtime</td></tr>
<tr><td><strong>Blue/Green</strong></td><td>Deploy version mới song song, chuyển traffic</td><td>❌ Không downtime</td></tr></tbody></table></div>

<p><strong>RollingUpdate parameters:</strong></p>
<li class="study-li"><code class="study-inline-code">maxUnavailable</code>: Tối đa bao nhiêu pod không khả dụng (mặc định 25%)</li>
<li class="study-li"><code class="study-inline-code">maxSurge</code>: Tối đa tạo thêm bao nhiêu pod mới (mặc định 25%)</li>

<pre class="study-code"><code>kubectl rollout status deployment &lt;name&gt;      # Xem tiến trình
kubectl rollout history deployment &lt;name&gt;     # Xem lịch sử
kubectl rollout undo deployment &lt;name&gt;        # Rollback
kubectl rollout undo deployment &lt;name&gt; --to-revision=1  # Rollback đến version cụ thể</code></pre>

<h3 class="study-h3" id="namespace">⭐ Namespace</h3>

<li class="study-li">Phân chia 1 cluster thành <strong>nhiều virtual clusters</strong></li>
<li class="study-li">Tên resource unique <strong>trong namespace</strong>, không cần unique across namespaces</li>
<li class="study-li">3 namespace mặc định:</li>


<div class="table-container"><table class="study-table"><thead><tr><th>Namespace</th><th>Mục đích</th></tr></thead><tbody><tr><td><code class="study-inline-code">default</code></td><td>Mặc định cho user resources</td></tr>
<tr><td><code class="study-inline-code">kube-system</code></td><td>Cho K8s system/control plane objects</td></tr>
<tr><td><code class="study-inline-code">kube-public</code></td><td>Resources publicly readable (ConfigMaps, Secrets)</td></tr></tbody></table></div>

<pre class="study-code"><code>kubectl create ns dev
kubectl run nginx --image=nginx -n dev
kubectl get pods -n dev</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="kubernetes-services">🌐 Kubernetes Services</h2>

<h3 class="study-h3" id="service-là-gì">⭐ Service là gì?</h3>

<li class="study-li">Kết nối logic các Pods across cluster, cung cấp <strong>stable endpoint</strong> (IP/DNS)</li>
<li class="study-li">Pods có IP thay đổi khi bị tạo lại → Service giải quyết bằng <strong>stable virtual IP</strong></li>
<li class="study-li">Service trỏ đến Pods qua <strong>Labels</strong> (KHÔNG qua Deployments/ReplicaSets)</li>
<li class="study-li">3 loại: <strong>Cụm (Cluster)IP, NodePort, LoadBalancer</strong></li>

<h3 class="study-h3" id="3-loại-service">⭐ 3 loại Service</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Service Type</th><th>Truy cập từ</th><th>Port</th><th>Use case</th></tr></thead><tbody><tr><td>🔥 <strong>Cụm (Cluster)IP</strong> (mặc định)</td><td>Chỉ <strong>trong cluster</strong></td><td>Service IP</td><td>Backend-to-backend communication</td></tr>
<tr><td>🔥 <strong>NodePort</strong></td><td><strong>Bên ngoài</strong> qua <code class="study-inline-code">&lt;NodeIP&gt;:&lt;NodePort&gt;</code></td><td>30000–32767</td><td>Expose frontend ra ngoài</td></tr>
<tr><td>🔥 <strong>LoadBalancer</strong></td><td><strong>Internet</strong> qua Public IP</td><td>Cloud LB port</td><td>Production trên Cloud</td></tr></tbody></table></div>

<h3 class="study-h3" id="cụm-clusterip-chi-tiết">⭐ Cụm (Cluster)IP (chi tiết)</h3>

<li class="study-li">Mặc định, chỉ truy cập internal</li>
<li class="study-li">Mỗi service có <strong>unique Cụm (Cluster)IP</strong> trong cluster</li>
<li class="study-li">Pods giao tiếp qua <strong>service name</strong> (DNS) hoặc service IP</li>

<pre class="study-code"><code>apiVersion: v1
kind: Service
metadata:
  name: backend-service
spec:
  type: Cụm (Cluster)IP
  ports:
  - port: 80           # Service port
    targetPort: 80      # Container port
  selector:
    app: nginx-backend  # Match pods with this label</code></pre>

<h3 class="study-h3" id="nodeport-chi-tiết">⭐ NodePort (chi tiết)</h3>

<li class="study-li">Mở 1 port cụ thể trên <strong>TẤT CẢ nodes</strong> trong cluster</li>
<li class="study-li">Build trên Cụm (Cluster)IP (tạo Cụm (Cluster)IP + expose thêm NodePort)</li>
<li class="study-li">Truy cập: <code class="study-inline-code">http://&lt;any-node-IP&gt;:&lt;nodePort&gt;</code></li>

<pre class="study-code"><code>spec:
  type: NodePort
  ports:
  - port: 80            # Service port (internal)
    targetPort: 80       # Container port
    nodePort: 30001      # External port (30000-32767)</code></pre>

<h3 class="study-h3" id="loadbalancer">⭐ LoadBalancer</h3>

<li class="study-li">Tự động tạo Cloud Bộ cân bằng tải (Load Balancer) (trên GKE/EKS/AKS) → cấp <strong>Public IP</strong></li>
<li class="study-li">Trên bare-metal → <strong>không hoạt động</strong> (dùng MetalLB thay thế)</li>
<li class="study-li">⚠️ Hạn chế: Mỗi service = 1 public IP = <strong>tốn kém</strong></li>

<h3 class="study-h3" id="kubeproxy-vs-port-forwarding">📌 Kube-proxy vs Port Forwarding</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Kube-proxy</th><th>Port Forwarding</th></tr></thead><tbody><tr><td><strong>Phạm vi</strong></td><td>Cụm (Cluster)-wide, chạy trên mọi node</td><td>Chỉ trên local machine</td></tr>
<tr><td><strong>Mục đích</strong></td><td>Route traffic đến services theo network policies</td><td>Debug/test tạm thời</td></tr>
<tr><td><strong>Cách dùng</strong></td><td>Tự động, không cần tương tác</td><td><code class="study-inline-code">kubectl port-forward pod/name 8080:80</code></td></tr>
<tr><td><strong>Production</strong></td><td>✅ Có</td><td>❌ Không</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="ingress">🚪 Ingress</h2>

<h3 class="study-h3" id="tại-sao-cần-ingress">⭐ Tại sao cần Ingress?</h3>

<li class="study-li">LoadBalancer tạo 1 public IP cho mỗi service → <strong>tốn kém, khó quản lý</strong></li>
<li class="study-li">Ingress cho phép <strong>1 IP duy nhất</strong> route đến nhiều services dựa trên URL path/host</li>

<h3 class="study-h3" id="ingress-ingress-controller-ingress-rules">⭐ Ingress = Ingress Controller + Ingress Rules</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Ingress Controller</strong></td><td>Reverse proxy thực tế (Nginx, Traefik, HAProxy). Phải deploy riêng</td></tr>
<tr><td><strong>Ingress Rules</strong></td><td>YAML file định nghĩa routing rules (host-based, path-based)</td></tr></tbody></table></div>

<h3 class="study-h3" id="2-kiểu-routing">2 kiểu routing:</h3>

<pre class="study-code"><code># Path-based routing
rules:
- host:
  http:
    paths:
    - path: /nginx
      backend:
        serviceName: nginx-service
        servicePort: 80
    - path: /flask
      backend:
        serviceName: flask-service
        servicePort: 80

# Host-based routing
rules:
- host: app1.example.com
  http:
    paths:
    - backend:
        serviceName: app1-service
        servicePort: 80
- host: app2.example.com
  http:
    paths:
    - backend:
        serviceName: app2-service
        servicePort: 80</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="kubernetes-volumes">💾 Kubernetes Volumes</h2>

<h3 class="study-h3" id="tại-sao-cần-volumes">⭐ Tại sao cần Volumes?</h3>

<p>Containers là ephemeral → dữ liệu mất khi pod bị xóa. Volumes persist data.</p>

<h3 class="study-h3" id="các-loại-volume">Các loại Volume</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Phạm vi</th><th>Đặc điểm</th></tr></thead><tbody><tr><td><strong>emptyDir</strong></td><td>Pod lifetime</td><td>Tạo khi Pod gán vào Node, xóa khi Pod bị xóa. Dùng cho cache/temp</td></tr>
<tr><td><strong>hostPath</strong></td><td>Node filesystem</td><td>Mount thư mục từ Node vào Pod. ⚠️ Không sync across nodes</td></tr>
<tr><td>⭐ <strong>PersistentVolume (PV)</strong></td><td>Cụm (Cluster)-wide</td><td>Admin tạo, cluster resource, backed bởi NFS/Cloud/Ceph</td></tr>
<tr><td>⭐ <strong>PersistentVolumeClaim (PVC)</strong></td><td>Namespace</td><td>User claim PV để sử dụng</td></tr>
<tr><td>Cloud volumes</td><td>Cloud provider</td><td>awsElasticBlockStore, gcePersistentDisk, azureDisk</td></tr></tbody></table></div>

<h3 class="study-h3" id="pv-và-pvc">⭐ PV và PVC</h3>

<li class="study-li"><strong>PV</strong>: Cụm (Cluster) admin tạo pool storage → cluster-wide resource</li>
<li class="study-li"><strong>PVC</strong>: User request storage với specs (size, speed) → K8s tự bind PV phù hợp</li>
<li class="study-li">User KHÔNG cần biết underlying provisioning</li>

<hr class="study-hr">

<h2 class="study-h2" id="scheduling">📅 Scheduling</h2>

<h3 class="study-h3" id="các-cơ-chế-scheduling">Các cơ chế scheduling</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Cơ chế</th><th>Mô tả</th><th>Tính chất</th></tr></thead><tbody><tr><td><strong>nodeName</strong></td><td>Gán trực tiếp tên node vào PodSpec</td><td>Cứng, ít dùng</td></tr>
<tr><td>⭐ <strong>nodeSelector</strong></td><td>Dùng labels để chọn node</td><td>Cứng (hard preference)</td></tr>
<tr><td>⭐ <strong>nodeAffinity</strong></td><td>Như nodeSelector nhưng linh hoạt hơn</td><td>Hỗ trợ soft preference</td></tr>
<tr><td>⭐ <strong>Taints &amp; Tolerations</strong></td><td>Ngăn pods chạy trên nodes không phù hợp</td><td>Node đẩy, Pod chịu đựng</td></tr></tbody></table></div>

<h3 class="study-h3" id="taints-amp-tolerations">⭐ Taints &amp; Tolerations</h3>

<li class="study-li"><strong>Taint</strong> = gán cho Node (như khóa 🔒)</li>
<li class="study-li"><strong>Toleration</strong> = gán cho Pod (như chìa khóa 🔑)</li>
<li class="study-li">Pod phải <strong>tolerate</strong> taint của Node mới được schedule lên đó</li>

<p>3 taint effects:</p>


<div class="table-container"><table class="study-table"><thead><tr><th>Effect</th><th>Hành vi</th></tr></thead><tbody><tr><td><code class="study-inline-code">NoSchedule</code></td><td>Pod không có toleration → KHÔNG schedule</td></tr>
<tr><td><code class="study-inline-code">PreferNoSchedule</code></td><td>Cố gắng tránh, nhưng vẫn có thể schedule</td></tr>
<tr><td><code class="study-inline-code">NoExecute</code></td><td>Evict pods đang chạy + không schedule mới</td></tr></tbody></table></div>

<p>📌 <strong>Master node mặc định bị taint</strong> → không deploy workload pods lên Master.</p>

<pre class="study-code"><code># Taint node
kubectl taint nodes worker01 env=stag:NoSchedule
# Toleration trong Pod spec
tolerations:
- key: "env"
  operator: "Equal"
  value: "stag"
  effect: "NoSchedule"</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="so-sánh-quan-trọng">🔀 So sánh quan trọng</h2>

<h3 class="study-h3" id="docker-swarm-vs-kubernetes">⭐ Docker Swarm vs Kubernetes</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Kubernetes</th><th>Docker Swarm</th></tr></thead><tbody><tr><td>Cài đặt</td><td>Phức tạp, cluster mạnh</td><td>Đơn giản, cluster yếu hơn</td></tr>
<tr><td>GUI</td><td>K8s Dashboard</td><td>Không có GUI</td></tr>
<tr><td>⭐ <strong>Auto-scaling</strong></td><td>✅ Có</td><td>❌ Không</td></tr>
<tr><td>Rolling Updates</td><td>✅ + auto rollback</td><td>✅ nhưng không auto rollback</td></tr>
<tr><td>Data Volumes</td><td>Chia sẻ trong cùng Pod</td><td>Chia sẻ với bất kỳ container</td></tr>
<tr><td>Logging/Monitoring</td><td>Built-in tools</td><td>Cần 3rd party (ELK)</td></tr>
<tr><td>Scale speed</td><td>Nhanh</td><td>Nhanh hơn 5x</td></tr></tbody></table></div>

<h3 class="study-h3" id="pod-vs-replicaset-vs-deployment">⭐ Pod vs ReplicaSet vs Deployment</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Object</th><th>Mô tả</th><th>Quản lý bởi</th></tr></thead><tbody><tr><td><strong>Pod</strong></td><td>1 instance container</td><td>Trực tiếp hoặc ReplicaSet</td></tr>
<tr><td><strong>ReplicaSet</strong></td><td>Đảm bảo N pods luôn chạy</td><td>Deployment</td></tr>
<tr><td><strong>Deployment</strong></td><td>Quản lý ReplicaSet + rolling update + rollback</td><td>User (khuyến nghị)</td></tr></tbody></table></div>

<h3 class="study-h3" id="cụm-clusterip-vs-nodeport-vs-loadbalancer">⭐ Cụm (Cluster)IP vs NodePort vs LoadBalancer</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Cụm (Cluster)IP</th><th>NodePort</th><th>LoadBalancer</th></tr></thead><tbody><tr><td>Truy cập</td><td>Internal only</td><td>Node IP:Port</td><td>Public IP</td></tr>
<tr><td>Port range</td><td>Bất kỳ</td><td>30000-32767</td><td>Cloud LB</td></tr>
<tr><td>Tốn kém</td><td>Không</td><td>Không</td><td>⚠️ Mỗi service 1 IP</td></tr>
<tr><td>Production</td><td>Backend</td><td>Dev/Test</td><td>✅ Cloud production</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>Pod</strong></td><td>Đơn vị nhỏ nhất, bọc 1+ containers</td></tr>
<tr><td>⭐ <strong>ReplicaSet</strong></td><td>Đảm bảo số lượng Pod replicas</td></tr>
<tr><td>⭐ <strong>Deployment</strong></td><td>Quản lý ReplicaSet + update strategies</td></tr>
<tr><td>⭐ <strong>Service</strong></td><td>Stable endpoint cho Pods (Cụm (Cluster)IP/NodePort/LB)</td></tr>
<tr><td>⭐ <strong>Namespace</strong></td><td>Virtual cluster trong 1 physical cluster</td></tr>
<tr><td>⭐ <strong>Ingress</strong></td><td>L7 routing (URL-based) vào cluster, 1 IP cho nhiều services</td></tr>
<tr><td><strong>ETCD</strong></td><td>Distributed key-value store</td></tr>
<tr><td><strong>Kubelet</strong></td><td>Agent trên Worker node</td></tr>
<tr><td><strong>Kube-proxy</strong></td><td>Network routing trên mỗi node</td></tr>
<tr><td><strong>Manifest</strong></td><td>YAML file mô tả K8s object</td></tr>
<tr><td>⭐ <strong>Rolling Update</strong></td><td>Update từng pod, không downtime</td></tr>
<tr><td><strong>Taint</strong></td><td>"Khóa" trên Node ngăn Pod chạy</td></tr>
<tr><td><strong>Toleration</strong></td><td>"Chìa khóa" trên Pod cho phép chạy trên tainted Node</td></tr>
<tr><td><strong>PV/PVC</strong></td><td>PersistentVolume / PersistentVolumeClaim</td></tr>
<tr><td><strong>nodeSelector</strong></td><td>Chọn node dựa trên labels</td></tr>
<tr><td><strong>nodeAffinity</strong></td><td>nodeSelector nâng cao</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="lưu-ý-thực-tế">⚠️ Lưu ý thực tế</h2>

<p>1. 🔥 <strong>Pods KHÔNG phải tạo trực tiếp</strong> — luôn dùng <strong>Deployment</strong> trong production.</p>
<p>2. 📌 Khuyến nghị <strong>1 container per Pod</strong>. Multi-container pods chỉ cho initContainers hoặc sidecar patterns.</p>
<p>3. ⚠️ Master node <strong>mặc định bị taint</strong> → không deploy workload pods trừ khi remove taint.</p>
<p>4. 📌 <strong>Service trỏ Pods qua Labels</strong> — không qua Deployment hay ReplicaSet.</p>
<p>5. 📌 LoadBalancer service trên <strong>bare-metal không hoạt động</strong> → dùng MetalLB.</p>
<p>6. 📌 <code class="study-inline-code">kubectl apply</code> cho phép <strong>update lại</strong> manifest đã deploy. <code class="study-inline-code">kubectl create</code> chỉ tạo mới.</p>
<p>7. 📌 Dùng <code class="study-inline-code">--dry-run=client -o yaml</code> để generate YAML template nhanh từ imperative command.</p>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>Kiến trúc K8s gồm những thành phần nào? Mô tả chức năng từng thành phần (ETCD, API Server, Scheduler, Controller, Kubelet, Kube-proxy).</strong></p>
<p>2. ⭐ <strong>Phân biệt Cụm (Cluster)IP, NodePort, LoadBalancer. Khi nào dùng loại nào?</strong></p>
<p>3. ⭐ <strong>Deployment là gì? Deployment khác ReplicaSet ở điểm nào?</strong></p>
<p>4. 🔥 <strong>Kube-proxy và Port Forwarding khác nhau ở đâu?</strong></p>
<p>5. 🔥 <strong>Rolling Update hoạt động như thế nào? maxUnavailable và maxSurge là gì?</strong></p>
<p>6. 🔥 <strong>Giải thích quy trình behind-the-scene khi chạy <code class="study-inline-code">kubectl run nginx --replicas=3</code></strong> (API Server → ETCD → Controller → ReplicaSet → Scheduler → Kubelet → Docker)</p>
<p>7. 📌 <strong>Pod là gì? Tại sao K8s không chạy container trực tiếp mà phải dùng Pod?</strong></p>
<p>8. 📌 <strong>Ingress giải quyết vấn đề gì của LoadBalancer? Ingress Controller và Ingress Rules là gì?</strong></p>
<p>9. 📌 <strong>Labels và Selectors hoạt động như thế nào?</strong></p>
<p>10. 📌 <strong>Taints và Tolerations là gì? Nêu 3 taint effects.</strong></p>
<p>11. 📌 <strong>PersistentVolume và PersistentVolumeClaim khác nhau ở điểm nào?</strong></p>
<p>12. 📌 <strong>Namespace dùng để làm gì? Nêu 3 namespace mặc định.</strong></p>
<p>13. <strong>So sánh Docker Swarm và Kubernetes.</strong></p>
<p>14. <strong>Phân biệt Imperative và Declarative trong K8s.</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] Kiến trúc: Master (API Server, ETCD, Scheduler, Controller) + Worker (Kubelet, Kube-proxy, Docker)</li>
<li class="study-li">[ ] Pod = đơn vị nhỏ nhất, 1 container/pod khuyến nghị</li>
<li class="study-li">[ ] ReplicaSet đảm bảo replicas, Deployment quản lý ReplicaSet</li>
<li class="study-li">[ ] Deployment strategies: Recreate, RollingUpdate, Blue/Green</li>
<li class="study-li">[ ] Rolling update: maxUnavailable, maxSurge (mặc định 25%)</li>
<li class="study-li">[ ] 3 Service types: Cụm (Cluster)IP (internal), NodePort (30000-32767), LoadBalancer (Cloud)</li>
<li class="study-li">[ ] Service trỏ Pods qua Labels, KHÔNG qua Deployment</li>
<li class="study-li">[ ] Kube-proxy vs Port Forwarding</li>
<li class="study-li">[ ] Ingress = 1 IP cho nhiều services (path-based + host-based routing)</li>
<li class="study-li">[ ] Namespace: default, kube-system, kube-public</li>
<li class="study-li">[ ] Volumes: emptyDir, hostPath, PV/PVC</li>
<li class="study-li">[ ] Scheduling: nodeName, nodeSelector, nodeAffinity, Taints/Tolerations</li>
<li class="study-li">[ ] Taint effects: NoSchedule, PreferNoSchedule, NoExecute</li>
<li class="study-li">[ ] Master node mặc định bị taint</li>
<li class="study-li">[ ] Imperative (kubectl run) vs Declarative (kubectl apply -f YAML)</li>
<li class="study-li">[ ] Manifest YAML: apiVersion, kind, metadata, spec</li>
<li class="study-li">[ ] Labels (key/value) + Selectors (equality-based, set-based)</li>
<li class="study-li">[ ] Swarm vs K8s (auto-scaling, rollback, GUI, monitoring)</li>
`
  },
  "jenkins": {
    title: "Jenkins CI/CD",
    icon: "🔧",
    fileName: "05_Jenkins_CICD.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ Jenkins là gì?","id":"jenkins-là-gì"},{"level":3,"title":"⭐ CI/CD là gì?","id":"cicd-là-gì"},{"level":3,"title":"⭐ CI/CD Pipeline cơ bản","id":"cicd-pipeline-cơ-bản"},{"level":2,"title":"🏗️ Kiến trúc Jenkins","id":"kiến-trúc-jenkins"},{"level":3,"title":"⭐ Master-Agent Architecture","id":"masteragent-architecture"},{"level":3,"title":"Agent Types","id":"agent-types"},{"level":2,"title":"🔧 Jenkins Jobs & Pipelines","id":"jenkins-jobs-pipelines"},{"level":3,"title":"⭐ Freestyle Project","id":"freestyle-project"},{"level":3,"title":"🔥 Jenkins Pipeline","id":"jenkins-pipeline"},{"level":3,"title":"⭐ Declarative vs Scripted Pipeline","id":"declarative-vs-scripted-pipeline"},{"level":3,"title":"Ví dụ Declarative Pipeline (Jenkinsfile):","id":"ví-dụ-declarative-pipeline-jenkinsfile"},{"level":2,"title":"🔗 Build Triggers","id":"build-triggers"},{"level":3,"title":"📌 GitHub Webhook Setup","id":"github-webhook-setup"},{"level":2,"title":"🔌 Jenkins Plugins quan trọng","id":"jenkins-plugins-quan-trọng"},{"level":2,"title":"🐳 Jenkins + Docker","id":"jenkins-docker"},{"level":2,"title":"☸️ Jenkins + Kubernetes","id":"jenkins-kubernetes"},{"level":2,"title":"📌 Best Practices","id":"best-practices"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="05-jenkins-cicd-automation-server">05 - Jenkins (CI/CD Automation Server)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "Spring Boot CI/CD with Jenkins" – Rohan Thapa</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>CI/CD</strong> là gì và vai trò của Jenkins trong pipeline.</li>
<li class="study-li">Nắm kiến trúc <strong>Master-Agent</strong> của Jenkins.</li>
<li class="study-li">Hiểu Freestyle Project vs Pipeline (Declarative/Scripted).</li>
<li class="study-li">Biết cách thiết lập pipeline hoàn chỉnh: Build → Test → Deploy.</li>
<li class="study-li">Tích hợp Jenkins với Docker, Kubernetes, GitHub, Slack.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="jenkins-là-gì">⭐ Jenkins là gì?</h3>

<li class="study-li"><strong>Open-source automation server</strong> viết bằng <strong>Java</strong></li>
<li class="study-li">Tự động hóa: building, testing, deploying → CI/CD</li>
<li class="study-li">Tiền thân: Hudson (Sun Microsystems, 2004) → fork thành Jenkins (2011)</li>
<li class="study-li">Truy cập qua <strong>Web UI</strong> (mặc định <code class="study-inline-code">http://localhost:8080</code>)</li>

<h3 class="study-h3" id="cicd-là-gì">⭐ CI/CD là gì?</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Khái niệm</th><th>Mô tả</th></tr></thead><tbody><tr><td>🔥 <strong>Tích hợp liên tục (Continuous Integration) (CI)</strong></td><td>Tự động build + test mỗi khi code được push vào version control</td></tr>
<tr><td>🔥 <strong>Phân phối liên tục (Continuous Delivery) (CD)</strong></td><td>Tự động deploy lên staging/production nếu build + test thành công</td></tr></tbody></table></div>

<h3 class="study-h3" id="cicd-pipeline-cơ-bản">⭐ CI/CD Pipeline cơ bản</h3>

<pre class="study-code"><code>Code Push → Jenkins Pull Code → Build → Test → Deploy → Notify
   (Git)        (Checkout)     (Maven/   (JUnit)  (Docker/  (Slack/
                                Gradle)            K8s)      Email)</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="kiến-trúc-jenkins">🏗️ Kiến trúc Jenkins</h2>

<h3 class="study-h3" id="masteragent-architecture">⭐ Master-Agent Architecture</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Chức năng</th></tr></thead><tbody><tr><td><strong>Master Node</strong></td><td>Quản lý scheduling, orchestration các jobs, cung cấp UI</td></tr>
<tr><td><strong>Agent/Slave Nodes</strong></td><td>Thực thi build tasks, có thể trên máy/server khác nhau</td></tr>
<tr><td><strong>Executors</strong></td><td>Slots trên mỗi node để chạy jobs song song</td></tr></tbody></table></div>

<h3 class="study-h3" id="agent-types">Agent Types</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Static agents</strong></td><td>Máy/VM đã cấu hình sẵn</td></tr>
<tr><td><strong>Dynamic agents</strong></td><td>Tạo on-demand (Docker containers, K8s pods)</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="jenkins-jobs-amp-pipelines">🔧 Jenkins Jobs &amp; Pipelines</h2>

<h3 class="study-h3" id="freestyle-project">⭐ Freestyle Project</h3>

<li class="study-li">Loại job <strong>đơn giản nhất</strong> trong Jenkins</li>
<li class="study-li">Cấu hình qua GUI:</li>
<p>1. Định nghĩa SCM (Git)</p>
<p>2. Build Triggers (manual, poll SCM, webhook)</p>
<p>3. Build Steps (shell command, Maven build)</p>
<p>4. Post-Build Actions (notifications, archive artifacts)</p>

<h3 class="study-h3" id="jenkins-pipeline">🔥 Jenkins Pipeline</h3>

<li class="study-li">Workflow scripted, mạnh hơn Freestyle</li>
<li class="study-li">Định nghĩa bằng <strong>Jenkinsfile</strong> (text file trong repo root)</li>
<li class="study-li"><strong>Pipeline as Code</strong> → version control được</li>

<h3 class="study-h3" id="declarative-vs-scripted-pipeline">⭐ Declarative vs Scripted Pipeline</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Declarative</th><th>Scripted</th></tr></thead><tbody><tr><td>Cú pháp</td><td>Cấu trúc, đơn giản</td><td>Groovy nâng cao</td></tr>
<tr><td>Linh hoạt</td><td>Ít hơn</td><td>Cao hơn</td></tr>
<tr><td>Khuyến nghị</td><td>✅ Production</td><td>Khi cần logic phức tạp</td></tr></tbody></table></div>

<h3 class="study-h3" id="ví-dụ-declarative-pipeline-jenkinsfile">Ví dụ Declarative Pipeline (Jenkinsfile):</h3>
<pre class="study-code"><code>pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                git 'https://github.com/user/repo.git'
            }
        }
        stage('Test') {
            steps {
                sh './mvnw test'
            }
        }
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t myapp:latest .'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker push user/myapp:latest'
                sh 'ssh user@server "docker pull user/myapp &amp;&amp; docker run -d user/myapp"'
            }
        }
    }
    post {
        success {
            slackSend color: 'good', message: 'Build succeeded!'
        }
        failure {
            slackSend color: 'danger', message: 'Build failed!'
        }
    }
}</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="build-triggers">🔗 Build Triggers</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Trigger</th><th>Mô tả</th></tr></thead><tbody><tr><td>⭐ <strong>Webhooks</strong></td><td>GitHub/Bitbucket gửi event → Jenkins trigger build ngay lập tức</td></tr>
<tr><td><strong>Poll SCM</strong></td><td>Jenkins kiểm tra repo định kỳ để phát hiện thay đổi</td></tr>
<tr><td><strong>Manual</strong></td><td>Trigger thủ công qua UI</td></tr></tbody></table></div>

<h3 class="study-h3" id="github-webhook-setup">📌 GitHub Webhook Setup</h3>
<p>1. GitHub repo → Settings → Webhooks → Add webhook</p>
<p>2. Payload URL: <code class="study-inline-code">http://&lt;JENKINS_URL&gt;:&lt;PORT&gt;/github-webhook/</code></p>
<p>3. Content type: <code class="study-inline-code">application/json</code></p>
<p>4. Events: Push</p>

<hr class="study-hr">

<h2 class="study-h2" id="jenkins-plugins-quan-trọng">🔌 Jenkins Plugins quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Plugin</th><th>Chức năng</th></tr></thead><tbody><tr><td>⭐ <strong>Git Plugin</strong></td><td>Tích hợp Git/GitHub SCM</td></tr>
<tr><td>⭐ <strong>Pipeline Plugin</strong></td><td>Pipeline as Code</td></tr>
<tr><td>⭐ <strong>Docker Pipeline</strong></td><td>Build + deploy Docker images</td></tr>
<tr><td><strong>Blue Ocean</strong></td><td>Modern UI cho Jenkins</td></tr>
<tr><td><strong>JUnit Plugin</strong></td><td>Hiển thị test results</td></tr>
<tr><td><strong>Slack Notification</strong></td><td>Gửi thông báo qua Slack</td></tr>
<tr><td><strong>Email Extension</strong></td><td>Gửi thông báo qua email</td></tr>
<tr><td><strong>Maven Plugin</strong></td><td>Build Maven projects</td></tr></tbody></table></div>

<p>📌 Jenkins có <strong>1800+ plugins</strong> — extensibility là thế mạnh chính.</p>

<hr class="study-hr">

<h2 class="study-h2" id="jenkins-docker">🐳 Jenkins + Docker</h2>

<p>Jenkins và Docker kết hợp để:</p>
<p>1. <strong>Build Docker images</strong> trong pipeline</p>
<p>2. <strong>Deploy ứng dụng</strong> bằng Docker containers</p>
<p>3. <strong>Chạy Jenkins chính</strong> trong Docker container (Jenkins-in-Docker)</p>

<hr class="study-hr">

<h2 class="study-h2" id="jenkins-kubernetes">☸️ Jenkins + Kubernetes</h2>

<li class="study-li">Tạo Jenkins agents (pods) <strong>dynamically</strong> trong K8s cluster</li>
<li class="study-li">Pipeline scalable hơn — pods tự tạo khi cần, tự hủy khi xong</li>
<li class="study-li">Không cần quản lý static agents thủ công</li>

<hr class="study-hr">

<h2 class="study-h2" id="best-practices">📌 Best Practices</h2>

<p>1. 🔥 <strong>Luôn dùng Pipeline (Jenkinsfile)</strong> thay vì Freestyle Projects</p>
<p>2. 📌 <strong>Leverage parallelism</strong> — chạy stages song song cho builds nhanh hơn</p>
<p>3. 📌 <strong>Credentials store</strong> — lưu tokens, passwords an toàn trong Jenkins credentials</p>
<p>4. 📌 <strong>Distributed builds</strong> — phân tải trên nhiều agents, tránh overload master</p>
<p>5. 📌 <strong>Backup Jenkins config</strong> định kỳ (pipelines, plugins, credentials)</p>
<p>6. 📌 <strong>Monitor performance</strong> — dùng monitoring tools theo dõi system load</p>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>CI (Tích hợp liên tục (Continuous Integration))</strong></td><td>Tự động build + test mỗi khi push code</td></tr>
<tr><td>⭐ <strong>CD (Phân phối liên tục (Continuous Delivery)/Deployment)</strong></td><td>Tự động deploy nếu CI thành công</td></tr>
<tr><td>⭐ <strong>Pipeline</strong></td><td>Workflow tự động: Build → Test → Deploy</td></tr>
<tr><td>⭐ <strong>Jenkinsfile</strong></td><td>File text định nghĩa pipeline (Pipeline as Code)</td></tr>
<tr><td><strong>Freestyle Project</strong></td><td>Job đơn giản, cấu hình qua GUI</td></tr>
<tr><td><strong>Master Node</strong></td><td>Node quản lý, scheduling</td></tr>
<tr><td><strong>Agent/Slave Node</strong></td><td>Node thực thi build</td></tr>
<tr><td><strong>Executor</strong></td><td>Slot chạy job trên node</td></tr>
<tr><td><strong>Build Trigger</strong></td><td>Cơ chế kích hoạt build (webhook, poll, manual)</td></tr>
<tr><td><strong>Webhook</strong></td><td>HTTP callback từ GitHub → Jenkins khi có push</td></tr>
<tr><td><strong>Build Artifact</strong></td><td>Sản phẩm output (JAR, WAR, Docker image)</td></tr>
<tr><td><strong>Post-Build Actions</strong></td><td>Hành động sau build (notify, archive)</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>CI/CD là gì? Phân biệt Tích hợp liên tục (Continuous Integration) và Phân phối liên tục (Continuous Delivery)/Deployment.</strong></p>
<p>2. ⭐ <strong>Jenkins là gì? Kiến trúc Master-Agent hoạt động như thế nào?</strong></p>
<p>3. 🔥 <strong>Phân biệt Freestyle Project và Pipeline trong Jenkins.</strong></p>
<p>4. 🔥 <strong>Declarative Pipeline và Scripted Pipeline khác nhau ở điểm nào?</strong></p>
<p>5. 📌 <strong>Jenkinsfile là gì? Tại sao nên dùng Pipeline as Code?</strong></p>
<p>6. 📌 <strong>Nêu 3 cách trigger build trong Jenkins (Webhook, Poll SCM, Manual).</strong></p>
<p>7. 📌 <strong>Jenkins tích hợp với Docker như thế nào?</strong></p>
<p>8. <strong>Mô tả quy trình CI/CD hoàn chỉnh với Jenkins.</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] CI = build + test tự động khi push code</li>
<li class="study-li">[ ] CD = deploy tự động nếu CI pass</li>
<li class="study-li">[ ] Jenkins: open-source, viết bằng Java, 1800+ plugins</li>
<li class="study-li">[ ] Kiến trúc: Master (scheduling) + Agent (execution) + Executors</li>
<li class="study-li">[ ] Freestyle Project (GUI) vs Pipeline (Jenkinsfile, code)</li>
<li class="study-li">[ ] Declarative Pipeline (đơn giản, khuyến nghị) vs Scripted (Groovy, linh hoạt)</li>
<li class="study-li">[ ] Build triggers: Webhooks, Poll SCM, Manual</li>
<li class="study-li">[ ] Plugins: Git, Pipeline, Docker Pipeline, Blue Ocean, Slack</li>
<li class="study-li">[ ] Jenkins + Docker: build image, deploy container</li>
<li class="study-li">[ ] Jenkins + K8s: dynamic agents as pods</li>
<li class="study-li">[ ] Best practices: Pipeline as Code, credentials store, distributed builds</li>
`
  },
  "github_actions": {
    title: "GitHub Actions",
    icon: "⚡",
    fileName: "06_GitHub_Actions.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ GitHub Actions là gì?","id":"github-actions-là-gì"},{"level":3,"title":"⭐ Ưu điểm GitHub Actions","id":"ưu-điểm-github-actions"},{"level":2,"title":"🏗️ Kiến trúc GitHub Actions","id":"kiến-trúc-github-actions"},{"level":3,"title":"⭐ Cấu trúc phân cấp","id":"cấu-trúc-phân-cấp"},{"level":3,"title":"⭐ 6 thành phần chính","id":"6-thành-phần-chính"},{"level":2,"title":"📄 Cấu trúc Workflow YAML","id":"cấu-trúc-workflow-yaml"},{"level":3,"title":"⭐ Ví dụ Workflow CI cơ bản","id":"ví-dụ-workflow-ci-cơ-bản"},{"level":3,"title":"📌 Giải thích từng phần","id":"giải-thích-từng-phần"},{"level":2,"title":"🖥️ Runners","id":"runners"},{"level":3,"title":"⭐ GitHub-hosted vs Self-hosted Runner","id":"githubhosted-vs-selfhosted-runner"},{"level":3,"title":"📌 Khi nào dùng Self-hosted Runner?","id":"khi-nào-dùng-selfhosted-runner"},{"level":2,"title":"🔐 Secrets & Environment Variables","id":"secrets-environment-variables"},{"level":3,"title":"⭐ GitHub Secrets","id":"github-secrets"},{"level":3,"title":"Environment Variables","id":"environment-variables"},{"level":3,"title":"⭐ GitHub Environments","id":"github-environments"},{"level":2,"title":"📦 Artifacts","id":"artifacts"},{"level":3,"title":"Artifacts trong GitHub Actions","id":"artifacts-trong-github-actions"},{"level":2,"title":"🔗 Events (Triggers) phổ biến","id":"events-triggers-phổ-biến"},{"level":2,"title":"🔧 Actions phổ biến từ Marketplace","id":"actions-phổ-biến-từ-marketplace"},{"level":3,"title":"📌 Custom Actions","id":"custom-actions"},{"level":2,"title":"🐳 CI/CD Pipeline hoàn chỉnh (Docker Deploy)","id":"cicd-pipeline-hoàn-chỉnh-docker-deploy"},{"level":2,"title":"🔀 So sánh quan trọng","id":"so-sánh-quan-trọng"},{"level":3,"title":"⭐ GitHub Actions vs Jenkins","id":"github-actions-vs-jenkins"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="06-github-actions-cicd-tích-hợp-github">06 - GitHub Actions (CI/CD tích hợp GitHub)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "CI/CD with GitHub Actions" (Rohan Thapa) + "Learn GitHub Actions" (Vijay Saini)</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>GitHub Actions</strong> là gì và cách hoạt động trong ecosystem GitHub.</li>
<li class="study-li">Nắm các thành phần chính: <strong>Workflow, Event, Job, Step, Action, Runner</strong>.</li>
<li class="study-li">Viết workflow YAML file cho CI/CD pipeline.</li>
<li class="study-li">Phân biệt <strong>GitHub-hosted Runner</strong> vs <strong>Self-hosted Runner</strong>.</li>
<li class="study-li">Hiểu cách sử dụng <strong>Secrets, Environment Variables, Artifacts, Environments</strong>.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="github-actions-là-gì">⭐ GitHub Actions là gì?</h3>

<li class="study-li">Platform CI/CD <strong>tích hợp sẵn</strong> trong GitHub</li>
<li class="study-li">Cho phép tạo custom workflows: build, test, deploy <strong>trực tiếp từ repo</strong></li>
<li class="study-li">Workflows định nghĩa bằng <strong>YAML files</strong> trong <code class="study-inline-code">.github/workflows/</code></li>
<li class="study-li">Hỗ trợ <strong>event-driven</strong>: trigger workflow khi push, pull_request, schedule, release, v.v.</li>
<li class="study-li">Hỗ trợ <strong>nhiều ngôn ngữ</strong>: JavaScript, Python, Go, Java...</li>

<h3 class="study-h3" id="ưu-điểm-github-actions">⭐ Ưu điểm GitHub Actions</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Ưu điểm</th><th>Mô tả</th></tr></thead><tbody><tr><td>🔥 <strong>Deep GitHub Integration</strong></td><td>Tích hợp native với GitHub repos</td></tr>
<tr><td><strong>Customizability</strong></td><td>Workflow YAML linh hoạt</td></tr>
<tr><td><strong>Pre-built Actions</strong></td><td>Hàng ngàn actions sẵn trong Marketplace</td></tr>
<tr><td><strong>Free Usage</strong></td><td>Miễn phí cho public repos, có quota cho private</td></tr>
<tr><td><strong>Scalability</strong></td><td>Chạy parallel jobs</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="kiến-trúc-github-actions">🏗️ Kiến trúc GitHub Actions</h2>

<h3 class="study-h3" id="cấu-trúc-phân-cấp">⭐ Cấu trúc phân cấp</h3>

<pre class="study-code"><code>Workflow (.yml file)
  └── Event (trigger: push, PR, schedule...)
  └── Job 1 (runs on runner)
  │     └── Step 1 (checkout code)
  │     └── Step 2 (run command/action)
  │     └── Step 3 (build, test...)
  └── Job 2 (parallel hoặc sequential)
        └── Step 1 ...</code></pre>

<h3 class="study-h3" id="6-thành-phần-chính">⭐ 6 thành phần chính</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Mô tả</th></tr></thead><tbody><tr><td>🔥 <strong>Workflow</strong></td><td>File YAML tự động hóa, chứa 1+ jobs. Đặt tại <code class="study-inline-code">.github/workflows/</code></td></tr>
<tr><td>🔥 <strong>Event</strong></td><td>Hoạt động trigger workflow: <code class="study-inline-code">push</code>, <code class="study-inline-code">pull_request</code>, <code class="study-inline-code">release</code>, <code class="study-inline-code">schedule</code>, <code class="study-inline-code">workflow_dispatch</code></td></tr>
<tr><td>🔥 <strong>Job</strong></td><td>Tập hợp steps chạy trên <strong>cùng 1 runner</strong>. Jobs có thể chạy <strong>parallel</strong> hoặc sequential</td></tr>
<tr><td>🔥 <strong>Step</strong></td><td>Nhiệm vụ đơn lẻ trong job: chạy command hoặc gọi action</td></tr>
<tr><td>🔥 <strong>Action</strong></td><td>Ứng dụng tái sử dụng thực hiện task phức tạp (vd: <code class="study-inline-code">actions/checkout</code>, <code class="study-inline-code">actions/setup-java</code>)</td></tr>
<tr><td>🔥 <strong>Runner</strong></td><td>Server thực thi jobs. Mỗi workflow run dùng <strong>VM mới</strong></td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="cấu-trúc-workflow-yaml">📄 Cấu trúc Workflow YAML</h2>

<h3 class="study-h3" id="ví-dụ-workflow-ci-cơ-bản">⭐ Ví dụ Workflow CI cơ bản</h3>

<pre class="study-code"><code>name: CI Pipeline                    # Tên workflow

on:                                   # Events trigger
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:                                 # Danh sách jobs
  build:                              # Tên job
    runs-on: ubuntu-latest            # Runner environment
    
    steps:                            # Các bước trong job
    - name: Checkout code
      uses: actions/checkout@v3       # Dùng pre-built action
    
    - name: Setup JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'
    
    - name: Cache Maven dependencies
      uses: actions/cache@v3
      with:
        path: ~/.m2
        key: \${{ runner.os }}-maven-\${{ hashFiles('**/pom.xml') }}
    
    - name: Build and Test
      run: mvn clean install          # Chạy shell command</code></pre>

<h3 class="study-h3" id="giải-thích-từng-phần">📌 Giải thích từng phần</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Key</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">name</code></td><td>Tên workflow (hiển thị trên UI)</td></tr>
<tr><td><code class="study-inline-code">on</code></td><td>Định nghĩa events trigger</td></tr>
<tr><td><code class="study-inline-code">jobs</code></td><td>Chứa các jobs</td></tr>
<tr><td><code class="study-inline-code">runs-on</code></td><td>Chỉ định runner (ubuntu-latest, windows-latest, macos-latest)</td></tr>
<tr><td><code class="study-inline-code">steps</code></td><td>Các bước thực thi tuần tự</td></tr>
<tr><td><code class="study-inline-code">uses</code></td><td>Gọi pre-built action từ Marketplace</td></tr>
<tr><td><code class="study-inline-code">run</code></td><td>Chạy shell command trực tiếp</td></tr>
<tr><td><code class="study-inline-code">with</code></td><td>Truyền parameters cho action</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="runners">🖥️ Runners</h2>

<h3 class="study-h3" id="githubhosted-vs-selfhosted-runner">⭐ GitHub-hosted vs Self-hosted Runner</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>GitHub-hosted</th><th>Self-hosted</th></tr></thead><tbody><tr><td>Quản lý</td><td>GitHub tự động provision</td><td>Bạn tự deploy + quản lý</td></tr>
<tr><td>OS</td><td>Ubuntu, Windows, macOS</td><td>Tùy chỉnh theo nhu cầu</td></tr>
<tr><td>Maintenance</td><td>GitHub lo</td><td>Bạn tự lo</td></tr>
<tr><td>Chi phí</td><td>Free plan + per-minute rates</td><td>Miễn phí với GitHub Actions</td></tr>
<tr><td>Instance</td><td><strong>Clean mới</strong> cho mỗi job</td><td>Có thể tái sử dụng</td></tr>
<tr><td>Security</td><td>Tiêu chuẩn GitHub</td><td>Tùy chỉnh theo yêu cầu</td></tr></tbody></table></div>

<h3 class="study-h3" id="khi-nào-dùng-selfhosted-runner">📌 Khi nào dùng Self-hosted Runner?</h3>

<li class="study-li">Cần software dependency đặc biệt</li>
<li class="study-li">VM size/cấu hình tùy chỉnh</li>
<li class="study-li">Secure access &amp; networking riêng</li>
<li class="study-li">Large workload support</li>

<hr class="study-hr">

<h2 class="study-h2" id="secrets-amp-environment-variables">🔐 Secrets &amp; Environment Variables</h2>

<h3 class="study-h3" id="github-secrets">⭐ GitHub Secrets</h3>

<li class="study-li"><strong>Biến mã hóa</strong> (encrypted) lưu ở organization/repository/environment level</li>
<li class="study-li">Dùng cho: API keys, passwords, tokens</li>
<li class="study-li">⚠️ <strong>KHÔNG</strong> hard-code trong YAML files</li>
<li class="study-li">Sử dụng: <code class="study-inline-code">\${{ secrets.SECRET_NAME }}</code></li>

<pre class="study-code"><code>- name: Login to Docker Hub
  run: docker login -u \${{ secrets.DOCKER_USERNAME }} -p \${{ secrets.DOCKER_PASSWORD }}</code></pre>

<h3 class="study-h3" id="environment-variables">Environment Variables</h3>

<li class="study-li">Biến thường (không mã hóa) để reference trong workflow</li>
<li class="study-li">Có thể định nghĩa ở workflow level, job level, hoặc step level</li>

<pre class="study-code"><code>env:
  APP_ENV: production</code></pre>

<h3 class="study-h3" id="github-environments">⭐ GitHub Environments</h3>

<li class="study-li">Mô tả deployment targets: <strong>production, staging, development</strong></li>
<li class="study-li">Cấu hình <strong>protection rules</strong> và <strong>environment-specific secrets</strong></li>
<li class="study-li">Ví dụ: <code class="study-inline-code">PRODUCTION_APP_SECRET</code>, <code class="study-inline-code">STAGE_APP_SECRET</code></li>

<hr class="study-hr">

<h2 class="study-h2" id="artifacts">📦 Artifacts</h2>

<h3 class="study-h3" id="artifacts-trong-github-actions">Artifacts trong GitHub Actions</h3>

<li class="study-li">Cho phép <strong>chia sẻ data giữa các jobs</strong> trong workflow</li>
<li class="study-li">Lưu trữ data sau khi workflow hoàn thành</li>
<li class="study-li">Ví dụ: log files, test results, binaries, screenshots</li>

<pre class="study-code"><code>- name: Upload Build Artifact
  uses: actions/upload-artifact@v3
  with:
    name: build-output
    path: target/*.jar

- name: Download Artifact
  uses: actions/download-artifact@v3
  with:
    name: build-output</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="events-triggers-phổ-biến">🔗 Events (Triggers) phổ biến</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Event</th><th>Khi nào trigger</th></tr></thead><tbody><tr><td>⭐ <code class="study-inline-code">push</code></td><td>Push code lên branch</td></tr>
<tr><td>⭐ <code class="study-inline-code">pull_request</code></td><td>Tạo/update PR</td></tr>
<tr><td><code class="study-inline-code">release</code></td><td>Tạo release mới</td></tr>
<tr><td><code class="study-inline-code">schedule</code></td><td>Cron job theo lịch</td></tr>
<tr><td><code class="study-inline-code">workflow_dispatch</code></td><td>Trigger thủ công từ UI</td></tr>
<tr><td><code class="study-inline-code">issues</code></td><td>Issue được tạo/sửa</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="actions-phổ-biến-từ-marketplace">🔧 Actions phổ biến từ Marketplace</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Action</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">actions/checkout</code></td><td>Checkout code từ repo</td></tr>
<tr><td><code class="study-inline-code">actions/setup-java</code></td><td>Cài đặt JDK</td></tr>
<tr><td><code class="study-inline-code">actions/setup-node</code></td><td>Cài đặt Node.js</td></tr>
<tr><td><code class="study-inline-code">actions/cache</code></td><td>Cache dependencies</td></tr>
<tr><td><code class="study-inline-code">actions/upload-artifact</code></td><td>Upload artifacts</td></tr>
<tr><td><code class="study-inline-code">actions/download-artifact</code></td><td>Download artifacts</td></tr>
<tr><td><code class="study-inline-code">docker/build-push-action</code></td><td>Build + push Docker image</td></tr></tbody></table></div>

<h3 class="study-h3" id="custom-actions">📌 Custom Actions</h3>

<li class="study-li">Tạo actions tái sử dụng riêng</li>
<li class="study-li"><strong>Composite Actions</strong>: gộp nhiều steps thành 1 action duy nhất</li>

<hr class="study-hr">

<h2 class="study-h2" id="cicd-pipeline-hoàn-chỉnh-docker-deploy">🐳 CI/CD Pipeline hoàn chỉnh (Docker Deploy)</h2>

<pre class="study-code"><code>Setup Docker → Docker Build → Login Registry → Docker Push → Deploy Image</code></pre>

<pre class="study-code"><code>name: CI/CD Pipeline
on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Build Docker Image
      run: docker build -t myapp:latest .
    
    - name: Login to DockerHub
      run: docker login -u \${{ secrets.DOCKER_USER }} -p \${{ secrets.DOCKER_PASS }}
    
    - name: Push Image
      run: docker push myapp:latest
    
    - name: Deploy
      run: |
        ssh user@server "docker pull myapp:latest &amp;&amp; docker run -d myapp:latest"</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="so-sánh-quan-trọng">🔀 So sánh quan trọng</h2>

<h3 class="study-h3" id="github-actions-vs-jenkins">⭐ GitHub Actions vs Jenkins</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>GitHub Actions</th><th>Jenkins</th></tr></thead><tbody><tr><td><strong>Hosting</strong></td><td>Cloud (GitHub)</td><td>Self-hosted</td></tr>
<tr><td><strong>Cấu hình</strong></td><td>YAML files</td><td>Jenkinsfile (Groovy) hoặc GUI</td></tr>
<tr><td><strong>Tích hợp Git</strong></td><td>Native với GitHub</td><td>Qua plugins</td></tr>
<tr><td><strong>Plugins</strong></td><td>Marketplace Actions</td><td>1800+ plugins</td></tr>
<tr><td><strong>Runner</strong></td><td>GitHub-hosted + Self-hosted</td><td>Master + Agent nodes</td></tr>
<tr><td><strong>Chi phí</strong></td><td>Free tier + usage-based</td><td>Miễn phí (self-hosted)</td></tr>
<tr><td><strong>Setup</strong></td><td>Không cần server</td><td>Cần setup server</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>Workflow</strong></td><td>File YAML tự động hóa CI/CD</td></tr>
<tr><td>⭐ <strong>Event</strong></td><td>Trigger kích hoạt workflow</td></tr>
<tr><td>⭐ <strong>Job</strong></td><td>Tập hợp steps chạy trên 1 runner</td></tr>
<tr><td>⭐ <strong>Step</strong></td><td>Nhiệm vụ đơn lẻ (command hoặc action)</td></tr>
<tr><td>⭐ <strong>Action</strong></td><td>Ứng dụng tái sử dụng từ Marketplace</td></tr>
<tr><td>⭐ <strong>Runner</strong></td><td>Server thực thi jobs</td></tr>
<tr><td><strong>GitHub Secrets</strong></td><td>Biến mã hóa cho thông tin nhạy cảm</td></tr>
<tr><td><strong>Artifacts</strong></td><td>Data chia sẻ giữa jobs</td></tr>
<tr><td><strong>GitHub Environments</strong></td><td>Deployment targets (prod, staging, dev)</td></tr>
<tr><td><strong>Composite Action</strong></td><td>Gộp nhiều steps thành 1 action</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>GitHub Actions là gì? Nêu 6 thành phần chính (Workflow, Event, Job, Step, Action, Runner).</strong></p>
<p>2. ⭐ <strong>Workflow file được lưu ở đâu? Viết bằng format gì?</strong> (<code class="study-inline-code">.github/workflows/</code>, YAML)</p>
<p>3. 🔥 <strong>Phân biệt GitHub-hosted Runner và Self-hosted Runner.</strong></p>
<p>4. 🔥 <strong>So sánh GitHub Actions với Jenkins.</strong></p>
<p>5. 📌 <strong>GitHub Secrets dùng để làm gì? Tại sao không nên hard-code credentials trong YAML?</strong></p>
<p>6. 📌 <strong>Artifacts trong GitHub Actions dùng để làm gì?</strong></p>
<p>7. 📌 <strong>GitHub Environments là gì? Protection rules là gì?</strong></p>
<p>8. <strong>Nêu các loại Events trigger phổ biến.</strong></p>
<p>9. <strong>Custom Actions và Composite Actions khác gì?</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] GitHub Actions = CI/CD tích hợp trong GitHub</li>
<li class="study-li">[ ] Workflow file: <code class="study-inline-code">.github/workflows/*.yml</code></li>
<li class="study-li">[ ] 6 thành phần: Workflow, Event, Job, Step, Action, Runner</li>
<li class="study-li">[ ] Events: push, pull_request, release, schedule, workflow_dispatch</li>
<li class="study-li">[ ] Jobs chạy parallel hoặc sequential</li>
<li class="study-li">[ ] Runner: GitHub-hosted (clean VM mỗi lần) vs Self-hosted</li>
<li class="study-li">[ ] Secrets: encrypted, dùng <code class="study-inline-code">\${{ secrets.NAME }}</code></li>
<li class="study-li">[ ] Environments: production, staging, dev + protection rules</li>
<li class="study-li">[ ] Artifacts: chia sẻ data giữa jobs</li>
<li class="study-li">[ ] Marketplace Actions: checkout, setup-java, cache, upload-artifact</li>
<li class="study-li">[ ] Custom/Composite Actions: tái sử dụng logic</li>
<li class="study-li">[ ] So sánh GitHub Actions vs Jenkins</li>
`
  },
  "azure_devops": {
    title: "Azure DevOps",
    icon: "☁️",
    fileName: "07_Azure_DevOps.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ Azure DevOps là gì?","id":"azure-devops-là-gì"},{"level":3,"title":"⭐ 5 Công cụ Azure DevOps","id":"5-công-cụ-azure-devops"},{"level":3,"title":"⭐ Traditional vs Modern Software Delivery","id":"traditional-vs-modern-software-delivery"},{"level":3,"title":"📌 DevOps Definition (Donovan Brown)","id":"devops-definition-donovan-brown"},{"level":2,"title":"🏗️ Azure Pipelines Architecture","id":"azure-pipelines-architecture"},{"level":3,"title":"⭐ Pipeline Hierarchy","id":"pipeline-hierarchy"},{"level":3,"title":"⭐ 2 loại Pipeline","id":"2-loại-pipeline"},{"level":3,"title":"⭐ Classic UI vs YAML Pipelines","id":"classic-ui-vs-yaml-pipelines"},{"level":2,"title":"🖥️ Agents","id":"agents"},{"level":3,"title":"⭐ Microsoft-hosted vs Self-hosted Agents","id":"microsofthosted-vs-selfhosted-agents"},{"level":3,"title":"📌 Agent Capabilities & Demands","id":"agent-capabilities-demands"},{"level":3,"title":"📌 3 cách dùng Docker trong Pipelines","id":"3-cách-dùng-docker-trong-pipelines"},{"level":2,"title":"🔄 Release Management","id":"release-management"},{"level":3,"title":"⭐ Tách biệt Deployment và Release","id":"tách-biệt-deployment-và-release"},{"level":3,"title":"Deployment Strategies (trong YAML)","id":"deployment-strategies-trong-yaml"},{"level":3,"title":"⭐ Release Pipeline Components","id":"release-pipeline-components"},{"level":3,"title":"📌 Four Eyes Principle","id":"four-eyes-principle"},{"level":2,"title":"🔧 Build Configuration","id":"build-configuration"},{"level":3,"title":"Build Triggers","id":"build-triggers"},{"level":3,"title":"Build Variables","id":"build-variables"},{"level":3,"title":"⭐ Build Optimization","id":"build-optimization"},{"level":3,"title":"📌 3 loại Build cho mục đích khác nhau","id":"3-loại-build-cho-mục-đích-khác-nhau"},{"level":2,"title":"📦 Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)","id":"cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac"},{"level":3,"title":"IaC trong Azure DevOps","id":"iac-trong-azure-devops"},{"level":3,"title":"Important IaC Artifacts","id":"important-iac-artifacts"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="07-azure-devops-cicd-amp-devops-platform">07 - Azure DevOps (CI/CD &amp; DevOps Platform)</h1>

<blockquote class="study-quote">📖 Nguồn: 4 Slide Azure DevOps – Introduction, Agents, Pipeline Part 1 &amp; 2</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>Azure DevOps</strong> là gì và 5 công cụ chính (Boards, Repos, Pipelines, Test Plans, Artifacts).</li>
<li class="study-li">Nắm kiến trúc <strong>Azure Pipelines</strong>: Build Pipeline vs Release Pipeline.</li>
<li class="study-li">Phân biệt <strong>Microsoft-hosted</strong> vs <strong>Self-hosted Agents</strong>.</li>
<li class="study-li">Hiểu concepts: Stages, Jobs, Steps, Tasks, Triggers, Environments, Approvals.</li>
<li class="study-li">Hiểu <strong>Classic UI</strong> vs <strong>YAML Pipelines</strong>.</li>
<li class="study-li">Nắm cách tích hợp Docker và Kubernetes với Azure Pipelines.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="azure-devops-là-gì">⭐ Azure DevOps là gì?</h3>

<p>Platform <strong>hosted SaaS</strong> của Microsoft cung cấp bộ công cụ DevOps toàn diện:</p>
<li class="study-li">Secure, traceable, reliable</li>
<li class="study-li">Always up to date, no maintenance</li>
<li class="study-li">Hosted in various regions worldwide</li>

<h3 class="study-h3" id="5-công-cụ-azure-devops">⭐ 5 Công cụ Azure DevOps</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Công cụ</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <strong>Boards</strong></td><td>Quản lý Work Items, Backlog, Sprint Planning, Kanban</td></tr>
<tr><td>🔥 <strong>Repos</strong></td><td>Git repos (hoặc TFVC), Pull Requests, Branch Policies, CI/CD hooks</td></tr>
<tr><td>🔥 <strong>Pipelines</strong></td><td>Build automation, CI, Deployment automation, CD</td></tr>
<tr><td><strong>Test Plans</strong></td><td>Planned &amp; exploratory testing, end-to-end traceability</td></tr>
<tr><td><strong>Artifacts</strong></td><td>Package management (NuGet, NPM), artifact repository</td></tr></tbody></table></div>

<h3 class="study-h3" id="traditional-vs-modern-software-delivery">⭐ Traditional vs Modern Software Delivery</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Traditional</th><th>Modern</th></tr></thead><tbody><tr><td>Methodology</td><td>Waterfall</td><td>Agile/Scrum</td></tr>
<tr><td>Teams</td><td>Riêng biệt (Dev, Test, Ops)</td><td>Multidisciplinary</td></tr>
<tr><td>Release</td><td>2-3 lần/năm</td><td>Nhiều lần/ngày</td></tr>
<tr><td>Driver</td><td>Budget/cost</td><td><strong>Value stream</strong></td></tr>
<tr><td>Business-IT</td><td>Tách biệt (demand/supply)</td><td>Tích hợp</td></tr></tbody></table></div>

<h3 class="study-h3" id="devops-definition-donovan-brown">📌 DevOps Definition (Donovan Brown)</h3>

<blockquote class="study-quote"><em>"DevOps is the union of <strong>people, process, and products</strong> to enable continuous delivery of value to our end users."</em></blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="azure-pipelines-architecture">🏗️ Azure Pipelines Architecture</h2>

<h3 class="study-h3" id="pipeline-hierarchy">⭐ Pipeline Hierarchy</h3>

<pre class="study-code"><code>Trigger → Pipeline → Stage → Job → Step → Task/Script</code></pre>


<div class="table-container"><table class="study-table"><thead><tr><th>Thành phần</th><th>Mô tả</th></tr></thead><tbody><tr><td>⭐ <strong>Trigger</strong></td><td>Kích hoạt pipeline (CI, scheduled, manual)</td></tr>
<tr><td>⭐ <strong>Pipeline</strong></td><td>Toàn bộ quy trình CI/CD, deploy đến 1+ environments</td></tr>
<tr><td>⭐ <strong>Stage</strong></td><td>Cách tổ chức jobs trong pipeline (Build, Test, Deploy)</td></tr>
<tr><td>⭐ <strong>Job</strong></td><td>Chạy trên 1 agent, chứa 1+ steps</td></tr>
<tr><td>⭐ <strong>Step</strong></td><td>Building block nhỏ nhất: task hoặc script</td></tr>
<tr><td><strong>Task</strong></td><td>Script đóng gói sẵn (invoke REST API, publish artifact...)</td></tr>
<tr><td><strong>Artifact</strong></td><td>Files/packages output từ pipeline run</td></tr></tbody></table></div>

<h3 class="study-h3" id="2-loại-pipeline">⭐ 2 loại Pipeline</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Build Pipeline</strong></td><td>CI — compile, test, tạo artifacts</td></tr>
<tr><td><strong>Release Pipeline</strong></td><td>CD — deploy artifacts đến environments</td></tr></tbody></table></div>

<h3 class="study-h3" id="classic-ui-vs-yaml-pipelines">⭐ Classic UI vs YAML Pipelines</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Classic UI</th><th>YAML Pipelines</th></tr></thead><tbody><tr><td>Cấu hình</td><td>GUI drag-and-drop</td><td>YAML file trong repo</td></tr>
<tr><td>Build + Release</td><td><strong>Tách biệt</strong></td><td><strong>Unified</strong> (multi-stage)</td></tr>
<tr><td>Source control</td><td>❌ Không</td><td>✅ Có</td></tr>
<tr><td>Container jobs</td><td>❌ Không hỗ trợ</td><td>✅ Hỗ trợ</td></tr>
<tr><td>Tương lai</td><td>Sẽ bị phased out</td><td>✅ Hướng phát triển chính</td></tr>
<tr><td>Phù hợp</td><td>Legacy platforms</td><td>Modern platforms</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="agents">🖥️ Agents</h2>

<h3 class="study-h3" id="microsofthosted-vs-selfhosted-agents">⭐ Microsoft-hosted vs Self-hosted Agents</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Microsoft-hosted</th><th>Self-hosted</th></tr></thead><tbody><tr><td>Provision</td><td>Microsoft tự động tạo VM</td><td>User tự deploy và quản lý</td></tr>
<tr><td>OS</td><td>Ubuntu, Windows, macOS</td><td>Tùy chỉnh</td></tr>
<tr><td>Data persistence</td><td>❌ Không persist</td><td>✅ Cache giữa các runs</td></tr>
<tr><td>Maintenance</td><td>Microsoft lo</td><td>User tự lo</td></tr>
<tr><td>Permissions</td><td>Highest level mặc định</td><td>Tùy chỉnh</td></tr>
<tr><td>Software</td><td>Pre-defined packages</td><td>Tùy chỉnh hoàn toàn</td></tr>
<tr><td>Private targets</td><td>❌ Không truy cập trực tiếp</td><td>✅ Line of sight</td></tr></tbody></table></div>

<h3 class="study-h3" id="agent-capabilities-amp-demands">📌 Agent Capabilities &amp; Demands</h3>

<li class="study-li"><strong>Capabilities</strong>: Tự động detect (OS, apps, env vars) + User-defined</li>
<li class="study-li"><strong>Demands</strong>: Pipeline job yêu cầu agent phải có capabilities cụ thể</li>
<li class="study-li">Agent chỉ nhận job khi tất cả demands được satisfy</li>

<h3 class="study-h3" id="3-cách-dùng-docker-trong-pipelines">📌 3 cách dùng Docker trong Pipelines</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Cách</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Docker Agent</strong></td><td>Agent chạy trong container trên agentless system</td></tr>
<tr><td><strong>Container Jobs</strong></td><td>Job thực thi bên trong container image</td></tr>
<tr><td><strong>Docker Tasks</strong></td><td>Agent chạy docker binary để thực thi pipeline</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="release-management">🔄 Release Management</h2>

<h3 class="study-h3" id="tách-biệt-deployment-và-release">⭐ Tách biệt Deployment và Release</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Khái niệm</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Deployment</strong></td><td>Triển khai phần mềm lên environment</td></tr>
<tr><td><strong>Release</strong></td><td>Enable feature cho users (feature flags)</td></tr></tbody></table></div>

<p>📌 <strong>Quy trình:</strong></p>
<p>1. <strong>Build</strong> software → validate quality</p>
<p>2. <strong>Deploy</strong> software → validate runtime stability</p>
<p>3. <strong>Release</strong> feature → validate feature usage</p>

<h3 class="study-h3" id="deployment-strategies-trong-yaml">Deployment Strategies (trong YAML)</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Strategy</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Run once</strong></td><td>Deploy 1 lần</td></tr>
<tr><td><strong>Rolling</strong></td><td>Deploy dần từng batch</td></tr>
<tr><td><strong>Canary</strong></td><td>Deploy cho 1 phần nhỏ users trước</td></tr></tbody></table></div>

<h3 class="study-h3" id="release-pipeline-components">⭐ Release Pipeline Components</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Component</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Artifacts</strong></td><td>Build outputs (packages, images)</td></tr>
<tr><td><strong>Stages</strong></td><td>Environments: Dev → Staging → Production</td></tr>
<tr><td><strong>Gates</strong></td><td>Automated validations (health checks, tests)</td></tr>
<tr><td><strong>Approvals</strong></td><td>Manual approval trước khi deploy (⭐ Four Eyes Principle)</td></tr></tbody></table></div>

<h3 class="study-h3" id="four-eyes-principle">📌 Four Eyes Principle</h3>

<blockquote class="study-quote">Yêu cầu <strong>2 người</strong> approve trước khi thực hiện action (deploy to production).</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="build-configuration">🔧 Build Configuration</h2>

<h3 class="study-h3" id="build-triggers">Build Triggers</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Trigger</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Tích hợp liên tục (Continuous Integration)</strong></td><td>Trigger khi push code</td></tr>
<tr><td><strong>Branch Filters</strong></td><td>Chỉ trigger trên branches cụ thể</td></tr>
<tr><td><strong>Pull Request</strong></td><td>Trigger khi tạo PR</td></tr>
<tr><td><strong>Gated Check-in</strong></td><td>Build phải pass trước khi merge</td></tr>
<tr><td><strong>Scheduled</strong></td><td>Trigger theo lịch (nightly build)</td></tr></tbody></table></div>

<h3 class="study-h3" id="build-variables">Build Variables</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Custom Variables</strong></td><td>User-defined, dùng <code class="study-inline-code">\$(variablename)</code></td></tr>
<tr><td><strong>Built-in Variables</strong></td><td>System-provided (Build.SourceBranch, etc.)</td></tr>
<tr><td><strong>Secrets</strong></td><td>Encrypted sensitive data</td></tr>
<tr><td><strong>Environment Variables</strong></td><td>OS-level variables</td></tr></tbody></table></div>

<h3 class="study-h3" id="build-optimization">⭐ Build Optimization</h3>

<p>1. Enable <strong>parallel build execution</strong></p>
<p>2. Enable <strong>parallel test execution</strong></p>
<p>3. Dùng <strong>multipliers</strong> để scale builds over multiple agents</p>
<p>4. Chuyển integration tests sang <strong>release process</strong> thay vì build</p>
<p>5. Publish <strong>NuGet feed</strong> ở cuối build</p>

<h3 class="study-h3" id="3-loại-build-cho-mục-đích-khác-nhau">📌 3 loại Build cho mục đích khác nhau</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Build</th><th>Trigger</th><th>Nội dung</th></tr></thead><tbody><tr><td><strong>CI Build</strong></td><td>Push code</td><td>Compile + test nhanh</td></tr>
<tr><td><strong>Nightly Build</strong></td><td>Scheduled</td><td>Compile + regression + code analysis</td></tr>
<tr><td><strong>Release Build</strong></td><td>Manual</td><td>Full compile + test + config management + archive</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac">📦 Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)</h2>

<h3 class="study-h3" id="iac-trong-azure-devops">IaC trong Azure DevOps</h3>

<li class="study-li">Infrastructure defined in <strong>text files</strong> checked in version control</li>
<li class="study-li">Provision <strong>on demand</strong></li>
<li class="study-li">Improves: traceability, repeatability, cost efficiency</li>

<h3 class="study-h3" id="important-iac-artifacts">Important IaC Artifacts</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tool</th><th>Loại</th></tr></thead><tbody><tr><td><strong>ARM Templates</strong></td><td>Azure native</td></tr>
<tr><td><strong>PowerShell DSC</strong></td><td>Configuration management</td></tr>
<tr><td><strong>Bash/PowerShell Scripts</strong></td><td>General</td></tr>
<tr><td><strong>Chef recipes</strong></td><td>Configuration management</td></tr>
<tr><td><strong>Puppet modules</strong></td><td>Configuration management</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>Azure Boards</strong></td><td>Project management (Kanban, Backlog, Sprints)</td></tr>
<tr><td>⭐ <strong>Azure Repos</strong></td><td>Git repositories + Branch policies</td></tr>
<tr><td>⭐ <strong>Azure Pipelines</strong></td><td>CI/CD automation</td></tr>
<tr><td><strong>Azure Test Plans</strong></td><td>Testing solution</td></tr>
<tr><td><strong>Azure Artifacts</strong></td><td>Package management</td></tr>
<tr><td>⭐ <strong>Agent</strong></td><td>Machine thực thi pipeline jobs</td></tr>
<tr><td><strong>Agent Pool</strong></td><td>Nhóm agents</td></tr>
<tr><td><strong>Demands</strong></td><td>Yêu cầu capabilities từ agent</td></tr>
<tr><td>⭐ <strong>Stage</strong></td><td>Phân đoạn pipeline (Build/Test/Deploy)</td></tr>
<tr><td><strong>Gate</strong></td><td>Automated validation trước deploy</td></tr>
<tr><td>⭐ <strong>Approval</strong></td><td>Manual approval (four eyes principle)</td></tr>
<tr><td><strong>Deployment Group</strong></td><td>Nhóm máy target cho deployment</td></tr>
<tr><td><strong>YAML Pipeline</strong></td><td>Pipeline defined as code</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>Azure DevOps gồm những công cụ nào? Mô tả chức năng từng công cụ (Boards, Repos, Pipelines, Test Plans, Artifacts).</strong></p>
<p>2. ⭐ <strong>Phân biệt Build Pipeline và Release Pipeline.</strong></p>
<p>3. 🔥 <strong>Classic UI vs YAML Pipelines — khác nhau ở điểm nào?</strong></p>
<p>4. 🔥 <strong>Microsoft-hosted Agent vs Self-hosted Agent — khi nào dùng cái nào?</strong></p>
<p>5. 📌 <strong>Pipeline hierarchy gồm những thành phần nào? (Trigger → Stage → Job → Step → Task)</strong></p>
<p>6. 📌 <strong>Four Eyes Principle là gì?</strong></p>
<p>7. 📌 <strong>Tại sao cần tách biệt Deployment và Release?</strong></p>
<p>8. 📌 <strong>Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC) trong Azure DevOps giúp giải quyết vấn đề gì?</strong></p>
<p>9. <strong>So sánh Azure DevOps Pipelines với Jenkins và GitHub Actions.</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] 5 công cụ: Boards, Repos, Pipelines, Test Plans, Artifacts</li>
<li class="study-li">[ ] Traditional (Waterfall) vs Modern (Agile) delivery</li>
<li class="study-li">[ ] Pipeline: Trigger → Stage → Job → Step → Task</li>
<li class="study-li">[ ] Build Pipeline (CI) vs Release Pipeline (CD)</li>
<li class="study-li">[ ] Classic UI (GUI, tách biệt, phased out) vs YAML (code, unified, tương lai)</li>
<li class="study-li">[ ] Microsoft-hosted (auto, clean VM) vs Self-hosted (manual, persistent)</li>
<li class="study-li">[ ] Agent Capabilities &amp; Demands</li>
<li class="study-li">[ ] Build triggers: CI, PR, Gated, Scheduled</li>
<li class="study-li">[ ] Variables: Custom, Built-in, Secrets, Environment</li>
<li class="study-li">[ ] 3 loại build: CI, Nightly, Release</li>
<li class="study-li">[ ] Release: Deployment ≠ Release (feature flags)</li>
<li class="study-li">[ ] Approvals + Gates + Four Eyes Principle</li>
<li class="study-li">[ ] Deployment strategies: Run once, Rolling, Canary</li>
<li class="study-li">[ ] Docker: Agent, Container Jobs, Docker Tasks</li>
<li class="study-li">[ ] IaC: ARM Templates, PowerShell DSC, Scripts</li>
`
  },
  "ansible": {
    title: "Ansible",
    icon: "📦",
    fileName: "08_Ansible.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ Ansible là gì?","id":"ansible-là-gì"},{"level":3,"title":"⭐ Đặc điểm chính","id":"đặc-điểm-chính"},{"level":2,"title":"🏗️ Cách Ansible hoạt động","id":"cách-ansible-hoạt-động"},{"level":2,"title":"📦 Các thành phần chính","id":"các-thành-phần-chính"},{"level":3,"title":"⭐ Inventory","id":"inventory"},{"level":3,"title":"⭐ Modules","id":"modules"},{"level":3,"title":"📌 Run Command Modules (last resort)","id":"run-command-modules-last-resort"},{"level":3,"title":"⭐ Tasks","id":"tasks"},{"level":3,"title":"⭐ Handlers","id":"handlers"},{"level":3,"title":"⭐ Plays & Playbooks","id":"plays-playbooks"},{"level":3,"title":"📌 Playbook Keywords","id":"playbook-keywords"},{"level":2,"title":"🔧 Tính năng nâng cao","id":"tính-năng-nâng-cao"},{"level":3,"title":"Templates (Jinja2)","id":"templates-jinja2"},{"level":3,"title":"Loops","id":"loops"},{"level":3,"title":"Conditionals","id":"conditionals"},{"level":3,"title":"Tags","id":"tags"},{"level":3,"title":"Blocks","id":"blocks"},{"level":3,"title":"⭐ Roles","id":"roles"},{"level":3,"title":"📌 Ansible Galaxy","id":"ansible-galaxy"},{"level":2,"title":"📌 Ad-Hoc Commands","id":"adhoc-commands"},{"level":3,"title":"Discovered Facts","id":"discovered-facts"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="08-ansible-configuration-management">08 - Ansible (Configuration Management)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "Ansible Hands-on Introduction" – Jon Jozwiak</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>Ansible</strong> là gì và cách hoạt động (agentless, push-based).</li>
<li class="study-li">Nắm các khái niệm: <strong>Inventory, Modules, Tasks, Playbooks, Roles, Handlers</strong>.</li>
<li class="study-li">Biết cách viết Playbook YAML.</li>
<li class="study-li">Hiểu Jinja2 Templates, Loops, Conditionals, Tags, Blocks.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="ansible-là-gì">⭐ Ansible là gì?</h3>

<li class="study-li"><strong>Simple automation language</strong> mô tả IT infrastructure bằng Playbooks</li>
<li class="study-li"><strong>Automation engine</strong> chạy Playbooks</li>
<li class="study-li"><strong>Ansible Tower</strong> (nay là AWX): enterprise framework có UI và RESTful API</li>
<li class="study-li">Open-source, popular nhất trên GitHub cho automation</li>
<li class="study-li">900+ modules đi kèm sẵn</li>

<h3 class="study-h3" id="đặc-điểm-chính">⭐ Đặc điểm chính</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Đặc điểm</th><th>Mô tả</th></tr></thead><tbody><tr><td>🔥 <strong>Agentless</strong></td><td>Không cần cài agent trên managed nodes</td></tr>
<tr><td>🔥 <strong>Push-based</strong></td><td>Control node push config đến managed nodes qua SSH</td></tr>
<tr><td><strong>YAML-based</strong></td><td>Playbooks viết bằng YAML — dễ đọc</td></tr>
<tr><td><strong>Idempotent</strong></td><td>Chạy nhiều lần cho kết quả như nhau</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="cách-ansible-hoạt-động">🏗️ Cách Ansible hoạt động</h2>

<pre class="study-code"><code>┌──────────────┐
│ Control Node │  ──── SSH ────→  Managed Node 1
│  (Ansible)   │  ──── SSH ────→  Managed Node 2
│              │  ──── SSH ────→  Managed Node 3
│  Playbooks   │
│  Inventory   │
│  Modules     │
└──────────────┘</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="các-thành-phần-chính">📦 Các thành phần chính</h2>

<h3 class="study-h3" id="inventory">⭐ Inventory</h3>

<li class="study-li">Danh sách <strong>hosts (nodes)</strong> mà Ansible quản lý</li>
<li class="study-li">Có thể gộp thành <strong>Groups</strong></li>
<li class="study-li">Hỗ trợ <strong>variables</strong> riêng cho từng host/group</li>
<li class="study-li"><strong>Static</strong> (file INI/YAML) hoặc <strong>Dynamic</strong> (script lấy từ cloud API)</li>

<pre class="study-code"><code>[control]
control ansible_host=10.42.0.2

[web]
node-[1:3] ansible_host=10.42.0.[6:8]

[haproxy]
haproxy ansible_host=10.42.0.100

[all:vars]
ansible_user=vagrant
ansible_ssh_private_key_file=~/.vagrant.d/insecure_private_key</code></pre>

<h3 class="study-h3" id="modules">⭐ Modules</h3>

<li class="study-li"><strong>Code snippets</strong> được transfer đến target node và thực thi</li>
<li class="study-li">900+ modules đi kèm sẵn</li>
<li class="study-li">Ví dụ phổ biến:</li>


<div class="table-container"><table class="study-table"><thead><tr><th>Module</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">apt</code>/<code class="study-inline-code">yum</code></td><td>Quản lý packages</td></tr>
<tr><td><code class="study-inline-code">copy</code></td><td>Copy files</td></tr>
<tr><td><code class="study-inline-code">file</code></td><td>Quản lý files/directories</td></tr>
<tr><td><code class="study-inline-code">service</code></td><td>Quản lý services</td></tr>
<tr><td><code class="study-inline-code">template</code></td><td>Render config từ Jinja2 template</td></tr>
<tr><td><code class="study-inline-code">git</code></td><td>Clone repo</td></tr>
<tr><td><code class="study-inline-code">get_url</code></td><td>Download file từ URL</td></tr>
<tr><td><code class="study-inline-code">ping</code></td><td>Test connectivity</td></tr>
<tr><td><code class="study-inline-code">debug</code></td><td>In debug message</td></tr></tbody></table></div>

<h3 class="study-h3" id="run-command-modules-last-resort">📌 Run Command Modules (last resort)</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Module</th><th>Mô tả</th></tr></thead><tbody><tr><td><code class="study-inline-code">command</code></td><td>Chạy command trên host (secure, predictable)</td></tr>
<tr><td><code class="study-inline-code">shell</code></td><td>Chạy qua shell (/bin/sh), hỗ trợ pipes</td></tr>
<tr><td><code class="study-inline-code">script</code></td><td>Chạy local script trên remote node</td></tr>
<tr><td><code class="study-inline-code">raw</code></td><td>Thực thi mà không qua module subsystem</td></tr></tbody></table></div>

<p>⚠️ Run commands <strong>KHÔNG có concept desired state</strong> — chỉ dùng khi không có module phù hợp.</p>

<h3 class="study-h3" id="tasks">⭐ Tasks</h3>

<li class="study-li"><strong>Áp dụng 1 module</strong> để thực hiện 1 đơn vị công việc cụ thể</li>

<pre class="study-code"><code>tasks:
- name: httpd package is present
  yum:
    name: httpd
    state: latest

- name: latest index.html file is present
  copy:
    src: files/index.html
    dest: /var/www/html/

- name: restart httpd
  service:
    name: httpd
    state: restarted</code></pre>

<h3 class="study-h3" id="handlers">⭐ Handlers</h3>

<li class="study-li">Tasks <strong>đặc biệt</strong> chỉ chạy ở cuối play nếu được <strong>notify</strong> bởi task khác</li>
<li class="study-li">Dùng cho: restart services khi config thay đổi</li>

<pre class="study-code"><code>tasks:
- name: httpd package is present
  yum:
    name: httpd
    state: latest
  notify: restart httpd    # Trigger handler

handlers:
- name: restart httpd
  service:
    name: httpd
    state: restarted</code></pre>

<h3 class="study-h3" id="plays-amp-playbooks">⭐ Plays &amp; Playbooks</h3>

<li class="study-li"><strong>Play</strong>: tập hợp ordered tasks chạy trên host selection</li>
<li class="study-li"><strong>Playbook</strong>: file chứa 1+ plays</li>

<pre class="study-code"><code>---
- name: install and start apache
  hosts: web               # Host selector
  become: yes              # Privilege escalation (sudo)
  vars:
    http_port: 80          # Play variables
  tasks:
  - name: httpd package is present
    yum:
      name: httpd
      state: latest
  - name: latest index.html is present
    copy:
      src: files/index.html
      dest: /var/www/html/</code></pre>

<h3 class="study-h3" id="playbook-keywords">📌 Playbook Keywords</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Keyword</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">name</code></td><td>Tên mô tả play/task</td></tr>
<tr><td><code class="study-inline-code">hosts</code></td><td>Nhóm hosts để chạy</td></tr>
<tr><td><code class="study-inline-code">become</code></td><td>Escalate privileges (sudo)</td></tr>
<tr><td><code class="study-inline-code">vars</code></td><td>Khai báo biến</td></tr>
<tr><td><code class="study-inline-code">tasks</code></td><td>Danh sách tasks</td></tr>
<tr><td><code class="study-inline-code">handlers</code></td><td>Tasks chạy khi được notify</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="tính-năng-nâng-cao">🔧 Tính năng nâng cao</h2>

<h3 class="study-h3" id="templates-jinja2">Templates (Jinja2)</h3>

<li class="study-li">Dynamically generate config files từ variables</li>
<li class="study-li">File <code class="study-inline-code">.j2</code> sử dụng Jinja2 syntax</li>

<h3 class="study-h3" id="loops">Loops</h3>

<pre class="study-code"><code>- yum:
    name: "{{ item }}"
    state: latest
  with_items:
  - httpd
  - mod_wsgi</code></pre>

<h3 class="study-h3" id="conditionals">Conditionals</h3>

<pre class="study-code"><code>- yum:
    name: httpd
    state: latest
  when: ansible_os_family == "RedHat"</code></pre>

<h3 class="study-h3" id="tags">Tags</h3>

<li class="study-li">Chạy <strong>subset</strong> của playbook theo yêu cầu</li>

<pre class="study-code"><code>- yum:
    name: httpd
    state: latest
  tags:
    - packages</code></pre>

<h3 class="study-h3" id="blocks">Blocks</h3>

<li class="study-li">Nhóm tasks logic + áp dụng chung conditionals</li>

<h3 class="study-h3" id="roles">⭐ Roles</h3>

<li class="study-li">Package <strong>closely related Ansible content</strong> để chia sẻ và tái sử dụng</li>
<li class="study-li">Cấu trúc thư mục chuẩn:</li>

<pre class="study-code"><code>roles/
  common/
    files/       # Static files
    templates/   # Jinja2 templates
    tasks/       # Task definitions
    handlers/    # Handler definitions
    vars/        # Role variables
    defaults/    # Default variables
    meta/        # Role metadata</code></pre>

<pre class="study-code"><code># site.yml
---
- hosts: web
  roles:
    - common
    - apache</code></pre>

<h3 class="study-h3" id="ansible-galaxy">📌 Ansible Galaxy</h3>

<li class="study-li">Hub tìm, chia sẻ và tái sử dụng Ansible content (roles)</li>
<li class="study-li">URL: galaxy.ansible.com</li>

<hr class="study-hr">

<h2 class="study-h2" id="adhoc-commands">📌 Ad-Hoc Commands</h2>

<p>Chạy nhanh 1 task mà không cần playbook:</p>

<pre class="study-code"><code>ansible all -m ping                        # Test connectivity
ansible localhost -m setup                  # Hiển thị facts
ansible web -m command -a "uptime"          # Chạy command</code></pre>

<h3 class="study-h3" id="discovered-facts">Discovered Facts</h3>

<li class="study-li">Thông tin tự động thu thập từ host (IP, OS, RAM...)</li>
<li class="study-li">Lưu dạng variables, dùng trong plays</li>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>Playbook</strong></td><td>File YAML chứa plays</td></tr>
<tr><td>⭐ <strong>Play</strong></td><td>Tập hợp tasks chạy trên nhóm hosts</td></tr>
<tr><td>⭐ <strong>Task</strong></td><td>1 module thực hiện 1 công việc</td></tr>
<tr><td>⭐ <strong>Module</strong></td><td>Code chạy trên target node</td></tr>
<tr><td>⭐ <strong>Inventory</strong></td><td>Danh sách hosts/groups</td></tr>
<tr><td>⭐ <strong>Role</strong></td><td>Package tái sử dụng Ansible content</td></tr>
<tr><td><strong>Handler</strong></td><td>Task chạy khi được notify</td></tr>
<tr><td><strong>Facts</strong></td><td>Thông tin tự động thu thập từ host</td></tr>
<tr><td><strong>Jinja2</strong></td><td>Template engine dùng trong Ansible</td></tr>
<tr><td><strong>Ansible Galaxy</strong></td><td>Hub chia sẻ roles</td></tr>
<tr><td><strong>Ad-hoc command</strong></td><td>Chạy 1 task nhanh không cần playbook</td></tr>
<tr><td><strong>Idempotent</strong></td><td>Chạy nhiều lần cho kết quả giống nhau</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>Ansible là gì? Hoạt động theo mô hình nào (agentless, push-based)?</strong></p>
<p>2. ⭐ <strong>Playbook, Play, Task, Module quan hệ với nhau như thế nào?</strong></p>
<p>3. 🔥 <strong>Inventory là gì? Phân biệt Static và Dynamic inventory.</strong></p>
<p>4. 📌 <strong>Handler là gì? Khi nào handler được thực thi?</strong></p>
<p>5. 📌 <strong>Role là gì? Cấu trúc thư mục của Role gồm những gì?</strong></p>
<p>6. 📌 <strong>Idempotent nghĩa là gì trong context Ansible?</strong></p>
<p>7. <strong>Nêu 5 modules phổ biến và chức năng.</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] Ansible: agentless, push-based, YAML playbooks</li>
<li class="study-li">[ ] Control Node → SSH → Managed Nodes</li>
<li class="study-li">[ ] Inventory: static (INI/YAML) hoặc dynamic</li>
<li class="study-li">[ ] Module: code chạy trên target (yum, copy, service, template...)</li>
<li class="study-li">[ ] Task: áp dụng 1 module</li>
<li class="study-li">[ ] Handler: task đặc biệt, chạy khi notify (service restart)</li>
<li class="study-li">[ ] Playbook &gt; Play &gt; Tasks</li>
<li class="study-li">[ ] become: yes = sudo privilege escalation</li>
<li class="study-li">[ ] Jinja2 templates, Loops (with_items), Conditionals (when)</li>
<li class="study-li">[ ] Roles: tái sử dụng, cấu trúc thư mục chuẩn</li>
<li class="study-li">[ ] Ansible Galaxy: hub chia sẻ roles</li>
<li class="study-li">[ ] Ad-hoc commands: chạy nhanh 1 task</li>
<li class="study-li">[ ] Facts: thông tin tự động từ host</li>
`
  },
  "argocd": {
    title: "ArgoCD & GitOps",
    icon: "🔄",
    fileName: "09_ArgoCD_GitOps.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Các khái niệm chính","id":"các-khái-niệm-chính"},{"level":3,"title":"⭐ GitOps là gì?","id":"gitops-là-gì"},{"level":3,"title":"⭐ Tại sao cần GitOps?","id":"tại-sao-cần-gitops"},{"level":3,"title":"⭐ Push vs Pull Model","id":"push-vs-pull-model"},{"level":2,"title":"🏗️ ArgoCD là gì?","id":"argocd-là-gì"},{"level":3,"title":"⭐ ArgoCD vs Traditional CD","id":"argocd-vs-traditional-cd"},{"level":3,"title":"⭐ Lợi ích ArgoCD","id":"lợi-ích-argocd"},{"level":2,"title":"🏗️ Kiến trúc ArgoCD","id":"kiến-trúc-argocd"},{"level":3,"title":"⭐ 3 Thành phần chính","id":"3-thành-phần-chính"},{"level":3,"title":"Additional Components","id":"additional-components"},{"level":2,"title":"📦 Core Concepts","id":"core-concepts"},{"level":3,"title":"⭐ Application","id":"application"},{"level":3,"title":"📌 3 cách tạo Application","id":"3-cách-tạo-application"},{"level":3,"title":"⭐ Desired State vs Actual State","id":"desired-state-vs-actual-state"},{"level":3,"title":"⭐ Sync","id":"sync"},{"level":3,"title":"⭐ Refresh (Compare)","id":"refresh-compare"},{"level":2,"title":"🔧 Application Source Tools","id":"application-source-tools"},{"level":3,"title":"ArgoCD hỗ trợ các tools:","id":"argocd-hỗ-trợ-các-tools"},{"level":3,"title":"Helm Options","id":"helm-options"},{"level":3,"title":"Kustomize Options","id":"kustomize-options"},{"level":2,"title":"📁 Projects","id":"projects"},{"level":3,"title":"⭐ Project là gì?","id":"project-là-gì"},{"level":3,"title":"Project controls:","id":"project-controls"},{"level":3,"title":"Default Project","id":"default-project"},{"level":2,"title":"🔐 Installation","id":"installation"},{"level":3,"title":"3 kiểu cài đặt","id":"3-kiểu-cài-đặt"},{"level":3,"title":"Truy cập ArgoCD Server","id":"truy-cập-argocd-server"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="09-argocd-amp-gitops">09 - ArgoCD &amp; GitOps</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "ArgoCD" – Muhammad Abusaa</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>GitOps</strong> là gì và tại sao cần.</li>
<li class="study-li">Phân biệt <strong>Push model</strong> vs <strong>Pull model</strong> trong CD.</li>
<li class="study-li">Nắm kiến trúc ArgoCD: API Server, Repo Server, Application Controller.</li>
<li class="study-li">Hiểu các core concepts: Application, Project, Sync, Refresh.</li>
<li class="study-li">Biết các tool sources: Helm, Kustomize, Directory YAML, Jsonnet.</li>

<hr class="study-hr">

<h2 class="study-h2" id="các-khái-niệm-chính">📚 Các khái niệm chính</h2>

<h3 class="study-h3" id="gitops-là-gì">⭐ GitOps là gì?</h3>

<p>GitOps là phương pháp DevOps sử dụng <strong>Git làm single source of truth</strong> cho cả infrastructure và application. Gồm 3 trụ cột:</p>

<p>1. 🔥 <strong>Infrastructure/Configuration as Code</strong> — mọi thứ lưu trong Git</p>
<p>2. 🔥 <strong>Collaboration + Code Review</strong> — thay đổi qua PR/merge</p>
<p>3. 🔥 <strong>CI/CD Pipelines</strong> — tự động hóa build, test, deploy</p>

<h3 class="study-h3" id="tại-sao-cần-gitops">⭐ Tại sao cần GitOps?</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Vấn đề trước đó</th><th>GitOps giải quyết</th></tr></thead><tbody><tr><td>Manually tạo/cấu hình resources</td><td>Versioned IaC trong Git</td></tr>
<tr><td>Không reproduce được infrastructure</td><td>Collaboration qua code reviews</td></tr>
<tr><td>IaC có nhưng apply thủ công</td><td>CI: automated validation + tests</td></tr>
<tr><td>Không traceability</td><td>CD: automated deployment</td></tr>
<tr><td>Bảo mật kém (nhiều người truy cập trực tiếp)</td><td>Chỉ CD system truy cập cluster</td></tr>
<tr><td>Rollback phức tạp</td><td><strong>Git revert</strong> = instant rollback</td></tr></tbody></table></div>

<h3 class="study-h3" id="push-vs-pull-model">⭐ Push vs Pull Model</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Push Model</th><th>Pull Model</th></tr></thead><tbody><tr><td>Ai deploy?</td><td>CI/CD system <strong>push</strong> vào cluster</td><td>Controller trong cluster <strong>pull</strong> từ Git</td></tr>
<tr><td>Ví dụ</td><td>Jenkins, GitHub Actions</td><td>⭐ <strong>ArgoCD</strong>, Flux</td></tr>
<tr><td>Security</td><td>CD system cần credentials vào cluster</td><td>Controller đã ở trong cluster</td></tr>
<tr><td>Network</td><td>Mở kết nối từ CI/CD → cluster</td><td>Không cần mở inbound</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="argocd-là-gì">🏗️ ArgoCD là gì?</h2>

<li class="study-li"><strong>GitOps CD tool cho Kubernetes</strong> sử dụng <strong>Pull model</strong></li>
<li class="study-li">ArgoCD <strong>KHÔNG phải CI tool</strong> — chỉ làm CD</li>
<li class="study-li">Git Repo (manifests) → ArgoCD → Deploy vào K8s cluster</li>

<h3 class="study-h3" id="argocd-vs-traditional-cd">⭐ ArgoCD vs Traditional CD</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Traditional CD (Push)</th><th>ArgoCD (Pull)</th></tr></thead><tbody><tr><td>Cần cài kubectl, helm trên CI agents</td><td>Không cần — ArgoCD tự pull</td></tr>
<tr><td>Cấu hình kubeconfig trên CI system</td><td>ArgoCD chạy trong cluster</td></tr>
<tr><td>Mở network CI → K8s cluster ⚠️</td><td>Controller trong cluster tự kết nối Git</td></tr>
<tr><td><code class="study-inline-code">kubectl apply</code> từ bên ngoài</td><td>ArgoCD tự detect changes → sync</td></tr></tbody></table></div>

<h3 class="study-h3" id="lợi-ích-argocd">⭐ Lợi ích ArgoCD</h3>

<li class="study-li"><strong>State Visibility</strong>: hiển thị sync status, health status, real-time updates</li>
<li class="study-li"><strong>Git as source of truth</strong>: chỉ update Git code</li>
<li class="study-li"><strong>Cụm (Cluster) sync</strong>: giữ cluster luôn đồng bộ với Git</li>
<li class="study-li"><strong>Easy rollback</strong>: git revert</li>
<li class="study-li"><strong>Security</strong>: chỉ ArgoCD truy cập cluster</li>
<li class="study-li"><strong>Disaster recovery</strong>: dễ dàng deploy cùng apps lên cluster khác</li>

<hr class="study-hr">

<h2 class="study-h2" id="kiến-trúc-argocd">🏗️ Kiến trúc ArgoCD</h2>

<h3 class="study-h3" id="3-thành-phần-chính">⭐ 3 Thành phần chính</h3>

<pre class="study-code"><code>┌──────────────────────────────────────┐
│           K8s Cụm (Cluster)                 │
│                                       │
│  ┌────────────────┐                   │
│  │ API/Web Server │ ← UI, CLI, REST   │
│  └───────┬────────┘                   │
│          │                            │
│  ┌───────┴────────┐   ┌────────────┐ │
│  │ Repo Server    │   │ Application│ │
│  │ (Clone Git)    │──→│ Controller │ │
│  └────────────────┘   └─────┬──────┘ │
│                              │        │
│                         K8s API       │
│                     (Watch/Deploy)    │
└──────────────────────────────────────┘</code></pre>


<div class="table-container"><table class="study-table"><thead><tr><th>Component</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <strong>API/Web Server</strong></td><td>gRPC/REST API cho UI và CLI. Quản lý apps (CRUD), sync, rollback, auth</td></tr>
<tr><td>🔥 <strong>Repo Server</strong></td><td>Clone Git repos, generate K8s manifests</td></tr>
<tr><td>🔥 <strong>Application Controller</strong></td><td>K8s controller liên tục monitor apps, so sánh <strong>desired state</strong> (Git) vs <strong>actual state</strong> (cluster). Detect OutOfSync → corrective action</td></tr></tbody></table></div>

<h3 class="study-h3" id="additional-components">Additional Components</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Component</th><th>Chức năng</th></tr></thead><tbody><tr><td><strong>Redis</strong></td><td>Caching</td></tr>
<tr><td><strong>Dex</strong></td><td>Identity service cho external identity providers</td></tr>
<tr><td><strong>ApplicationSet Controller</strong></td><td>Tự động generate ArgoCD Applications</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="core-concepts">📦 Core Concepts</h2>

<h3 class="study-h3" id="application">⭐ Application</h3>

<li class="study-li">K8s resource object đại diện cho 1 deployed application</li>
<li class="study-li">Gồm 2 phần:</li>
<li class="study-li-nested"><strong>Source</strong>: Git repo, revision, path (manifests)</li>
<li class="study-li-nested"><strong>Destination</strong>: target cluster + namespace</li>

<pre class="study-code"><code>apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: guestbook
  namespace: argocd
spec:
  destination:
    namespace: guestbook
    server: "https://kubernetes.default.svc"
  project: default
  source:
    path: guestbook
    repoURL: "https://github.com/argoproj/argocd-example-apps.git"
    targetRevision: HEAD</code></pre>

<h3 class="study-h3" id="3-cách-tạo-application">📌 3 cách tạo Application</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Cách</th><th>Dùng khi</th></tr></thead><tbody><tr><td>⭐ <strong>Declarative (YAML)</strong></td><td>Khuyến nghị — <code class="study-inline-code">kubectl apply -f</code></td></tr>
<tr><td><strong>Web UI</strong></td><td>Trực quan, nhanh</td></tr>
<tr><td><strong>CLI</strong></td><td><code class="study-inline-code">argocd app create ...</code> — CI automation</td></tr></tbody></table></div>

<h3 class="study-h3" id="desired-state-vs-actual-state">⭐ Desired State vs Actual State</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Khái niệm</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Desired state</strong></td><td>Mô tả trong Git (manifests)</td></tr>
<tr><td><strong>Actual state</strong></td><td>Những gì thực sự đang chạy trong cluster</td></tr></tbody></table></div>

<h3 class="study-h3" id="sync">⭐ Sync</h3>

<li class="study-li">Quá trình đưa <strong>actual state = desired state</strong></li>
<li class="study-li">ArgoCD detect OutOfSync → có thể auto-sync hoặc manual sync</li>

<h3 class="study-h3" id="refresh-compare">⭐ Refresh (Compare)</h3>

<li class="study-li">So sánh code mới nhất trong Git với live state</li>
<li class="study-li">ArgoCD <strong>tự động refresh mỗi 3 phút</strong></li>

<hr class="study-hr">

<h2 class="study-h2" id="application-source-tools">🔧 Application Source Tools</h2>

<h3 class="study-h3" id="argocd-hỗ-trợ-các-tools">ArgoCD hỗ trợ các tools:</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tool</th><th>Detect khi</th><th>Mô tả</th></tr></thead><tbody><tr><td>⭐ <strong>Helm Charts</strong></td><td>Có <code class="study-inline-code">Chart.yaml</code></td><td>Template-based K8s manifests</td></tr>
<tr><td>⭐ <strong>Kustomize</strong></td><td>Có <code class="study-inline-code">kustomization.yaml</code></td><td>Overlay customization</td></tr>
<tr><td>⭐ <strong>Directory YAML</strong></td><td>Không có Chart/Kustomize</td><td>Plain YAML files</td></tr>
<tr><td><strong>Jsonnet</strong></td><td>Jsonnet files</td><td>Data templating</td></tr></tbody></table></div>

<h3 class="study-h3" id="helm-options">Helm Options</h3>

<li class="study-li"><code class="study-inline-code">releaseName</code>: override release name</li>
<li class="study-li"><code class="study-inline-code">valuesFiles</code>: chỉ định values files</li>
<li class="study-li"><code class="study-inline-code">parameters</code>: override values</li>
<li class="study-li">Source: Git repo hoặc Helm repo</li>

<h3 class="study-h3" id="kustomize-options">Kustomize Options</h3>

<li class="study-li"><code class="study-inline-code">namePrefix</code>/<code class="study-inline-code">nameSuffix</code>: thêm prefix/suffix cho resource names</li>
<li class="study-li"><code class="study-inline-code">images</code>: override container images</li>
<li class="study-li"><code class="study-inline-code">commonLabels</code>/<code class="study-inline-code">commonAnnotations</code></li>
<li class="study-li"><code class="study-inline-code">version</code>: chỉ định kustomize version</li>

<hr class="study-hr">

<h2 class="study-h2" id="projects">📁 Projects</h2>

<h3 class="study-h3" id="project-là-gì">⭐ Project là gì?</h3>

<li class="study-li"><strong>Logical grouping</strong> of applications</li>
<li class="study-li">Dùng khi ArgoCD phục vụ <strong>nhiều teams</strong></li>

<h3 class="study-h3" id="project-controls">Project controls:</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Control</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>sourceRepos</strong></td><td>Chỉ cho phép repos cụ thể (trusted)</td></tr>
<tr><td><strong>destinations</strong></td><td>Giới hạn clusters + namespaces</td></tr>
<tr><td><strong>clusterResourceWhitelist</strong></td><td>Cho phép cluster-scoped resources</td></tr>
<tr><td><strong>namespaceResourceWhitelist</strong></td><td>Cho phép namespace-scoped resources</td></tr>
<tr><td><strong>Roles</strong></td><td>Policies/permissions cho CI systems hoặc OIDC groups</td></tr></tbody></table></div>

<h3 class="study-h3" id="default-project">Default Project</h3>

<li class="study-li">Tạo tự động khi cài ArgoCD, cho phép mọi source/destination</li>

<hr class="study-hr">

<h2 class="study-h2" id="installation">🔐 Installation</h2>

<h3 class="study-h3" id="3-kiểu-cài-đặt">3 kiểu cài đặt</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Kiểu</th><th>Dùng khi</th></tr></thead><tbody><tr><td><strong>Non-HA</strong> (mặc định)</td><td>Dev/testing</td></tr>
<tr><td><strong>HA</strong></td><td>⭐ Production (≥3 worker nodes)</td></tr>
<tr><td><strong>Core</strong> (Light)</td><td>Chỉ admin dùng, không có UI</td></tr></tbody></table></div>

<h3 class="study-h3" id="truy-cập-argocd-server">Truy cập ArgoCD Server</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Cách</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>LoadBalancer</strong></td><td>Expose service type LoadBalancer</td></tr>
<tr><td><strong>Ingress</strong></td><td>Tạo ingress resource</td></tr>
<tr><td><strong>Port-forward</strong></td><td><code class="study-inline-code">kubectl port-forward svc/argocd-server -n argocd 8080:443</code></td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>GitOps</strong></td><td>Git as single source of truth cho infra + app</td></tr>
<tr><td>⭐ <strong>Pull Model</strong></td><td>Controller trong cluster pull config từ Git</td></tr>
<tr><td>⭐ <strong>Push Model</strong></td><td>CI/CD push config vào cluster</td></tr>
<tr><td>⭐ <strong>ArgoCD</strong></td><td>GitOps CD tool cho K8s (pull model)</td></tr>
<tr><td>⭐ <strong>Application</strong></td><td>CRD: source (Git) + destination (cluster)</td></tr>
<tr><td>⭐ <strong>Sync</strong></td><td>Đồng bộ actual state = desired state</td></tr>
<tr><td><strong>Refresh</strong></td><td>Compare Git vs live state (mỗi 3 phút)</td></tr>
<tr><td><strong>Project</strong></td><td>Grouping apps + access restrictions</td></tr>
<tr><td><strong>Repo Server</strong></td><td>Clone Git, generate manifests</td></tr>
<tr><td><strong>Application Controller</strong></td><td>Monitor + deploy + detect OutOfSync</td></tr>
<tr><td><strong>Desired State</strong></td><td>Trạng thái mong muốn (Git)</td></tr>
<tr><td><strong>Actual State</strong></td><td>Trạng thái thực tế (cluster)</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>GitOps là gì? Nêu 3 trụ cột chính.</strong></p>
<p>2. ⭐ <strong>Phân biệt Push model và Pull model trong CD.</strong></p>
<p>3. ⭐ <strong>ArgoCD là gì? Kiến trúc gồm những thành phần nào?</strong></p>
<p>4. 🔥 <strong>ArgoCD khác gì Traditional CD tools (Jenkins, GitHub Actions)?</strong></p>
<p>5. 🔥 <strong>Desired state vs Actual state? Sync là gì?</strong></p>
<p>6. 📌 <strong>ArgoCD Application gồm 2 phần gì? (Source + Destination)</strong></p>
<p>7. 📌 <strong>Project trong ArgoCD dùng để làm gì?</strong></p>
<p>8. 📌 <strong>ArgoCD hỗ trợ những source tools nào? (Helm, Kustomize, Directory, Jsonnet)</strong></p>
<p>9. <strong>Tại sao Pull model an toàn hơn Push model?</strong></p>
<p>10. <strong>Refresh hoạt động như thế nào? ArgoCD tự refresh mỗi bao lâu?</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] GitOps = Git as source of truth + IaC + CI/CD</li>
<li class="study-li">[ ] Push model (Jenkins) vs Pull model (ArgoCD)</li>
<li class="study-li">[ ] ArgoCD = GitOps CD cho K8s, KHÔNG phải CI tool</li>
<li class="study-li">[ ] 3 components: API Server, Repo Server, Application Controller</li>
<li class="study-li">[ ] Application = Source (Git) + Destination (Cụm (Cluster)/Namespace)</li>
<li class="study-li">[ ] Desired state (Git) vs Actual state (cluster)</li>
<li class="study-li">[ ] Sync = actual → desired; Refresh = compare mỗi 3 phút</li>
<li class="study-li">[ ] Source tools: Helm, Kustomize, Directory YAML, Jsonnet</li>
<li class="study-li">[ ] Project: grouping apps + access restrictions</li>
<li class="study-li">[ ] 3 cách tạo app: YAML (recommended), Web UI, CLI</li>
<li class="study-li">[ ] Installation: Non-HA, HA (prod), Core (light)</li>
<li class="study-li">[ ] Security: chỉ ArgoCD truy cập cluster, rollback = git revert</li>
`
  },
  "terraform": {
    title: "Terraform & CloudFormation",
    icon: "🏗️",
    fileName: "10_Terraform_CloudFormation.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC) là gì?","id":"cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac-là-gì"},{"level":3,"title":"⭐ Định nghĩa","id":"định-nghĩa"},{"level":3,"title":"⭐ Lợi ích IaC","id":"lợi-ích-iac"},{"level":3,"title":"Phân loại IaC Tools","id":"phân-loại-iac-tools"},{"level":2,"title":"🏗️ Terraform","id":"terraform"},{"level":3,"title":"⭐ Terraform là gì?","id":"terraform-là-gì"},{"level":3,"title":"⭐ Terraform Workflow","id":"terraform-workflow"},{"level":3,"title":"⭐ Terraform Architecture","id":"terraform-architecture"},{"level":3,"title":"⭐ Providers (Plugins)","id":"providers-plugins"},{"level":3,"title":"⭐ State File","id":"state-file"},{"level":3,"title":"⭐ Backends","id":"backends"},{"level":3,"title":"⭐ Modules","id":"modules"},{"level":3,"title":"Provisioners","id":"provisioners"},{"level":3,"title":"📌 Terraform Sensitive Information","id":"terraform-sensitive-information"},{"level":2,"title":"☁️ AWS CloudFormation","id":"aws-cloudformation"},{"level":3,"title":"⭐ CloudFormation là gì?","id":"cloudformation-là-gì"},{"level":3,"title":"⭐ Template Anatomy","id":"template-anatomy"},{"level":3,"title":"⭐ Key Concepts","id":"key-concepts"},{"level":3,"title":"Intrinsic Functions phổ biến","id":"intrinsic-functions-phổ-biến"},{"level":3,"title":"AWS Developer Tools (CI/CD)","id":"aws-developer-tools-cicd"},{"level":2,"title":"🔀 So sánh quan trọng","id":"so-sánh-quan-trọng"},{"level":3,"title":"⭐ Terraform vs CloudFormation","id":"terraform-vs-cloudformation"},{"level":3,"title":"⭐ Terraform vs Ansible vs CloudFormation","id":"terraform-vs-ansible-vs-cloudformation"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="10-cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-terraform-amp-aws-cloudformation">10 - Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (Terraform &amp; AWS CloudFormation)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide Terraform (Viktor Turbinskii) + AWS CloudFormation (Kalyan Reddy Daida)</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)</strong> là gì và tại sao cần.</li>
<li class="study-li">Nắm vững <strong>Terraform</strong>: HCL, Providers, State, Modules, Workflow.</li>
<li class="study-li">Hiểu <strong>AWS CloudFormation</strong>: Stacks, Templates, Resources, Nested Stacks.</li>
<li class="study-li">So sánh Terraform vs CloudFormation vs Ansible.</li>

<hr class="study-hr">

<h2 class="study-h2" id="cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac-là-gì">📚 Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC) là gì?</h2>

<h3 class="study-h3" id="định-nghĩa">⭐ Định nghĩa</h3>

<p>IaC = quản lý &amp; provision infrastructure thông qua <strong>code/files</strong> thay vì thao tác thủ công.</p>

<h3 class="study-h3" id="lợi-ích-iac">⭐ Lợi ích IaC</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Lợi ích</th><th>Mô tả</th></tr></thead><tbody><tr><td>🔥 <strong>Reproducibility</strong></td><td>Tái tạo chính xác infrastructure</td></tr>
<tr><td>🔥 <strong>Version control</strong></td><td>Track changes qua Git</td></tr>
<tr><td><strong>Consistency</strong></td><td>Tránh inconsistencies giữa environments</td></tr>
<tr><td><strong>Automation</strong></td><td>Giảm manual intervention, human error</td></tr>
<tr><td><strong>Speed</strong></td><td>Provision nhanh hơn so với thủ công</td></tr>
<tr><td><strong>Cost efficiency</strong></td><td>Tối ưu tài nguyên</td></tr></tbody></table></div>

<h3 class="study-h3" id="phân-loại-iac-tools">Phân loại IaC Tools</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Loại</th><th>Tools</th><th>Đặc điểm</th></tr></thead><tbody><tr><td>⭐ <strong>Provisioning</strong></td><td>Terraform, CloudFormation</td><td>Tạo/quản lý infrastructure resources</td></tr>
<tr><td><strong>Configuration Mgmt</strong></td><td>Ansible, Puppet, Chef</td><td>Cấu hình software trên servers</td></tr>
<tr><td><strong>Scripting</strong></td><td>Bash, PowerShell, Python</td><td>Custom, error-prone</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="terraform">🏗️ Terraform</h2>

<h3 class="study-h3" id="terraform-là-gì">⭐ Terraform là gì?</h3>

<li class="study-li"><strong>Provisioning declarative tool</strong> dựa trên IaC paradigm</li>
<li class="study-li">Dùng ngôn ngữ riêng: <strong>HCL</strong> (HashiCorp Configuration Language)</li>
<li class="study-li">Viết bằng <strong>Golang</strong>, open-source (HashiCorp)</li>
<li class="study-li"><strong>Multi-cloud</strong>: hỗ trợ 125+ providers (AWS, Azure, GCP, K8s, Docker...)</li>
<li class="study-li">Plugin-based architecture</li>

<h3 class="study-h3" id="terraform-workflow">⭐ Terraform Workflow</h3>

<pre class="study-code"><code>terraform init  →  terraform plan  →  terraform apply  →  terraform destroy
   (Khởi tạo)      (Xem trước)        (Áp dụng)           (Hủy)</code></pre>


<div class="table-container"><table class="study-table"><thead><tr><th>Command</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <code class="study-inline-code">terraform init</code></td><td>Tải providers/plugins, khởi tạo backend, parse configs</td></tr>
<tr><td>🔥 <code class="study-inline-code">terraform plan</code></td><td>So sánh desired state vs current state, hiển thị changes</td></tr>
<tr><td>🔥 <code class="study-inline-code">terraform apply</code></td><td>Thực thi changes, cập nhật state</td></tr>
<tr><td><code class="study-inline-code">terraform destroy</code></td><td>Xóa toàn bộ resources</td></tr>
<tr><td><code class="study-inline-code">terraform fmt</code></td><td>Format code</td></tr>
<tr><td><code class="study-inline-code">terraform validate</code></td><td>Validate syntax</td></tr>
<tr><td><code class="study-inline-code">terraform state</code></td><td>Quản lý state file (list, show, mv, rm)</td></tr></tbody></table></div>

<h3 class="study-h3" id="terraform-architecture">⭐ Terraform Architecture</h3>

<pre class="study-code"><code>┌─────────────────┐
                    │  Terraform Core  │
                    │  (HCL Parser +   │
                    │   Graph Engine)  │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ AWS      │  │ Azure    │  │ GCP      │
        │ Provider │  │ Provider │  │ Provider │
        └──────────┘  └──────────┘  └──────────┘</code></pre>

<h3 class="study-h3" id="providers-plugins">⭐ Providers (Plugins)</h3>

<li class="study-li"><strong>Abstraction layer</strong> trên upstream API</li>
<li class="study-li">Thực hiện CRUD operations cho resources</li>
<li class="study-li">125+ providers: AWS, Azure, GCP, Docker, Kubernetes, GitHub...</li>
<li class="study-li">Có thể viết <strong>Custom Providers</strong></li>

<h3 class="study-h3" id="state-file">⭐ State File</h3>

<li class="study-li">Lưu <strong>trạng thái hiện tại</strong> của infrastructure</li>
<li class="study-li">Format: JSON (<code class="study-inline-code">terraform.tfstate</code>)</li>
<li class="study-li">⚠️ <strong>KHÔNG edit thủ công!</strong></li>
<li class="study-li">Cần: <strong>Backup</strong>, <strong>Versioning</strong>, <strong>Encryption at rest</strong></li>

<h3 class="study-h3" id="backends">⭐ Backends</h3>

<li class="study-li">Nơi lưu trữ state file</li>
<li class="study-li">Hỗ trợ: AWS S3, Azure Blob, Google Cloud Storage</li>
<li class="study-li">Tính năng: <strong>Locking</strong> (tránh concurrent changes), <strong>Encryption</strong>, <strong>Workspaces</strong></li>

<h3 class="study-h3" id="modules">⭐ Modules</h3>

<li class="study-li"><strong>Code reuse</strong>: đóng gói resources thành package tái sử dụng</li>
<li class="study-li">Versioning, encapsulation</li>
<li class="study-li"><strong>Module Registry</strong>: kho chia sẻ modules cộng đồng</li>

<h3 class="study-h3" id="provisioners">Provisioners</h3>

<li class="study-li">Chạy code <strong>locally hoặc remotely</strong> khi resource được tạo</li>
<li class="study-li">Types: <code class="study-inline-code">file</code>, <code class="study-inline-code">local-exec</code>, <code class="study-inline-code">remote-exec</code></li>
<li class="study-li">⚠️ Nếu provisioner fail → resource bị <strong>tainted</strong> (sẽ re-create lần apply tiếp)</li>

<h3 class="study-h3" id="terraform-sensitive-information">📌 Terraform Sensitive Information</h3>

<li class="study-li">State file và plan file <strong>KHÔNG encrypted</strong> mặc định</li>
<li class="study-li">Dùng: KMS, AWS Secrets Manager, Vault</li>
<li class="study-li"><code class="study-inline-code">sensitive = true</code> cho outputs</li>
<li class="study-li">Encrypt state tại backend (at rest)</li>

<hr class="study-hr">

<h2 class="study-h2" id="aws-cloudformation">☁️ AWS CloudFormation</h2>

<h3 class="study-h3" id="cloudformation-là-gì">⭐ CloudFormation là gì?</h3>

<li class="study-li"><strong>AWS native IaC service</strong> — miễn phí (trả tiền resources tạo ra)</li>
<li class="study-li">Templates viết bằng <strong>JSON hoặc YAML</strong></li>
<li class="study-li">⚠️ <strong>AWS lock-in</strong> — chỉ dùng cho AWS</li>
<li class="study-li">Có <strong>CloudFormation Designer</strong> (drag-and-drop UI)</li>
<li class="study-li">Hỗ trợ <strong>rollback</strong> tự động khi stack update fail</li>

<h3 class="study-h3" id="template-anatomy">⭐ Template Anatomy</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Section</th><th>Mô tả</th><th>Bắt buộc</th></tr></thead><tbody><tr><td>🔥 <strong>Resources</strong></td><td>Định nghĩa AWS resources (EC2, S3, VPC...)</td><td>✅ Bắt buộc</td></tr>
<tr><td><strong>Parameters</strong></td><td>Input values khi tạo stack</td><td>Không</td></tr>
<tr><td><strong>Mappings</strong></td><td>Key-value lookup tables</td><td>Không</td></tr>
<tr><td><strong>Conditions</strong></td><td>Logic điều kiện</td><td>Không</td></tr>
<tr><td><strong>Outputs</strong></td><td>Export values cho cross-stack references</td><td>Không</td></tr>
<tr><td><strong>Metadata</strong></td><td>Thông tin bổ sung (cfn-init config)</td><td>Không</td></tr></tbody></table></div>

<h3 class="study-h3" id="key-concepts">⭐ Key Concepts</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Concept</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Stack</strong></td><td>Tập hợp resources quản lý như 1 unit</td></tr>
<tr><td><strong>Template</strong></td><td>YAML/JSON file mô tả resources</td></tr>
<tr><td><strong>Change Set</strong></td><td>Preview changes trước khi apply (giống <code class="study-inline-code">terraform plan</code>)</td></tr>
<tr><td><strong>Nested Stacks</strong></td><td>Stack chứa stacks con (modular)</td></tr>
<tr><td><strong>Intrinsic Functions</strong></td><td>Fn::Ref, Fn::Join, Fn::Sub, Fn::GetAtt...</td></tr></tbody></table></div>

<h3 class="study-h3" id="intrinsic-functions-phổ-biến">Intrinsic Functions phổ biến</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Function</th><th>Chức năng</th></tr></thead><tbody><tr><td><code class="study-inline-code">Fn::Ref</code></td><td>Reference resource/parameter</td></tr>
<tr><td><code class="study-inline-code">Fn::GetAtt</code></td><td>Lấy attribute của resource</td></tr>
<tr><td><code class="study-inline-code">Fn::Join</code></td><td>Nối strings</td></tr>
<tr><td><code class="study-inline-code">Fn::Sub</code></td><td>Substitute variables trong string</td></tr>
<tr><td><code class="study-inline-code">Fn::FindInMap</code></td><td>Lookup value từ Mappings</td></tr>
<tr><td><code class="study-inline-code">Fn::Select</code></td><td>Chọn element từ list</td></tr></tbody></table></div>

<h3 class="study-h3" id="aws-developer-tools-cicd">AWS Developer Tools (CI/CD)</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Service</th><th>Chức năng</th></tr></thead><tbody><tr><td><strong>CodeCommit</strong></td><td>Git repos (version control)</td></tr>
<tr><td><strong>CodeBuild</strong></td><td>Build service (compile, test)</td></tr>
<tr><td><strong>CodeDeploy</strong></td><td>Deploy to EC2, Lambda, on-premises</td></tr>
<tr><td><strong>CodePipeline</strong></td><td>CI/CD orchestration</td></tr>
<tr><td><strong>CloudWatch</strong></td><td>Monitoring &amp; logging</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="so-sánh-quan-trọng">🔀 So sánh quan trọng</h2>

<h3 class="study-h3" id="terraform-vs-cloudformation">⭐ Terraform vs CloudFormation</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Terraform</th><th>CloudFormation</th></tr></thead><tbody><tr><td><strong>Provider</strong></td><td>Multi-cloud (125+)</td><td>⚠️ AWS only</td></tr>
<tr><td><strong>Ngôn ngữ</strong></td><td>HCL</td><td>JSON/YAML</td></tr>
<tr><td><strong>State</strong></td><td>Explicit state file</td><td>AWS managed</td></tr>
<tr><td><strong>Preview</strong></td><td><code class="study-inline-code">terraform plan</code></td><td>Change Sets</td></tr>
<tr><td><strong>Rollback</strong></td><td>Manual</td><td>✅ Tự động</td></tr>
<tr><td><strong>Chi phí</strong></td><td>Open-source</td><td>Free (trả tiền resources)</td></tr>
<tr><td><strong>Lock-in</strong></td><td>Không</td><td>AWS lock-in</td></tr>
<tr><td><strong>Modules</strong></td><td>✅ Module Registry</td><td>Nested Stacks</td></tr>
<tr><td><strong>Mature</strong></td><td>2014</td><td>2011</td></tr></tbody></table></div>

<h3 class="study-h3" id="terraform-vs-ansible-vs-cloudformation">⭐ Terraform vs Ansible vs CloudFormation</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Terraform</th><th>Ansible</th><th>CloudFormation</th></tr></thead><tbody><tr><td><strong>Mục đích chính</strong></td><td>Provisioning</td><td>Config Management</td><td>Provisioning (AWS)</td></tr>
<tr><td><strong>Approach</strong></td><td>Declarative</td><td>Imperative (+ declarative)</td><td>Declarative</td></tr>
<tr><td><strong>State</strong></td><td>State file</td><td>Stateless</td><td>AWS managed</td></tr>
<tr><td><strong>Agent</strong></td><td>Không</td><td>Agentless</td><td>Không</td></tr>
<tr><td><strong>Multi-cloud</strong></td><td>✅</td><td>✅</td><td>❌ AWS only</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>IaC</strong></td><td>Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code)</td></tr>
<tr><td>⭐ <strong>HCL</strong></td><td>HashiCorp Configuration Language</td></tr>
<tr><td>⭐ <strong>Provider</strong></td><td>Plugin kết nối cloud API (AWS, Azure, GCP)</td></tr>
<tr><td>⭐ <strong>State file</strong></td><td>Lưu trạng thái infrastructure hiện tại</td></tr>
<tr><td>⭐ <strong>Module</strong></td><td>Package tái sử dụng Terraform code</td></tr>
<tr><td><strong>Backend</strong></td><td>Nơi lưu state (S3, Azure Blob, GCS)</td></tr>
<tr><td><strong>Provisioner</strong></td><td>Chạy script khi tạo/xóa resource</td></tr>
<tr><td>⭐ <strong>Stack</strong></td><td>CloudFormation: tập hợp AWS resources</td></tr>
<tr><td>⭐ <strong>Template</strong></td><td>CloudFormation: YAML/JSON mô tả resources</td></tr>
<tr><td><strong>Change Set</strong></td><td>CloudFormation: preview changes</td></tr>
<tr><td><strong>Nested Stack</strong></td><td>Stack chứa stacks con</td></tr>
<tr><td><strong>Intrinsic Functions</strong></td><td>Built-in functions trong CFN (Ref, Join, Sub...)</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>IaC là gì? Nêu lợi ích của IaC.</strong></p>
<p>2. ⭐ <strong>Terraform là gì? Workflow gồm những bước nào (init, plan, apply, destroy)?</strong></p>
<p>3. ⭐ <strong>So sánh Terraform vs CloudFormation.</strong></p>
<p>4. 🔥 <strong>Provider trong Terraform là gì?</strong></p>
<p>5. 🔥 <strong>State file là gì? Tại sao cần backup và encrypt?</strong></p>
<p>6. 📌 <strong>Module trong Terraform dùng để làm gì?</strong></p>
<p>7. 📌 <strong>CloudFormation Template gồm những sections nào?</strong></p>
<p>8. 📌 <strong>Phân biệt Provisioning tool (Terraform) và Configuration Management tool (Ansible).</strong></p>
<p>9. <strong>Change Set trong CloudFormation tương đương gì trong Terraform?</strong> (<code class="study-inline-code">terraform plan</code>)</p>
<p>10. <strong>Backend trong Terraform là gì? Nêu ví dụ.</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] IaC: code thay manual, version control, reproducible</li>
<li class="study-li">[ ] Terraform: HCL, multi-cloud, open-source (HashiCorp)</li>
<li class="study-li">[ ] Workflow: init → plan → apply → destroy</li>
<li class="study-li">[ ] Provider: plugin kết nối API (125+)</li>
<li class="study-li">[ ] State file: JSON, KHÔNG edit thủ công, backup + encrypt</li>
<li class="study-li">[ ] Backend: S3/Azure Blob/GCS, locking, encryption</li>
<li class="study-li">[ ] Module: code reuse, versioning, Module Registry</li>
<li class="study-li">[ ] Provisioner: file, local-exec, remote-exec (tainted nếu fail)</li>
<li class="study-li">[ ] CloudFormation: AWS native, JSON/YAML, free</li>
<li class="study-li">[ ] Template sections: Resources (bắt buộc), Parameters, Mappings, Conditions, Outputs</li>
<li class="study-li">[ ] Stack: tập hợp resources; Nested Stacks: modular</li>
<li class="study-li">[ ] Change Set ≈ terraform plan</li>
<li class="study-li">[ ] Intrinsic Functions: Ref, GetAtt, Join, Sub</li>
<li class="study-li">[ ] Terraform vs CloudFormation: multi-cloud vs AWS-only</li>
<li class="study-li">[ ] Terraform (provisioning) vs Ansible (config management)</li>
`
  },
  "prometheus": {
    title: "Prometheus & Grafana",
    icon: "📊",
    fileName: "11_Prometheus_Grafana.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Monitoring trong DevOps","id":"monitoring-trong-devops"},{"level":3,"title":"⭐ 3 Layers of Monitoring","id":"3-layers-of-monitoring"},{"level":3,"title":"Phân loại hệ thống Monitoring","id":"phân-loại-hệ-thống-monitoring"},{"level":2,"title":"🏗️ Prometheus","id":"prometheus"},{"level":3,"title":"⭐ Prometheus là gì?","id":"prometheus-là-gì"},{"level":3,"title":"⭐ Kiến trúc Prometheus","id":"kiến-trúc-prometheus"},{"level":3,"title":"⭐ Data Model","id":"data-model"},{"level":3,"title":"⭐ Scraping Metrics","id":"scraping-metrics"},{"level":3,"title":"Exporters phổ biến","id":"exporters-phổ-biến"},{"level":3,"title":"Cấu hình scrape (prometheus.yml)","id":"cấu-hình-scrape-prometheusyml"},{"level":2,"title":"📊 PromQL (Prometheus Query Language)","id":"promql-prometheus-query-language"},{"level":3,"title":"⭐ Cú pháp cơ bản","id":"cú-pháp-cơ-bản"},{"level":2,"title":"📈 4 Metric Types","id":"4-metric-types"},{"level":3,"title":"⭐ Bảng so sánh","id":"bảng-so-sánh"},{"level":3,"title":"Ví dụ Instrumentation (Python)","id":"ví-dụ-instrumentation-python"},{"level":2,"title":"🔔 Cảnh báo (Alerting)","id":"cảnh-báo-alerting"},{"level":3,"title":"⭐ AlertManager","id":"alertmanager"},{"level":3,"title":"Alert Rules","id":"alert-rules"},{"level":3,"title":"📌 Best Practices Cảnh báo (Alerting)","id":"best-practices-cảnh-báo-alerting"},{"level":2,"title":"📊 Grafana","id":"grafana"},{"level":3,"title":"⭐ Grafana là gì?","id":"grafana-là-gì"},{"level":3,"title":"Setup cơ bản","id":"setup-cơ-bản"},{"level":2,"title":"🔀 So sánh","id":"so-sánh"},{"level":3,"title":"Prometheus vs các monitoring tools khác","id":"prometheus-vs-các-monitoring-tools-khác"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="11-monitoring-prometheus-amp-grafana">11 - Monitoring (Prometheus &amp; Grafana)</h1>

<blockquote class="study-quote">📖 Nguồn: 3 Slide Monitoring – Prometheus (Anton Weiss) + Grafana</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>Monitoring</strong> trong DevOps: 3 layers (Business, Application, Infrastructure).</li>
<li class="study-li">Nắm kiến trúc <strong>Prometheus</strong>: TSDB, Pull model, PromQL, Cảnh báo (Alerting).</li>
<li class="study-li">Hiểu <strong>Grafana</strong> và cách tích hợp với Prometheus.</li>
<li class="study-li">Biết 4 loại Metric: Counter, Gauge, Histogram, Summary.</li>
<li class="study-li">Hiểu Instrumentation và Exporters.</li>

<hr class="study-hr">

<h2 class="study-h2" id="monitoring-trong-devops">📚 Monitoring trong DevOps</h2>

<h3 class="study-h3" id="3-layers-of-monitoring">⭐ 3 Layers of Monitoring</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Layer</th><th>Metrics ví dụ</th></tr></thead><tbody><tr><td>🔥 <strong>Business</strong></td><td>Signups, Sales, Transactions, API Usage</td></tr>
<tr><td>🔥 <strong>Application</strong></td><td>Response Times, Request Count, Exceptions, Transaction Times</td></tr>
<tr><td>🔥 <strong>Infrastructure</strong></td><td>CPU Load, Memory Usage, Disk Usage, Open Files</td></tr></tbody></table></div>

<h3 class="study-h3" id="phân-loại-hệ-thống-monitoring">Phân loại hệ thống Monitoring</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Ví dụ</th></tr></thead><tbody><tr><td><strong>Self-hosted</strong></td><td>Nagios, Zabbix, Prometheus, Icinga, Sysdig</td></tr>
<tr><td><strong>Monitoring-as-a-Service</strong></td><td>DataDog, NewRelic, CloudWatch, SolarWinds</td></tr>
<tr><td>⭐ <strong>Pull-based</strong></td><td>Prometheus, Nagios, Zabbix</td></tr>
<tr><td><strong>Push-based</strong></td><td>Graphite, Sensu, DataDog, CloudWatch</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="prometheus">🏗️ Prometheus</h2>

<h3 class="study-h3" id="prometheus-là-gì">⭐ Prometheus là gì?</h3>

<li class="study-li"><strong>Time Series Database (TSDB)</strong> + Monitoring system</li>
<li class="study-li"><strong>Pull-based</strong>: chủ động scrape metrics từ targets</li>
<li class="study-li"><strong>PromQL</strong>: expressive query language</li>
<li class="study-li"><strong>Dimensional data model</strong>: metrics + labels</li>
<li class="study-li">Tích hợp native với <strong>Grafana</strong> cho visualization</li>
<li class="study-li">Multiple <strong>client libraries</strong>: Go, Python, Java, Ruby</li>
<li class="study-li"><strong>AlertManager</strong> cho alerting</li>

<h3 class="study-h3" id="kiến-trúc-prometheus">⭐ Kiến trúc Prometheus</h3>

<pre class="study-code"><code>┌────────────────────────────────────────────────┐
│                                                 │
│    Applications ──→ /metrics endpoint           │
│    Exporters    ──→ (Node, MySQL, Jenkins...)   │
│                                                 │
│         ↑ Pull (scrape)                         │
│                                                 │
│    ┌──────────────┐     ┌──────────────┐       │
│    │  Prometheus   │────→│ AlertManager │       │
│    │  Server       │     │ (Email,Slack)│       │
│    │  (TSDB +      │     └──────────────┘       │
│    │   PromQL)     │                            │
│    └───────┬───────┘                            │
│            │                                     │
│    ┌───────▼───────┐                            │
│    │   Grafana      │                            │
│    │  (Bảng điều khiển (Dashboard)s)  │                            │
│    └───────────────┘                            │
└────────────────────────────────────────────────┘</code></pre>

<h3 class="study-h3" id="data-model">⭐ Data Model</h3>

<li class="study-li">Mỗi time series = <strong>metric name</strong> + set of <strong>labels</strong> (key-value pairs)</li>
<li class="study-li">Labels cho phép <strong>multi-dimensional</strong> filtering/aggregation</li>

<pre class="study-code"><code>node_cpu{cpu="cpu0", instance="node:9100", job="node", mode="system"}</code></pre>

<h3 class="study-h3" id="scraping-metrics">⭐ Scraping Metrics</h3>

<p>2 cách thu thập metrics:</p>


<div class="table-container"><table class="study-table"><thead><tr><th>Cách</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Application Instrumentation</strong></td><td>Code app expose /metrics endpoint bằng client library</td></tr>
<tr><td>⭐ <strong>Exporters</strong></td><td>Chương trình trung gian expose metrics từ hệ thống khác</td></tr></tbody></table></div>

<h3 class="study-h3" id="exporters-phổ-biến">Exporters phổ biến</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Exporter</th><th>Chức năng</th></tr></thead><tbody><tr><td>⭐ <strong>Node Exporter</strong></td><td>Hardware + OS metrics (CPU, Memory, Disk)</td></tr>
<tr><td><strong>MySQL Exporter</strong></td><td>MySQL server metrics</td></tr>
<tr><td><strong>MongoDB Exporter</strong></td><td>MongoDB metrics</td></tr>
<tr><td><strong>Jenkins Plugin</strong></td><td>Jenkins build metrics</td></tr>
<tr><td><strong>AWS Health Exporter</strong></td><td>AWS status metrics</td></tr></tbody></table></div>

<h3 class="study-h3" id="cấu-hình-scrape-prometheusyml">Cấu hình scrape (prometheus.yml)</h3>

<pre class="study-code"><code>scrape_configs:
  - job_name: 'node'
    scrape_interval: "15s"
    static_configs:
      - targets: ['node:9100']
  
  - job_name: 'usersApi'
    scrape_interval: "10s"
    static_configs:
      - targets: ['app:8000']</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="promql-prometheus-query-language">📊 PromQL (Prometheus Query Language)</h2>

<h3 class="study-h3" id="cú-pháp-cơ-bản">⭐ Cú pháp cơ bản</h3>

<pre class="study-code"><code># Instant vector
node_cpu{cpu="cpu0", mode="system"}

# Range vector (5 phút gần nhất)
node_cpu{cpu="cpu0"}[5m]

# Functions
rate(node_cpu{cpu="cpu0"}[2m])          # Per-second rate of change
sum(prometheus_http_request_duration_seconds_count)

# Operators
process_max_fds - process_open_fds{job="prometheus"}</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="4-metric-types">📈 4 Metric Types</h2>

<h3 class="study-h3" id="bảng-so-sánh">⭐ Bảng so sánh</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Type</th><th>Mô tả</th><th>Ví dụ</th><th>Function phổ biến</th></tr></thead><tbody><tr><td>🔥 <strong>Counter</strong></td><td>Tăng dần, chỉ reset khi restart</td><td>Tổng requests, tổng errors</td><td><code class="study-inline-code">rate()</code></td></tr>
<tr><td>🔥 <strong>Gauge</strong></td><td>Giá trị tăng/giảm tự do</td><td>CPU usage, memory, threads</td><td><code class="study-inline-code">sum()</code>, <code class="study-inline-code">avg()</code></td></tr>
<tr><td><strong>Histogram</strong></td><td>Phân phối values vào buckets</td><td>Request latency (&lt;10ms, &lt;100ms, &lt;1s)</td><td><code class="study-inline-code">histogram_quantile()</code></td></tr>
<tr><td><strong>Summary</strong></td><td>Tính quantiles phía client</td><td>GC duration</td><td>Có sẵn <code class="study-inline-code">_sum</code>, <code class="study-inline-code">_count</code></td></tr></tbody></table></div>

<h3 class="study-h3" id="ví-dụ-instrumentation-python">Ví dụ Instrumentation (Python)</h3>

<pre class="study-code"><code>from prometheus_client import start_http_server, Counter, Gauge, Histogram

# Counter
REQUESTS = Counter('hello_reqs_total', "Total hellos called")
REQUESTS.inc()

# Gauge
INPROGRESS = Gauge('hello_worlds_inprogress', 'In progress')
INPROGRESS.inc()
INPROGRESS.dec()

# Histogram
LATENCY = Histogram('ping_latency_seconds', 'Latency for ping')
@LATENCY.time()
def ping():
    ...</code></pre>

<hr class="study-hr">

<h2 class="study-h2" id="cảnh-báo-alerting">🔔 Cảnh báo (Alerting)</h2>

<h3 class="study-h3" id="alertmanager">⭐ AlertManager</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tính năng</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Deduplicating</strong></td><td>Loại bỏ alerts trùng lặp</td></tr>
<tr><td><strong>Grouping</strong></td><td>Gom alerts liên quan</td></tr>
<tr><td><strong>Routing</strong></td><td>Gửi đến đúng receiver (Email, Slack, PagerDuty, OpsGenie)</td></tr>
<tr><td><strong>Silencing</strong></td><td>Tạm tắt alerts</td></tr>
<tr><td><strong>Inhibition</strong></td><td>Suppress alerts khi có alert quan trọng hơn</td></tr></tbody></table></div>

<h3 class="study-h3" id="alert-rules">Alert Rules</h3>

<pre class="study-code"><code>groups:
  - name: node
    rules:
    - alert: HighLoad
      expr: node_load1{job="node"} &gt; 0.5
      for: 1m
      labels:
        severity: page
      annotations:
        summary: "High load on {{ \$labels.instance }}"</code></pre>

<h3 class="study-h3" id="best-practices-cảnh-báo-alerting">📌 Best Practices Cảnh báo (Alerting)</h3>

<p>1. Keep alerting <strong>simple</strong></p>
<p>2. Alert on <strong>symptoms</strong> (không phải causes)</p>
<p>3. Có good <strong>dashboards</strong> để pinpoint causes</p>
<p>4. Avoid alerts where <strong>nothing to do</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="grafana">📊 Grafana</h2>

<h3 class="study-h3" id="grafana-là-gì">⭐ Grafana là gì?</h3>

<li class="study-li"><strong>Open-source</strong> graphing, visualization, analytics platform</li>
<li class="study-li">Native <strong>Prometheus integration</strong></li>
<li class="study-li">Mặc định chạy trên <strong>port 3000</strong></li>
<li class="study-li">Tạo <strong>dashboards</strong> với PromQL queries</li>

<h3 class="study-h3" id="setup-cơ-bản">Setup cơ bản</h3>

<p>1. Thêm <strong>Data Source</strong> → Prometheus (<code class="study-inline-code">http://prometheus:9090</code>)</p>
<p>2. Tạo <strong>Bảng điều khiển (Dashboard)</strong> → New Panel</p>
<p>3. Nhập <strong>PromQL query</strong> → Visualize</p>

<hr class="study-hr">

<h2 class="study-h2" id="so-sánh">🔀 So sánh</h2>

<h3 class="study-h3" id="prometheus-vs-các-monitoring-tools-khác">Prometheus vs các monitoring tools khác</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>Prometheus</th><th>Nagios/Zabbix</th><th>DataDog</th></tr></thead><tbody><tr><td>Model</td><td>⭐ Pull-based</td><td>Pull-based</td><td>Push-based</td></tr>
<tr><td>Storage</td><td>TSDB built-in</td><td>RRDTool</td><td>Cloud</td></tr>
<tr><td>Query</td><td>PromQL</td><td>Limited</td><td>Custom</td></tr>
<tr><td>Hosting</td><td>Self-hosted</td><td>Self-hosted</td><td>SaaS</td></tr>
<tr><td>Cost</td><td>Free</td><td>Free</td><td>Paid</td></tr>
<tr><td>K8s integration</td><td>✅ Native</td><td>Limited</td><td>✅ Good</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>TSDB</strong></td><td>Time Series Database</td></tr>
<tr><td>⭐ <strong>Prometheus</strong></td><td>Pull-based monitoring + TSDB</td></tr>
<tr><td>⭐ <strong>Grafana</strong></td><td>Visualization/dashboard platform</td></tr>
<tr><td>⭐ <strong>PromQL</strong></td><td>Prometheus Query Language</td></tr>
<tr><td>⭐ <strong>Exporter</strong></td><td>Chương trình expose metrics từ hệ thống</td></tr>
<tr><td>⭐ <strong>AlertManager</strong></td><td>Xử lý dedup, grouping, routing alerts</td></tr>
<tr><td><strong>Counter</strong></td><td>Metric tăng dần (requests, errors)</td></tr>
<tr><td><strong>Gauge</strong></td><td>Metric tăng/giảm (CPU, memory)</td></tr>
<tr><td><strong>Histogram</strong></td><td>Metric phân phối (latency buckets)</td></tr>
<tr><td><strong>Summary</strong></td><td>Metric tính quantiles phía client</td></tr>
<tr><td><strong>Scrape</strong></td><td>Prometheus kéo metrics từ target</td></tr>
<tr><td><strong>Labels</strong></td><td>Key-value pairs gắn vào metric</td></tr>
<tr><td><strong>Instrumentation</strong></td><td>Thêm code expose metrics</td></tr>
<tr><td><strong>Node Exporter</strong></td><td>Exporter cho hardware/OS metrics</td></tr>
<tr><td><strong>Recording Rules</strong></td><td>Pre-compute expensive queries</td></tr>
<tr><td><strong>Cảnh báo (Alerting) Rules</strong></td><td>Định nghĩa điều kiện alert</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>Prometheus là gì? Hoạt động theo model nào (pull/push)?</strong></p>
<p>2. ⭐ <strong>Nêu 4 loại Metric trong Prometheus (Counter, Gauge, Histogram, Summary).</strong></p>
<p>3. 🔥 <strong>Exporter là gì? Nêu ví dụ Node Exporter.</strong></p>
<p>4. 🔥 <strong>AlertManager có những tính năng gì?</strong></p>
<p>5. 📌 <strong>Grafana là gì? Tích hợp với Prometheus như thế nào?</strong></p>
<p>6. 📌 <strong>3 layers of monitoring là gì? (Business, Application, Infrastructure)</strong></p>
<p>7. 📌 <strong>PromQL là gì? Nêu ví dụ query.</strong></p>
<p>8. <strong>So sánh Pull-based (Prometheus) vs Push-based (DataDog) monitoring.</strong></p>
<p>9. <strong>Instrumentation là gì? Nêu ví dụ client libraries.</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] 3 layers: Business, Application, Infrastructure metrics</li>
<li class="study-li">[ ] Prometheus: TSDB, pull-based, PromQL, labels/dimensions</li>
<li class="study-li">[ ] Scraping: Instrumentation (client libs) + Exporters</li>
<li class="study-li">[ ] Node Exporter: CPU, Memory, Disk metrics</li>
<li class="study-li">[ ] 4 metric types: Counter (inc), Gauge (inc/dec), Histogram (buckets), Summary (quantiles)</li>
<li class="study-li">[ ] PromQL: instant vector, range vector, rate(), sum(), histogram_quantile()</li>
<li class="study-li">[ ] AlertManager: dedup, grouping, routing (Slack, Email, PagerDuty)</li>
<li class="study-li">[ ] Alert rules: expr, for, labels, annotations</li>
<li class="study-li">[ ] Grafana: port 3000, data source = Prometheus, dashboards + panels</li>
<li class="study-li">[ ] Best practices: alert on symptoms, keep simple</li>
<li class="study-li">[ ] Pull-based (Prometheus) vs Push-based (DataDog/CloudWatch)</li>
<li class="study-li">[ ] prometheus.yml: scrape_configs, job_name, targets, scrape_interval</li>
`
  },
  "cloud_aws": {
    title: "Cloud, AWS & Azure",
    icon: "🌐",
    fileName: "12_Cloud_AWS_Azure.md",
    sections: [{"level":2,"title":"🎯 Mục tiêu bài học","id":"mục-tiêu-bài-học"},{"level":2,"title":"📚 Cloud Computing cơ bản","id":"cloud-computing-cơ-bản"},{"level":3,"title":"⭐ Cloud Computing là gì?","id":"cloud-computing-là-gì"},{"level":3,"title":"⭐ 6 Ưu điểm Cloud Computing","id":"6-ưu-điểm-cloud-computing"},{"level":3,"title":"⭐ Cloud Delivery Models","id":"cloud-delivery-models"},{"level":3,"title":"⭐ Cloud Infrastructure Models","id":"cloud-infrastructure-models"},{"level":3,"title":"⭐ Cloud Computing Model Elements (Azure)","id":"cloud-computing-model-elements-azure"},{"level":2,"title":"☁️ AWS (Amazon Web Services)","id":"aws-amazon-web-services"},{"level":3,"title":"⭐ AWS Global Infrastructure","id":"aws-global-infrastructure"},{"level":3,"title":"⭐ AWS Services chính","id":"aws-services-chính"},{"level":2,"title":"📦 AWS S3 Deep Dive","id":"aws-s3-deep-dive"},{"level":3,"title":"⭐ S3 Key Concepts","id":"s3-key-concepts"},{"level":3,"title":"S3 Storage Classes","id":"s3-storage-classes"},{"level":3,"title":"S3 Lifecycle","id":"s3-lifecycle"},{"level":3,"title":"S3 Security","id":"s3-security"},{"level":3,"title":"⭐ EC2 Key Concepts","id":"ec2-key-concepts"},{"level":2,"title":"🔷 Azure","id":"azure"},{"level":3,"title":"⭐ Azure Infrastructure","id":"azure-infrastructure"},{"level":3,"title":"Azure vs AWS Comparison","id":"azure-vs-aws-comparison"},{"level":2,"title":"📝 Thuật ngữ quan trọng","id":"thuật-ngữ-quan-trọng"},{"level":2,"title":"❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi","id":"câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi"},{"level":2,"title":"✅ Checklist kiến thức cần nhớ","id":"checklist-kiến-thức-cần-nhớ"}],
    content: `<h1 class="study-h1" id="12-cloud-computing-aws-amp-azure">12 - Cloud Computing (AWS &amp; Azure)</h1>

<blockquote class="study-quote">📖 Nguồn: Slide "AWS Solutions Architect" + "Azure Getting Started"</blockquote>

<hr class="study-hr">

<h2 class="study-h2" id="mục-tiêu-bài-học">🎯 Mục tiêu bài học</h2>

<li class="study-li">Hiểu <strong>Cloud Computing</strong> là gì, 6 ưu điểm.</li>
<li class="study-li">Nắm các <strong>Cloud Delivery Models</strong>: IaaS, PaaS, SaaS.</li>
<li class="study-li">Hiểu <strong>Infrastructure Models</strong>: Public, Private, Hybrid.</li>
<li class="study-li">Nắm các services chính của AWS (EC2, S3, VPC, IAM, RDS...).</li>
<li class="study-li">Hiểu Azure: Regions, Availability Zones, Global Network.</li>

<hr class="study-hr">

<h2 class="study-h2" id="cloud-computing-cơ-bản">📚 Cloud Computing cơ bản</h2>

<h3 class="study-h3" id="cloud-computing-là-gì">⭐ Cloud Computing là gì?</h3>

<li class="study-li"><strong>Cung cấp theo yêu cầu (On-demand delivery)</strong> of IT resources via internet</li>
<li class="study-li">Không cần các khoản đầu tư lớn trả trước (large up-front investments)</li>
<li class="study-li">Dễ dàng truy cập máy chủ (access servers), storage, databases, application services</li>

<h3 class="study-h3" id="6-ưu-điểm-cloud-computing">⭐ 6 Ưu điểm Cloud Computing</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Ưu điểm</th><th>Mô tả</th></tr></thead><tbody><tr><td>🔥 <strong>Chi phí biến đổi vs Chi phí vốn (Variable vs Capital Expense)</strong></td><td>Chỉ trả tiền khi bạn sử dụng (Pay only when you consume), chỉ trả khi sử dụng (pay-per-use)</td></tr>
<tr><td>🔥 <strong>Lợi thế nhờ quy mô (Economies of Scale)</strong></td><td>AWS quy mô lớn → giá thấp hơn</td></tr>
<tr><td><strong>Ngừng dự đoán công suất (Stop Guessing Capacity)</strong></td><td>Mở rộng/thu hẹp quy mô (Scale up/down) trong vài phút</td></tr>
<tr><td><strong>Tăng tốc độ &amp; Sự linh hoạt (Increase Speed &amp; Agility)</strong></td><td>Tài nguyên (Resources) sẵn sàng chỉ với 1 cú click</td></tr>
<tr><td><strong>Tập trung vào kinh doanh (Focus on Business)</strong></td><td>Không phải lo bảo trì trung tâm dữ liệu (maintain data center)</td></tr>
<tr><td><strong>Mở rộng toàn cầu trong vài phút (Go Global in Minutes)</strong></td><td>Triển khai (Deploy) ở nhiều vị trí địa lý với vài cú click</td></tr></tbody></table></div>

<h3 class="study-h3" id="cloud-delivery-models">⭐ Cloud Delivery Models</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Model</th><th>Target</th><th>Ví dụ</th><th>Quản lý</th></tr></thead><tbody><tr><td>🔥 <strong>IaaS</strong></td><td>Sysadmin</td><td>EC2, Azure VMs</td><td>Bạn quản lý OS trở lên</td></tr>
<tr><td>🔥 <strong>PaaS</strong></td><td>Developer</td><td>Azure App Service, Elastic Beanstalk</td><td>Bạn chỉ lo code</td></tr>
<tr><td>🔥 <strong>SaaS</strong></td><td>Customer</td><td>Office 365, Gmail</td><td>Vendor lo hết</td></tr></tbody></table></div>

<h3 class="study-h3" id="cloud-infrastructure-models">⭐ Cloud Infrastructure Models</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Model</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Public Cloud</strong></td><td>Tất cả services trên internet, multi-tenancy</td></tr>
<tr><td><strong>Private Cloud</strong></td><td>Services trong private network</td></tr>
<tr><td><strong>Hybrid Cloud</strong></td><td>Kết hợp public + private (VPN/ExpressRoute)</td></tr></tbody></table></div>

<h3 class="study-h3" id="cloud-computing-model-elements-azure">⭐ Cloud Computing Model Elements (Azure)</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Element</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Elasticity</strong></td><td>Dynamic adjust theo demand (short-term)</td></tr>
<tr><td><strong>Scalability</strong></td><td>Vertical + Mở rộng theo chiều ngang (Horizontal scaling) (long-term)</td></tr>
<tr><td><strong>Pooling</strong></td><td>Compute, storage, network "on tap", pay-per-use</td></tr>
<tr><td><strong>Provisioning</strong></td><td>Self-service, RBAC</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="aws-amazon-web-services">☁️ AWS (Amazon Web Services)</h2>

<h3 class="study-h3" id="aws-global-infrastructure">⭐ AWS Global Infrastructure</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Concept</th><th>Mô tả</th></tr></thead><tbody><tr><td>🔥 <strong>Region</strong></td><td>Vùng địa lý riêng biệt (us-east-1, ap-southeast-1...)</td></tr>
<tr><td>🔥 <strong>Availability Zone (AZ)</strong></td><td>Isolated location trong 1 Region</td></tr>
<tr><td><strong>Độ sẵn sàng cao (High Availability)</strong></td><td>Deploy across multiple AZs</td></tr>
<tr><td><strong>Resources</strong></td><td>KHÔNG auto replicate giữa regions</td></tr></tbody></table></div>

<h3 class="study-h3" id="aws-services-chính">⭐ AWS Services chính</h3>

<h4 class="study-h4" id="compute-amp-networking">Compute &amp; Networking</h4>


<div class="table-container"><table class="study-table"><thead><tr><th>Service</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <strong>EC2</strong></td><td>Máy ảo (Máy ảo (Virtual machine)s) (instances)</td></tr>
<tr><td><strong>Lambda</strong></td><td>Điện toán không máy chủ (Serverless compute)</td></tr>
<tr><td><strong>Auto Scaling</strong></td><td>Tự động scale instances</td></tr>
<tr><td><strong>ELB</strong></td><td>Bộ cân bằng tải (Load Balancer)</td></tr>
<tr><td><strong>Elastic Beanstalk</strong></td><td>PaaS — deploy apps dễ dàng</td></tr>
<tr><td>🔥 <strong>VPC</strong></td><td>Virtual Private Cloud — isolated network</td></tr>
<tr><td><strong>Route 53</strong></td><td>DNS service</td></tr></tbody></table></div>

<h4 class="study-h4" id="storage">Storage</h4>


<div class="table-container"><table class="study-table"><thead><tr><th>Service</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <strong>S3</strong></td><td>Lưu trữ đối tượng (Object storage) (buckets, objects)</td></tr>
<tr><td><strong>Glacier</strong></td><td>Lưu trữ dữ liệu dài hạn (Long-term archive)</td></tr>
<tr><td><strong>EBS</strong></td><td>Block storage cho EC2</td></tr>
<tr><td><strong>CloudFront</strong></td><td>CDN (Content Delivery Network)</td></tr></tbody></table></div>

<h4 class="study-h4" id="database">Database</h4>


<div class="table-container"><table class="study-table"><thead><tr><th>Service</th><th>Chức năng</th></tr></thead><tbody><tr><td><strong>RDS</strong></td><td>Cơ sở dữ liệu quan hệ (Relational Database) (MySQL, PostgreSQL...)</td></tr>
<tr><td><strong>DynamoDB</strong></td><td>NoSQL database</td></tr>
<tr><td><strong>ElastiCache</strong></td><td>In-memory caching (Redis, Memcached)</td></tr>
<tr><td><strong>RedShift</strong></td><td>Data warehouse</td></tr></tbody></table></div>

<h4 class="study-h4" id="security-amp-management">Security &amp; Management</h4>


<div class="table-container"><table class="study-table"><thead><tr><th>Service</th><th>Chức năng</th></tr></thead><tbody><tr><td>🔥 <strong>IAM</strong></td><td>Quản lý Danh tính &amp; Truy cập (Identity &amp; Access Management)</td></tr>
<tr><td><strong>KMS</strong></td><td>Key Management Service</td></tr>
<tr><td><strong>CloudWatch</strong></td><td>Monitoring &amp; Logging</td></tr>
<tr><td><strong>CloudFormation</strong></td><td>IaC (đã học ở bài 10)</td></tr>
<tr><td><strong>CloudTrail</strong></td><td>API call logging/auditing</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="aws-s3-deep-dive">📦 AWS S3 Deep Dive</h2>

<h3 class="study-h3" id="s3-key-concepts">⭐ S3 Key Concepts</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Concept</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Bucket</strong></td><td>Container cho objects, tên globally unique</td></tr>
<tr><td><strong>Object</strong></td><td>File lưu trong bucket (tối đa 5TB)</td></tr>
<tr><td><strong>Key</strong></td><td>Tên định danh object (filename)</td></tr>
<tr><td><strong>Metadata</strong></td><td>Name/value pairs (size, date, content-type)</td></tr>
<tr><td><strong>Durability</strong></td><td>99.999999999% (11 nines)</td></tr>
<tr><td><strong>Availability</strong></td><td>99.99%</td></tr></tbody></table></div>

<h3 class="study-h3" id="s3-storage-classes">S3 Storage Classes</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Class</th><th>Use case</th></tr></thead><tbody><tr><td><strong>S3 Standard</strong></td><td>Mục đích sử dụng chung (General purpose)</td></tr>
<tr><td><strong>S3 Standard-IA</strong></td><td>Truy cập không thường xuyên (Infrequent access)</td></tr>
<tr><td><strong>S3 RRS</strong></td><td>Reduced Redundancy</td></tr>
<tr><td><strong>Glacier</strong></td><td>Long-term archive (3-5 hours retrieval)</td></tr></tbody></table></div>

<h3 class="study-h3" id="s3-lifecycle">S3 Lifecycle</h3>

<pre class="study-code"><code>Create (Standard) → 30 days → Standard-IA → 90 days → Glacier → 3 years → Delete</code></pre>

<h3 class="study-h3" id="s3-security">S3 Security</h3>

<li class="study-li"><strong>Bucket ACLs</strong> + <strong>Bucket Policies</strong> (CIDR/IP, time)</li>
<li class="study-li"><strong>IAM Policies</strong></li>
<li class="study-li"><strong>Pre-signed URLs</strong>: time-limited access</li>
<li class="study-li"><strong>Encryption</strong>: SSE-S3, SSE-KMS, SSE-C, Client-side</li>

<h3 class="study-h3" id="ec2-key-concepts">⭐ EC2 Key Concepts</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Concept</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Instance Type</strong></td><td>vCPU, Memory, Storage, Network</td></tr>
<tr><td><strong>AMI</strong></td><td>Amazon Machine Image (OS template)</td></tr>
<tr><td><strong>Security Group</strong></td><td>Virtual firewall (default deny all)</td></tr>
<tr><td><strong>Key Pair</strong></td><td>SSH access (public key crypto)</td></tr>
<tr><td><strong>UserData</strong></td><td>Bootstrap script khi launch</td></tr>
<tr><td><strong>Tags</strong></td><td>Key/value pairs cho management</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="azure">🔷 Azure</h2>

<h3 class="study-h3" id="azure-infrastructure">⭐ Azure Infrastructure</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Concept</th><th>Mô tả</th></tr></thead><tbody><tr><td><strong>Datacentre</strong></td><td>160+ physical buildings worldwide</td></tr>
<tr><td>🔥 <strong>Region</strong></td><td>Set of datacentres, low-latency connected</td></tr>
<tr><td>🔥 <strong>Availability Zone</strong></td><td>Unique physical location trong region (independent power/cooling/network)</td></tr>
<tr><td><strong>Global Network</strong></td><td>Microsoft WAN, PoPs, fiber</td></tr></tbody></table></div>

<h3 class="study-h3" id="azure-vs-aws-comparison">Azure vs AWS Comparison</h3>


<div class="table-container"><table class="study-table"><thead><tr><th>Tiêu chí</th><th>AWS</th><th>Azure</th></tr></thead><tbody><tr><td>VM</td><td>EC2</td><td>Virtual Machines</td></tr>
<tr><td>Object Storage</td><td>S3</td><td>Blob Storage</td></tr>
<tr><td>Serverless</td><td>Lambda</td><td>Azure Functions</td></tr>
<tr><td>DNS</td><td>Route 53</td><td>Azure DNS</td></tr>
<tr><td>IaC</td><td>CloudFormation</td><td>ARM Templates</td></tr>
<tr><td>DevOps</td><td>CodePipeline</td><td>Azure DevOps</td></tr>
<tr><td>Monitoring</td><td>CloudWatch</td><td>Azure Monitor</td></tr>
<tr><td>IAM</td><td>IAM</td><td>Azure AD + RBAC</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="thuật-ngữ-quan-trọng">📝 Thuật ngữ quan trọng</h2>


<div class="table-container"><table class="study-table"><thead><tr><th>Thuật ngữ</th><th>Giải thích</th></tr></thead><tbody><tr><td>⭐ <strong>Cloud Computing</strong></td><td>On-demand IT via internet, pay-per-use</td></tr>
<tr><td>⭐ <strong>IaaS</strong></td><td>Infrastructure as a Service (EC2, VMs)</td></tr>
<tr><td>⭐ <strong>PaaS</strong></td><td>Platform as a Service (App Service)</td></tr>
<tr><td>⭐ <strong>SaaS</strong></td><td>Software as a Service (Office 365)</td></tr>
<tr><td>⭐ <strong>Region</strong></td><td>Vùng địa lý (multiple AZs)</td></tr>
<tr><td>⭐ <strong>Availability Zone</strong></td><td>Isolated location trong Region</td></tr>
<tr><td><strong>EC2</strong></td><td>Elastic Compute Cloud (AWS VMs)</td></tr>
<tr><td><strong>S3</strong></td><td>Simple Storage Service (object storage)</td></tr>
<tr><td><strong>VPC</strong></td><td>Virtual Private Cloud</td></tr>
<tr><td><strong>IAM</strong></td><td>Quản lý Danh tính &amp; Truy cập (Identity &amp; Access Management)</td></tr>
<tr><td><strong>Elasticity</strong></td><td>Short-term dynamic scaling</td></tr>
<tr><td><strong>Scalability</strong></td><td>Long-term vertical/horizontal scaling</td></tr></tbody></table></div>

<hr class="study-hr">

<h2 class="study-h2" id="câu-hỏi-lý-thuyết-có-thể-xuất-hiện-trong-đề-thi">❓ Câu hỏi lý thuyết có thể xuất hiện trong đề thi</h2>

<p>1. ⭐ <strong>Cloud Computing là gì? Nêu 6 ưu điểm.</strong></p>
<p>2. ⭐ <strong>Phân biệt IaaS, PaaS, SaaS.</strong></p>
<p>3. 🔥 <strong>Region và Availability Zone là gì? Tại sao quan trọng?</strong></p>
<p>4. 🔥 <strong>Nêu các services chính của AWS theo nhóm (Compute, Storage, Database, Security).</strong></p>
<p>5. 📌 <strong>S3 là gì? Nêu các Storage Classes.</strong></p>
<p>6. 📌 <strong>Public, Private, Hybrid Cloud khác gì nhau?</strong></p>
<p>7. 📌 <strong>Elasticity vs Scalability khác gì nhau?</strong></p>
<p>8. <strong>So sánh AWS và Azure (EC2 vs VMs, S3 vs Blob, CloudFormation vs ARM).</strong></p>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-kiến-thức-cần-nhớ">✅ Checklist kiến thức cần nhớ</h2>

<li class="study-li">[ ] Cloud = on-demand, pay-per-use, internet-based</li>
<li class="study-li">[ ] 6 ưu điểm: Variable cost, Economies of scale, Stop guessing capacity, Speed, Focus, Go global</li>
<li class="study-li">[ ] IaaS (VM), PaaS (App Service), SaaS (Office 365)</li>
<li class="study-li">[ ] Public, Private, Hybrid Cloud</li>
<li class="study-li">[ ] Elasticity (short-term) vs Scalability (long-term)</li>
<li class="study-li">[ ] Region &gt; Availability Zone &gt; Datacentre</li>
<li class="study-li">[ ] AWS: EC2, S3, VPC, IAM, RDS, Lambda, CloudWatch, CloudFormation</li>
<li class="study-li">[ ] S3: Buckets, Objects, 11 nines durability, lifecycle</li>
<li class="study-li">[ ] S3 classes: Standard, Standard-IA, Glacier</li>
<li class="study-li">[ ] EC2: Instance types, AMI, Security Groups, UserData, Key Pairs</li>
<li class="study-li">[ ] Azure: Regions, AZs, Global Network, Delivery Models</li>
<li class="study-li">[ ] AWS vs Azure service mapping</li>
`
  },
  "learning_devops": {
    title: "Learning DevOps",
    icon: "📚",
    fileName: "13_Learning_DevOps_Summary.md",
    sections: [{"level":2,"title":"🎯 Phần 1: Văn hóa DevOps và Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)","id":"phần-1-văn-hóa-devops-và-cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac"},{"level":3,"title":"⭐ 1. Văn hóa DevOps","id":"1-văn-hóa-devops"},{"level":3,"title":"⭐ 2. Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)","id":"2-cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac"},{"level":2,"title":"🔄 Phần 2: Pipeline CI/CD (Tích hợp & Triển khai liên tục)","id":"phần-2-pipeline-cicd-tích-hợp-triển-khai-liên-tục"},{"level":3,"title":"⭐ 1. Quản lý Mã nguồn (Source Code) với Git","id":"1-quản-lý-mã-nguồn-source-code-với-git"},{"level":3,"title":"⭐ 2. CI/CD","id":"2-cicd"},{"level":2,"title":"🐳 Phần 3: Microservices với Docker và Kubernetes","id":"phần-3-microservices-với-docker-và-kubernetes"},{"level":3,"title":"⭐ 1. Containerization với Docker","id":"1-containerization-với-docker"},{"level":3,"title":"⭐ 2. Quản lý Container với Kubernetes (K8s)","id":"2-quản-lý-container-với-kubernetes-k8s"},{"level":2,"title":"🧪 Phần 4: Kiểm thử ứng dụng (Testing)","id":"phần-4-kiểm-thử-ứng-dụng-testing"},{"level":2,"title":"🔐 Phần 5: DevSecOps và Các Thực Hành Nâng Cao","id":"phần-5-devsecops-và-các-thực-hành-nâng-cao"},{"level":3,"title":"⭐ 1. DevSecOps","id":"1-devsecops"},{"level":3,"title":"⭐ 2. Giảm thời gian Downtime khi Deploy","id":"2-giảm-thời-gian-downtime-khi-deploy"},{"level":2,"title":"✅ Checklist cho một quy trình DevOps hoàn hảo","id":"checklist-cho-một-quy-trình-devops-hoàn-hảo"}],
    content: `<h1 class="study-h1" id="13-learning-devops-sách-tổng-hợp">13 - Learning DevOps (Sách Tổng Hợp)</h1>

<blockquote class="study-quote">📖 Nguồn: Sách "Learning DevOps - Second Edition" – Tác giả: Mikael Krief (Packt Publishing)</blockquote>

<p>Tài liệu này tóm tắt các khái niệm cốt lõi và các công cụ được giới thiệu trong cuốn sách "Learning DevOps", một hướng dẫn toàn diện để áp dụng văn hóa DevOps bằng cách sử dụng Terraform, Azure DevOps, Kubernetes và Jenkins.</p>

<hr class="study-hr">

<h2 class="study-h2" id="phần-1-văn-hóa-devops-và-cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac">🎯 Phần 1: Văn hóa DevOps và Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)</h2>

<h3 class="study-h3" id="1-văn-hóa-devops">⭐ 1. Văn hóa DevOps</h3>
<blockquote class="study-quote">"DevOps is the union of people, process, and products to enable continuous delivery of value to our end users."</blockquote>
<p>&gt;</p>
<blockquote class="study-quote"><em>— Donovan Brown (Microsoft)</em></blockquote>

<li class="study-li"><strong>DevOps</strong> là sự kết hợp giữa Con người (People), Quy trình (Processes) và Công cụ (Products) để liên tục phân phối giá trị cho người dùng cuối.</li>
<li class="study-li">Dựa trên 3 trụ cột: Hợp tác (Collaboration), Quy trình (CI/CD), và Công cụ (Tools).</li>
<li class="study-li">Lợi ích: Tăng tốc độ release, giảm chi phí, cải thiện chất lượng phần mềm và sự hài lòng của người dùng.</li>

<h3 class="study-h3" id="2-cơ-sở-hạ-tầng-dưới-dạng-mã-infrastructure-as-code-iac">⭐ 2. Cơ sở hạ tầng dưới dạng Mã (Infrastructure as Code) (IaC)</h3>
<li class="study-li">Thay vì cấu hình server bằng tay (dễ sai sót, chậm chạp), IaC dùng code để triển khai và quản lý hạ tầng.</li>
<li class="study-li"><strong>Terraform:</strong> Công cụ IaC theo hướng declarative (khai báo). Cho phép quản lý hạ tầng trên nhiều Cloud (Multi-cloud) như Azure, AWS, GCP thông qua các file <code class="study-inline-code">.tf</code>. Các lệnh chính: <code class="study-inline-code">terraform init</code>, <code class="study-inline-code">terraform plan</code>, <code class="study-inline-code">terraform apply</code>, <code class="study-inline-code">terraform destroy</code>.</li>
<li class="study-li"><strong>Ansible:</strong> Công cụ quản lý cấu hình (Configuration Management). Chuyên cài đặt phần mềm và cấu hình server. Dùng file YAML (playbooks) và không cần cài agent trên server đích (Agentless).</li>
<li class="study-li"><strong>Packer:</strong> Công cụ tạo VM Images (Golden Images). Đóng gói OS và các ứng dụng cần thiết thành một image chuẩn để tái sử dụng.</li>
<li class="study-li"><strong>Vagrant:</strong> Công cụ quản lý môi trường phát triển cục bộ (Local Development Environment), giúp các developer có môi trường code đồng nhất.</li>

<hr class="study-hr">

<h2 class="study-h2" id="phần-2-pipeline-cicd-tích-hợp-amp-triển-khai-liên-tục">🔄 Phần 2: Pipeline CI/CD (Tích hợp &amp; Triển khai liên tục)</h2>

<h3 class="study-h3" id="1-quản-lý-mã-nguồn-source-code-với-git">⭐ 1. Quản lý Mã nguồn (Source Code) với Git</h3>
<li class="study-li"><strong>Git</strong> là một hệ thống Kiểm soát phiên bản (Version Control) phân tán (DVCS).</li>
<li class="study-li">Hỗ trợ làm việc nhóm, chia nhánh (Branching) và gộp code (Merging).</li>
<li class="study-li"><strong>GitFlow:</strong> Một chiến lược quản lý nhánh phổ biến gồm <code class="study-inline-code">master</code> (production), <code class="study-inline-code">develop</code> (chứa code mới nhất), <code class="study-inline-code">feature</code> (tính năng mới), <code class="study-inline-code">release</code> và <code class="study-inline-code">hotfix</code>.</li>

<h3 class="study-h3" id="2-cicd">⭐ 2. CI/CD</h3>
<blockquote class="study-quote">"Tích hợp liên tục (Continuous Integration) is a software development practice where members of a team integrate their work frequently, usually each person integrates at least daily..."</blockquote>
<p>&gt;</p>
<blockquote class="study-quote"><em>— Martin Fowler</em></blockquote>

<li class="study-li"><strong>Tích hợp liên tục (Continuous Integration) (CI):</strong> Tích hợp liên tục. Tự động build và test mỗi khi có code mới được push lên repo. Giúp phát hiện bug sớm.</li>
<li class="study-li"><strong>Phân phối liên tục (Continuous Delivery) (CD):</strong> Phân phối liên tục. Tự động deploy ứng dụng lên các môi trường (Staging/QA), nhưng việc đưa lên Production cần có sự phê duyệt (Manual Approval).</li>
<li class="study-li"><strong>Triển khai liên tục (Continuous Deployment):</strong> Triển khai liên tục. Tự động đưa thẳng code lên Production nếu pass qua toàn bộ test.</li>
<li class="study-li"><strong>Công cụ phổ biến:</strong> Jenkins, Azure Pipelines, GitLab CI, GitHub Actions.</li>

<hr class="study-hr">

<h2 class="study-h2" id="phần-3-microservices-với-docker-và-kubernetes">🐳 Phần 3: Microservices với Docker và Kubernetes</h2>

<h3 class="study-h3" id="1-containerization-với-docker">⭐ 1. Containerization với Docker</h3>
<li class="study-li">Khác với VM (ảo hóa phần cứng, có OS riêng nặng nề), <strong>Container</strong> ảo hóa ở mức hệ điều hành, dùng chung Kernel, khởi động cực nhanh và rất nhẹ.</li>
<li class="study-li"><strong>Dockerfile:</strong> Chứa các lệnh để build ra một Docker Image. Các lệnh cơ bản: <code class="study-inline-code">FROM</code>, <code class="study-inline-code">RUN</code>, <code class="study-inline-code">COPY</code>, <code class="study-inline-code">CMD</code>, <code class="study-inline-code">EXPOSE</code>.</li>
<li class="study-li"><strong>Docker Compose:</strong> Công cụ để chạy nhiều containers cùng lúc trên một máy thông qua file <code class="study-inline-code">docker-compose.yml</code>.</li>

<h3 class="study-h3" id="2-quản-lý-container-với-kubernetes-k8s">⭐ 2. Quản lý Container với Kubernetes (K8s)</h3>
<li class="study-li">Khi có hàng trăm containers, ta cần một công cụ điều phối (Orchestration).</li>
<li class="study-li"><strong>Thành phần chính:</strong> Master Node (điều khiển), Worker Nodes (chạy ứng dụng), Pod (đơn vị nhỏ nhất, chứa 1 hoặc nhiều containers), Service (mạng).</li>
<li class="study-li"><strong>Helm:</strong> Trình quản lý gói (Package Manager) cho Kubernetes, dùng các "Charts" để cài đặt các ứng dụng phức tạp vào cluster một cách dễ dàng.</li>
<li class="study-li">Có thể dùng các dịch vụ Cloud như AKS (Azure), EKS (AWS), GKE (Google Cloud) để quản lý cluster mà không cần tự cài đặt Master Node.</li>

<hr class="study-hr">

<h2 class="study-h2" id="phần-4-kiểm-thử-ứng-dụng-testing">🧪 Phần 4: Kiểm thử ứng dụng (Testing)</h2>

<li class="study-li"><strong>Postman &amp; Newman:</strong> Postman dùng để viết và test API. Newman là công cụ CLI của Postman, giúp chạy các API tests tự động trong CI/CD pipeline.</li>
<li class="study-li"><strong>SonarQube:</strong> Phân tích mã nguồn tĩnh (Static Code Analysis). Đánh giá chất lượng code, tìm code smell, bug và các lỗ hổng bảo mật.</li>
<li class="study-li"><strong>OWASP ZAP:</strong> Công cụ kiểm thử bảo mật tự động (Penetration Testing) để tìm các lỗ hổng web phổ biến (như SQL Injection, XSS).</li>

<hr class="study-hr">

<h2 class="study-h2" id="phần-5-devsecops-và-các-thực-hành-nâng-cao">🔐 Phần 5: DevSecOps và Các Thực Hành Nâng Cao</h2>

<h3 class="study-h3" id="1-devsecops">⭐ 1. DevSecOps</h3>
<li class="study-li">Chuyển dịch bảo mật sang trái (Shift-left Security): Đưa kiểm tra bảo mật vào sớm trong quy trình CI/CD thay vì đợi đến cuối.</li>
<li class="study-li"><strong>Chef InSpec:</strong> Công cụ IaC để test sự tuân thủ (Compliance) và bảo mật của hạ tầng.</li>
<li class="study-li"><strong>HashiCorp Vault:</strong> Công cụ quản lý và bảo vệ các thông tin nhạy cảm (secrets, tokens, passwords).</li>

<h3 class="study-h3" id="2-giảm-thời-gian-downtime-khi-deploy">⭐ 2. Giảm thời gian Downtime khi Deploy</h3>
<li class="study-li"><strong>Blue-Green Deployment:</strong> Duy trì 2 môi trường y hệt nhau (Blue và Green). Deploy bản mới lên Green, test ổn thì chuyển Bộ cân bằng tải (Load Balancer) (Router) sang Green. Tránh gián đoạn dịch vụ.</li>
<li class="study-li"><strong>Canary Release:</strong> Triển khai bản mới cho một lượng nhỏ người dùng (vd 10%) để theo dõi, sau đó mới roll out cho toàn bộ.</li>
<li class="study-li"><strong>Feature Flags (Feature Toggles):</strong> Bật/tắt tính năng ngay trong code mà không cần deploy lại.</li>

<hr class="study-hr">

<h2 class="study-h2" id="checklist-cho-một-quy-trình-devops-hoàn-hảo">✅ Checklist cho một quy trình DevOps hoàn hảo</h2>
<li class="study-li">[ ] Mọi cấu hình đều được lưu trữ thành Code (IaC, PaC).</li>
<li class="study-li">[ ] Toàn bộ Mã nguồn (Source Code) nằm trong hệ thống quản lý phiên bản (Git).</li>
<li class="study-li">[ ] Có Pipeline CI để tự động Build và Test.</li>
<li class="study-li">[ ] Cấu hình hạ tầng được triển khai tự động bằng Terraform/Ansible.</li>
<li class="study-li">[ ] Dùng Container (Docker) để đảm bảo tính nhất quán giữa các môi trường.</li>
<li class="study-li">[ ] Tích hợp kiểm tra bảo mật (SonarQube) vào quá trình CI.</li>
<li class="study-li">[ ] Có hệ thống giám sát (Monitoring) như Prometheus/Grafana để theo dõi sức khỏe hệ thống.</li>
`
  },
};
