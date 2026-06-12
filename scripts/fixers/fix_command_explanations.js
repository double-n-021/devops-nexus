const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const dict = {
  "Docker Pipeline": "Docker Pipeline là một plugin mở rộng của Jenkins, không phải là lệnh terminal hay plugin cốt lõi bắt buộc.",
  "Terraform Job": "Không có khái niệm 'Terraform Job' mặc định trong Jenkins, Terraform thường được cấu hình chạy bên trong Pipeline.",
  "AWS Shield": "AWS Shield là dịch vụ bảo vệ chống DDoS, không cấp quyền truy cập tài nguyên (việc đó thuộc về IAM).",
  "Docker Hub": "Docker Hub là hệ thống Registry để lưu trữ image công cộng, không phải công cụ quản lý máy chủ cụm Swarm.",
  "Git Plugin": "Git Plugin cung cấp kết nối Git cho Jenkins, nhưng bản thân nó không mang chức năng hỗ trợ cấu trúc Declarative Pipeline.",
  "Git repo xóa": "Nếu Repo bị xóa thì hệ thống sẽ sinh ra lỗi 'Not Found' (Lỗi kết nối) chứ không phải trạng thái 'OutOfSync'.",
  "git diff": "Lệnh 'git diff' dùng để xem chi tiết từng dòng code thay đổi, không phù hợp bằng lệnh 'git status' để xem bao quát file nào đổi.",
  "git revert": "Lệnh 'git revert' tạo một commit mới để đảo ngược thay đổi an toàn, chứ không 'hủy bỏ hoàn toàn' theo kiểu xóa sổ lịch sử (như git reset).",
  "git switch": "Lệnh 'git switch' chỉ có tác dụng chuyển nhánh. Muốn tạo nhánh mới và chuyển sang nhánh đó ngay thì phải dùng 'git switch -c'.",
  "docker logs": "Lệnh 'docker logs' dùng để in ra text log của ứng dụng, để xem mức tiêu thụ RAM/CPU thời gian thực phải dùng 'docker stats'.",
  "docker squash": "Lệnh 'docker squash' không nằm trong bộ lệnh chuẩn gốc, không liên quan đến kỹ thuật Multi-stage build (dùng COPY --from).",
  "docker volume ls": "Lệnh 'docker volume ls' chỉ dùng để liệt kê danh sách tên các volume, không hiển thị chi tiết đường dẫn Mountpoint trên host vật lý."
};

let fixCount = 0;

for (const setKey in quizSets) {
  quizSets[setKey].questions.forEach((q) => {
    if (q.wrongExplanations) {
      q.wrongExplanations.forEach((we, idx) => {
        if (we && we.includes('không tồn tại hoặc sai cú pháp chuẩn')) {
          const opt = q.options[idx].trim();
          if (dict[opt]) {
            q.wrongExplanations[idx] = `Thực tế, ${dict[opt]}`;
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
console.log(`Fixed ${fixCount} command explanations.`);
