const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.js');
const dataContent = fs.readFileSync(dataPath, 'utf-8');
const modifiedContent = dataContent.replace('const quizSets', 'var quizSets');
eval(modifiedContent);

const dictionary = {
  // Git
  'git fetch': 'tải thay đổi từ remote về nhưng không tự động gộp (merge)',
  'git pull': 'tải thay đổi từ remote về và tự động gộp (merge) ngay lập tức',
  'git push': 'đẩy các commit từ máy local lên remote repository',
  'git clone': 'tạo một bản sao của remote repository xuống máy local',
  'git init': 'khởi tạo một repository Git mới hoàn toàn',
  'git log': 'xem lịch sử các commit',
  'git show': 'xem chi tiết của một commit cụ thể',
  'git reset': 'khôi phục trạng thái nhánh về một commit cũ',
  'git merge': 'gộp các thay đổi từ nhánh khác vào nhánh hiện tại',
  'git rebase': 'chuyển nền nhánh hiện tại lên đầu một nhánh khác',
  
  // Docker
  'docker build': 'đóng gói source code và Dockerfile thành Docker image',
  'docker push': 'đẩy image lên registry như Docker Hub',
  'docker pull': 'tải image từ registry về máy',
  'docker run': 'tạo và khởi chạy một container mới từ image',
  'docker ps': 'liệt kê các container đang chạy',
  'docker ps -a': 'liệt kê toàn bộ container (cả đang chạy và đã dừng)',
  'docker exec': 'chạy một lệnh bên trong container đang hoạt động',
  'docker rm': 'xóa một container đã dừng',
  'docker rmi': 'xóa một Docker image',
  
  // Kubernetes
  'kubectl get': 'hiển thị danh sách các tài nguyên (pods, services,...)',
  'kubectl apply': 'tạo hoặc cập nhật tài nguyên từ file cấu hình YAML',
  'kubectl describe': 'hiển thị thông tin chi tiết về một tài nguyên',
  'kubectl logs': 'xem log của một pod đang chạy',
  'kubectl delete': 'xóa tài nguyên khỏi cluster',
  
  // Terraform
  'terraform init': 'tải các provider plugin cần thiết và khởi tạo thư mục làm việc',
  'terraform plan': 'xem trước các thay đổi sẽ được áp dụng lên hạ tầng thực tế',
  'terraform apply': 'thực thi việc tạo, sửa, hoặc xóa hạ tầng thực tế',
  'terraform destroy': 'phá hủy toàn bộ hạ tầng đã tạo',
  'terraform validate': 'kiểm tra tính hợp lệ của cú pháp file cấu hình',
  'terraform fmt': 'định dạng lại file code Terraform cho chuẩn',
  
  // Cloud & General
  'iaas': 'cung cấp hạ tầng ảo hóa (máy chủ ảo, mạng, ổ cứng)',
  'paas': 'cung cấp nền tảng (môi trường runtime, database) để lập trình viên deploy code',
  'saas': 'cung cấp phần mềm hoàn chỉnh cho người dùng cuối',
  'public cloud': 'dịch vụ đám mây công cộng dùng chung trên internet',
  'private cloud': 'đám mây riêng nội bộ chỉ dành cho một tổ chức',
  'hybrid cloud': 'sự kết hợp giữa public và private cloud',
  'ec2': 'dịch vụ máy chủ ảo của AWS',
  's3': 'dịch vụ lưu trữ object của AWS',
  'vpc': 'môi trường mạng ảo riêng tư trên đám mây',
  'iam': 'dịch vụ quản lý định danh và phân quyền truy cập',
  'azure vm': 'máy chủ ảo trên Azure',
  'azure devops': 'nền tảng quản lý quy trình CI/CD của Microsoft',
  'jenkins': 'công cụ CI/CD mã nguồn mở',
  'ansible': 'công cụ quản lý cấu hình tự động (Agentless)',
  'prometheus': 'hệ thống giám sát và cảnh báo mã nguồn mở',
  'grafana': 'công cụ vẽ biểu đồ và trực quan hóa dữ liệu',
  'argocd': 'công cụ triển khai GitOps trên Kubernetes'
};

let fixCount = 0;

for (const [setKey, setData] of Object.entries(quizSets)) {
  setData.questions.forEach((q, qIdx) => {
    const wrongExps = q.wrongExplanations || [];
    const correct = q.correct;
    const correctOption = q.options[correct];
    const correctExp = q.explanation;
    
    for (let i = 0; i < q.options.length; i++) {
      if (i === correct) {
        if (!wrongExps[i]) wrongExps[i] = '';
        continue;
      }
      
      const exp = wrongExps[i] || '';
      const wrongOpt = q.options[i];
      
      // Keep original explanation if it's already good (detailed enough and not a template)
      if (isGoodOriginal(exp)) {
        continue;
      }
      
      // Otherwise, generate a smart, specific explanation
      wrongExps[i] = generateSpecificExplanation(wrongOpt, correctOption, correctExp);
      fixCount++;
    }
    q.wrongExplanations = wrongExps;
  });
}

function isGoodOriginal(exp) {
  if (!exp || exp.trim().length < 10) return false;
  
  const badPatterns = [
    'Sai', 'Không hợp lệ', 'Không đúng', 'Không chính xác', 
    'Tùy chọn', 'Được cập nhật', 'Chưa đúng', 'Không phải',
    'không phải lệnh hợp lệ hoặc có chức năng hoàn toàn khác',
    'thực chất là', 'thực tế là'
  ];
  
  const lowerExp = exp.toLowerCase();
  // If it's just a short generic rejection
  if (badPatterns.some(p => lowerExp === p.toLowerCase() || lowerExp === p.toLowerCase() + '.')) return false;
  // If it's from my previous bad script
  if (exp.includes('không phải lệnh hợp lệ hoặc có chức năng hoàn toàn khác')) return false;
  if (exp.includes('thực chất Được cập nhật')) return false;
  
  return true; // Keep everything else that looks like a real sentence written by a human!
}

function generateSpecificExplanation(wrongOpt, correctOpt, correctExp) {
  const w = wrongOpt.toLowerCase().trim();
  
  // 1. Look up in our expert dictionary
  for (const [key, desc] of Object.entries(dictionary)) {
    if (w === key || w.includes(key)) {
      return `Sai. Thực tế \`${wrongOpt}\` dùng để ${desc}. Còn đáp án đúng là \`${correctOpt}\` — ${correctExp}`;
    }
  }
  
  // 2. Identify fake commands
  if (w.startsWith('git ') || w.startsWith('docker ') || w.startsWith('kubectl ') || w.startsWith('terraform ') || w.startsWith('ansible ') || w.startsWith('aws ')) {
    return `Sai. Lệnh \`${wrongOpt}\` không tồn tại hoặc sai cú pháp trong thực tế. Lệnh chuẩn là \`${correctOpt}\` — ${correctExp}`;
  }
  
  // 3. Fallback: Contextualize
  return `Sai. \`${wrongOpt}\` không phù hợp. Lý do chọn \`${correctOpt}\`: ${correctExp}`;
}

const jsonStr = JSON.stringify(quizSets, null, 2);
let jsContent = 'const quizSets = ' + jsonStr + ';\n';
fs.writeFileSync(dataPath, jsContent, 'utf-8');

console.log(`Đã thay thế ${fixCount} giải thích sai hoặc trống bằng nội dung chuyên sâu từ từ điển DevOps.`);
