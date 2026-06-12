const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const shortenMap = {
  "Sự chia rẽ, thiếu giao tiếp giữa các phòng ban (VD: Dev và Ops)": "Sự thiếu giao tiếp giữa các phòng ban",
  "Đảm bảo mã nguồn luôn ở trạng thái sẵn sàng để có thể triển khai lên Production bất cứ lúc nào (cần người duyệt)": "Giữ mã nguồn luôn sẵn sàng triển khai",
  "Tải code lên và thiết lập upstream link để các lần sau chỉ cần gõ `git push`": "Thiết lập upstream link để đẩy code",
  "Khi hai người cùng sửa một dòng code ở hai nhánh khác nhau và cố gắng gộp lại": "Khi hai người cùng sửa một dòng code",
  "Lưu trữ dữ liệu bền vững (Persistent Data) ngay cả khi container bị xóa": "Lưu trữ dữ liệu an toàn khi xóa container",
  "Quản lý quyền truy cập external (như HTTP/HTTPS) từ ngoài vào các Service trong cluster": "Quản lý truy cập từ ngoài vào cluster",
  "Một tệp text định nghĩa toàn bộ quy trình CI/CD Pipeline (Pipeline as Code)": "Tệp định nghĩa quy trình CI/CD",
  "Quản lý, host và chia sẻ các packages (NuGet, npm, Maven...) cho team": "Quản lý và chia sẻ packages cho nhóm",
  "Không cần cài đặt Agent (Agentless), chỉ cần kết nối qua SSH": "Không cài Agent, chỉ kết nối qua SSH",
  "Chạy một lệnh nhiều lần vẫn cho ra cùng một kết quả an toàn (không làm hỏng hệ thống)": "Bảo toàn kết quả khi chạy nhiều lần",
  "Git là Single Source of Truth, dễ dàng Audit (ai sửa gì) và Rollback (hoàn tác)": "Sử dụng Git để dễ dàng Audit và Rollback",
  "Hiển thị những thay đổi sẽ được thực hiện trước khi thực sự áp dụng (apply)": "Hiển thị trước các thay đổi sẽ thực hiện",
  "Pull (Prometheus chủ động gọi API để lấy data từ ứng dụng)": "Prometheus chủ động lấy data (Pull)",
  "Thu thập metrics phần cứng (CPU, RAM, Disk) của máy chủ Linux": "Thu thập metrics phần cứng máy chủ",
  "Môi trường có sẵn (Runtime, Database, OS) để dev chỉ việc ném code vào chạy": "Môi trường cấu hình sẵn để chạy code",
  "Khai báo cổng mà container lắng nghe (chỉ mang tính chất document, không publish ra host)": "Khai báo cổng nội bộ container lắng nghe",
  "Nhánh chính, chứa mã nguồn ổn định nhất để triển khai (Production-ready)": "Nhánh chính chứa mã nguồn ổn định",
  "Đảm bảo trên mỗi Node trong cluster đều chạy đúng 1 bản sao của Pod (VD: tool giám sát log)": "Chạy đúng 1 bản sao Pod trên mỗi Node",
  "Declarative (Khai báo) và Scripted (Kịch bản Groovy)": "Khai báo (Declarative) và Kịch bản (Scripted)",
  "Format (định dạng) lại source code Terraform cho chuẩn đẹp": "Định dạng lại mã nguồn Terraform",
  "Tất cả các Node Manager tham gia bầu cử để tìm ra một Leader mới thông qua thuật toán Raft": "Bầu cử Leader mới qua thuật toán Raft",
  "Thư mục chứa các tệp template (thường dùng Jinja2) để sinh file cấu hình động": "Chứa các tệp template cấu hình động",
  "Quản lý phiên bản mã nguồn và phối hợp giữa nhiều thành viên": "Quản lý phiên bản mã nguồn chung"
};

if (quizSets['on_tap_4']) {
  quizSets['on_tap_4'].questions.forEach(q => {
    q.options.forEach((opt, idx) => {
      if (shortenMap[opt]) {
        q.options[idx] = shortenMap[opt];
      }
    });
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Fixed Set 04 option length balance.');
