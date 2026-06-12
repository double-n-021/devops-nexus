const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.js');
const dataContent = fs.readFileSync(dataPath, 'utf-8');
const modifiedContent = dataContent.replace('const quizSets', 'var quizSets');
eval(modifiedContent);

const dictionary = {
  // Git
  'git fetch': 'Lệnh này tải dữ liệu mới từ remote về máy nhưng không tự động gộp (merge) vào nhánh hiện tại.',
  'git pull': 'Lệnh này tải dữ liệu mới từ remote và tự động gộp (merge) ngay lập tức vào nhánh hiện tại.',
  'git push': 'Lệnh này đẩy các commit từ nhánh cục bộ (local) lên máy chủ (remote repository).',
  'git clone': 'Lệnh này dùng để nhân bản toàn bộ một repository từ server về máy tính.',
  'git init': 'Lệnh này dùng để khởi tạo một repository Git hoàn toàn mới trong thư mục.',
  'git log': 'Lệnh này dùng để hiển thị lịch sử các lần commit.',
  'git show': 'Lệnh này dùng để hiển thị thông tin chi tiết của một commit cụ thể.',
  'git reset': 'Lệnh này dùng để đưa trạng thái của nhánh quay ngược về một commit trước đó.',
  'git merge': 'Lệnh này dùng để gộp các thay đổi từ một nhánh khác vào nhánh hiện tại.',
  'git rebase': 'Lệnh này dùng để dời nền (base) của nhánh hiện tại lên vị trí mới nhất của nhánh khác.',
  
  // Docker
  'docker build': 'Lệnh này đóng gói mã nguồn và Dockerfile thành một Docker image.',
  'docker push': 'Lệnh này đẩy một image từ máy tính lên kho lưu trữ (như Docker Hub).',
  'docker pull': 'Lệnh này tải một image từ kho lưu trữ về máy tính.',
  'docker run': 'Lệnh này tạo và khởi động ngay lập tức một container mới từ một image.',
  'docker ps': 'Lệnh này chỉ liệt kê các container đang hoạt động (running).',
  'docker ps -a': 'Lệnh này liệt kê toàn bộ container, bao gồm cả những container đã dừng.',
  'docker exec': 'Lệnh này dùng để chạy một tiến trình/lệnh bên trong một container đang hoạt động.',
  'docker rm': 'Lệnh này dùng để xóa bỏ một container đã dừng hoạt động.',
  'docker rmi': 'Lệnh này dùng để xóa bỏ một Docker image khỏi máy tính.',
  
  // Kubernetes
  'kubectl get': 'Lệnh này dùng để liệt kê danh sách các tài nguyên (như pods, services, nodes).',
  'kubectl apply': 'Lệnh này dùng để tạo mới hoặc cập nhật tài nguyên dựa trên file cấu hình YAML.',
  'kubectl describe': 'Lệnh này hiển thị thông tin cấu hình và trạng thái chi tiết của một tài nguyên.',
  'kubectl logs': 'Lệnh này dùng để xem dữ liệu log in ra từ một pod đang chạy.',
  'kubectl delete': 'Lệnh này dùng để xóa bỏ một tài nguyên khỏi Kubernetes cluster.',
  
  // Terraform
  'terraform init': 'Lệnh này tải về các provider cần thiết và khởi tạo môi trường làm việc ban đầu.',
  'terraform plan': 'Lệnh này phân tích và hiển thị trước những thay đổi hạ tầng sẽ diễn ra (chưa áp dụng thật).',
  'terraform apply': 'Lệnh này chính thức tạo, cập nhật hoặc xóa các tài nguyên hạ tầng thực tế.',
  'terraform destroy': 'Lệnh này phá hủy và xóa toàn bộ các tài nguyên hạ tầng đã được tạo ra.',
  'terraform validate': 'Lệnh này chỉ kiểm tra xem cú pháp code trong file .tf có hợp lệ hay không.',
  'terraform fmt': 'Lệnh này tự động căn chỉnh và định dạng lại code Terraform cho chuẩn và dễ nhìn.',
  
  // Cloud & Concepts
  'iaas': 'Mô hình IaaS chỉ cung cấp hạ tầng phần cứng ảo hóa (như máy chủ ảo, mạng, ổ cứng).',
  'paas': 'Mô hình PaaS cung cấp sẵn môi trường (runtime, database) để lập trình viên chỉ việc deploy code.',
  'saas': 'Mô hình SaaS cung cấp phần mềm hoàn thiện cho người dùng cuối sử dụng ngay.',
  'public cloud': 'Đám mây công cộng là hạ tầng dùng chung bởi nhiều khách hàng qua Internet.',
  'private cloud': 'Đám mây riêng tư là hạ tầng được xây dựng và dành riêng cho một tổ chức duy nhất.',
  'hybrid cloud': 'Đám mây lai là sự kết hợp linh hoạt giữa public cloud và hệ thống on-premises.',
  'ec2': 'Amazon EC2 là dịch vụ cho thuê máy chủ ảo linh hoạt trên đám mây của AWS.',
  's3': 'Amazon S3 là dịch vụ lưu trữ đối tượng (object storage) không giới hạn dung lượng của AWS.',
  'vpc': 'Amazon VPC cung cấp một mạng ảo riêng tư, cô lập trên đám mây để đặt các tài nguyên.',
  'iam': 'Dịch vụ IAM dùng để quản lý danh tính người dùng và phân quyền truy cập hệ thống.',
  'azure vm': 'Azure VM cung cấp các máy chủ ảo chạy trên nền tảng đám mây của Microsoft.',
  'azure devops': 'Azure DevOps là bộ công cụ toàn diện hỗ trợ quản lý dự án và CI/CD của Microsoft.',
  'jenkins': 'Jenkins là một công cụ mã nguồn mở phổ biến dùng để tự động hóa các quy trình CI/CD.',
  'ansible': 'Ansible là công cụ quản lý cấu hình tự động nổi tiếng với đặc điểm không cần cài agent.',
  'prometheus': 'Prometheus là hệ thống giám sát và cảnh báo mạnh mẽ, thường đi kèm với Kubernetes.',
  'grafana': 'Grafana là công cụ chuyên vẽ biểu đồ và tạo các dashboard trực quan hóa dữ liệu.',
  'argocd': 'ArgoCD là công cụ chuyên dụng để triển khai theo mô hình GitOps trên Kubernetes.',
  'silo': 'Silo là tình trạng các phòng ban (như Dev và Ops) hoạt động tách biệt, thiếu giao tiếp với nhau.'
};

let fixCount = 0;

for (const [setKey, setData] of Object.entries(quizSets)) {
  setData.questions.forEach((q) => {
    const wrongExps = q.wrongExplanations || [];
    const correct = q.correct;
    const isNegativeQuestion = q.question.toLowerCase().includes('không') || q.question.toLowerCase().includes('ngoại trừ');
    
    for (let i = 0; i < q.options.length; i++) {
      if (i === correct) {
        wrongExps[i] = '';
        continue;
      }
      
      const wrongOpt = q.options[i];
      let oldExp = wrongExps[i] ? wrongExps[i].trim() : '';
      
      // We will completely rewrite short or generic explanations
      if (!oldExp || oldExp.length < 15 || ['đúng', 'sai', 'không hợp lệ', 'tùy chọn', 'chưa chính xác'].includes(oldExp.toLowerCase())) {
        
        const wLower = wrongOpt.toLowerCase().trim();
        let newExp = '';
        
        // 1. Exact or partial match in dictionary
        let dictMatch = null;
        for (const [key, desc] of Object.entries(dictionary)) {
          if (wLower === key || wLower.includes(key)) {
            dictMatch = desc;
            break;
          }
        }
        
        if (dictMatch) {
          newExp = `Thực tế, ${dictMatch}`;
        } 
        // 2. Identify fake commands
        else if (wLower.startsWith('git ') || wLower.startsWith('docker ') || wLower.startsWith('kubectl ') || wLower.startsWith('terraform ') || wLower.startsWith('ansible ') || wLower.startsWith('aws ')) {
          newExp = `Lệnh \`${wrongOpt}\` không tồn tại hoặc sai cú pháp chuẩn.`;
        }
        // 3. Negative questions logic
        else if (isNegativeQuestion) {
          newExp = `Khẳng định "${wrongOpt}" là một tính chất/đặc điểm ĐÚNG trong thực tế, nên không phải là đáp án cần chọn (vì đề yêu cầu tìm ý KHÔNG ĐÚNG).`;
        }
        // 4. Default contextual construction
        else {
          newExp = `Khái niệm "${wrongOpt}" không phải là mục tiêu chính xác hoặc không mang chức năng được miêu tả trong câu hỏi.`;
        }
        
        wrongExps[i] = newExp;
        fixCount++;
      }
    }
    q.wrongExplanations = wrongExps;
  });
}

const jsonStr = JSON.stringify(quizSets, null, 2);
let jsContent = 'const quizSets = ' + jsonStr + ';\n';
fs.writeFileSync(dataPath, jsContent, 'utf-8');

console.log(`Đã sinh ra ${fixCount} giải thích sai chi tiết và có ý nghĩa.`);
