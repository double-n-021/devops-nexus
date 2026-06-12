const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const trickyReplacements = {
  // Q17
  "Kết nối mạng cho các container nằm trên các Node vật lý khác nhau": {
    options: [
      "Kết nối mạng cho các máy ảo nằm trên các Node vật lý khác nhau",
      "Kết nối mạng cho các container nằm trên cùng một Node vật lý",
      "Ngắt kết nối mạng cho các container nằm trên các Node vật lý khác nhau",
      "Kết nối mạng cho các container nằm trên các Node vật lý khác nhau"
    ],
    correct: 3,
    wrongExplanations: [
      "Sai ở `máy ảo`. Swarm kết nối container, không kết nối máy ảo (VM).",
      "Sai ở `cùng một Node`. Overlay Network sinh ra để kết nối container trên các Node KHÁC NHAU.",
      "Sai ở `Ngắt kết nối mạng`. Overlay Network dùng để KẾT NỐI.",
      ""
    ]
  },
  // Q18
  "Chỉ định điều kiện để service chỉ chạy trên một số Node cụ thể": {
    options: [
      "Chỉ định điều kiện để service luôn chạy trên tất cả các Node",
      "Chỉ định điều kiện để service không chạy trên bất kỳ Node nào",
      "Chỉ định điều kiện để service chỉ chạy trên một số Node cụ thể",
      "Bỏ qua điều kiện để service chạy trên các Node cụ thể"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai. Constraint dùng để giới hạn, không phải ép chạy trên TẤT CẢ (đó là mode: global).",
      "Sai. Nếu không chạy trên bất kỳ Node nào thì service vô dụng.",
      "",
      "Sai. Cấu hình này là ĐỂ chỉ định, không phải ĐỂ bỏ qua."
    ]
  },
  // Q21
  "Các ứng dụng Database cần định danh cố định và lưu trữ dữ liệu liên tục": {
    options: [
      "Các ứng dụng Database cần định danh cố định và lưu trữ dữ liệu liên tục",
      "Các ứng dụng Database cần định danh ngẫu nhiên và lưu trữ dữ liệu liên tục",
      "Các ứng dụng Web tĩnh cần định danh cố định và lưu trữ dữ liệu liên tục",
      "Các ứng dụng Database cần định danh cố định và xóa dữ liệu liên tục"
    ],
    correct: 0,
    wrongExplanations: [
      "",
      "Sai ở `định danh ngẫu nhiên`. StatefulSet dùng định danh CỐ ĐỊNH (vd: db-0, db-1).",
      "Sai ở `Web tĩnh`. Web tĩnh là Stateless, thường dùng Deployment.",
      "Sai ở `xóa dữ liệu`. Mục đích là LƯU TRỮ bền vững."
    ]
  },
  // Q23
  "Kiểm tra xem ứng dụng trong Container đã khởi động xong và sẵn sàng nhận traffic mạng chưa": {
    options: [
      "Kiểm tra xem hệ điều hành máy chủ đã khởi động xong và sẵn sàng nhận traffic mạng chưa",
      "Kiểm tra xem mạng vật lý đã khởi động xong và sẵn sàng nhận traffic chưa",
      "Kiểm tra xem ứng dụng trong Container đã khởi động xong và sẵn sàng nhận traffic mạng chưa",
      "Kiểm tra xem ứng dụng trong Container đã bị lỗi treo và sẵn sàng khởi động lại chưa"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai ở `hệ điều hành máy chủ`. Probe kiểm tra Container, không kiểm tra Node OS.",
      "Sai ở `mạng vật lý`. Probe kiểm tra tầng ứng dụng, không kiểm tra cáp mạng.",
      "",
      "Sai. Kiểm tra lỗi treo để khởi động lại là nhiệm vụ của Liveness Probe."
    ]
  },
  // Q24
  "PersistentVolume (PV) và PersistentVolumeClaim (PVC)": {
    options: [
      "ConfigVolume (CV) và ConfigVolumeClaim (CVC)",
      "PersistentVolume (PV) và PersistentVolumeClaim (PVC)",
      "SecretVolume (SV) và SecretVolumeClaim (SVC)",
      "NodeVolume (NV) và NodeVolumeClaim (NVC)"
    ],
    correct: 1,
    wrongExplanations: [
      "Sai. CV và CVC là khái niệm bịa đặt.",
      "",
      "Sai. SecretVolume chỉ là bịa đặt, Secret có tồn tại nhưng claim thì không.",
      "Sai. NV và NVC là tên tự chế, không có thực trong K8s."
    ]
  },
  // Q25
  "Tự động tăng giảm số lượng bản sao (replicas) của Pod dựa trên mức sử dụng CPU/RAM": {
    options: [
      "Tự động tăng giảm số lượng máy chủ (nodes) dựa trên mức sử dụng CPU/RAM",
      "Tự động tăng giảm dung lượng ổ cứng của Pod dựa trên mức sử dụng CPU/RAM",
      "Tự động tăng giảm số lượng bản sao (replicas) của Pod dựa trên mức sử dụng Disk I/O",
      "Tự động tăng giảm số lượng bản sao (replicas) của Pod dựa trên mức sử dụng CPU/RAM"
    ],
    correct: 3,
    wrongExplanations: [
      "Sai ở `máy chủ (nodes)`. Việc tăng giảm Node là nhiệm vụ của Cluster Autoscaler, không phải HPA.",
      "Sai ở `dung lượng ổ cứng`. HPA không can thiệp vào Volume.",
      "Sai ở `Disk I/O`. Mặc định HPA sử dụng CPU/RAM, Disk I/O phải cấu hình custom metrics rất phức tạp.",
      ""
    ]
  },
  // Q26
  "Kéo liên tục (Pull) cấu hình từ Git và đối chiếu với trạng thái thực tế của Cluster": {
    options: [
      "Đẩy liên tục (Push) cấu hình từ Git và đối chiếu với trạng thái thực tế của Cluster",
      "Kéo liên tục (Pull) cấu hình từ Docker và đối chiếu với trạng thái thực tế của Cluster",
      "Kéo liên tục (Pull) cấu hình từ Git và đối chiếu với trạng thái thực tế của Cluster",
      "Kéo liên tục (Pull) cấu hình từ Git và bỏ qua trạng thái thực tế của Cluster"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai ở `Push`. ArgoCD là mô hình Pull.",
      "Sai ở `Docker`. Nguồn chân lý (Source of Truth) là Git, không phải Docker.",
      "",
      "Sai ở `bỏ qua`. Nó phải ĐỐI CHIẾU để tự động phục hồi (Self-Heal)."
    ]
  },
  // Q27
  "Mô tả trạng thái cuối cùng mong muốn, hệ thống sẽ tự động thực thi các bước để đạt được": {
    options: [
      "Mô tả trạng thái ban đầu mong muốn, hệ thống sẽ tự động thực thi các bước để đạt được",
      "Mô tả các bước thủ công cần thiết, hệ thống sẽ tự động thực thi các bước để đạt được",
      "Mô tả trạng thái cuối cùng mong muốn, hệ thống sẽ tự động thực thi các bước để đạt được",
      "Mô tả trạng thái cuối cùng mong muốn, hệ thống sẽ yêu cầu người dùng thực thi"
    ],
    correct: 2,
    wrongExplanations: [
      "Sai ở `trạng thái ban đầu`. Declarative tập trung vào KẾT QUẢ CUỐI CÙNG (Desired State).",
      "Sai ở `các bước thủ công`. Đây là định nghĩa của mô hình Imperative (Mệnh lệnh), không phải Declarative.",
      "",
      "Sai ở `yêu cầu người dùng`. Hệ thống TỰ ĐỘNG thực thi."
    ]
  },
  // Q28
  "ArgoCD phát hiện sự khác biệt và lập tức giảm số bản sao về 2 đúng như Git": {
    options: [
      "ArgoCD phát hiện sự khác biệt và lập tức tăng số bản sao lên 5 đúng như K8s",
      "ArgoCD phát hiện sự khác biệt và lập tức xóa ứng dụng đúng như Git",
      "ArgoCD bỏ qua sự khác biệt và duy trì số bản sao là 5 đúng như K8s",
      "ArgoCD phát hiện sự khác biệt và lập tức giảm số bản sao về 2 đúng như Git"
    ],
    correct: 3,
    wrongExplanations: [
      "Sai. Nguồn chân lý là Git (số 2), ArgoCD không ưu tiên K8s.",
      "Sai. Trong Git vẫn khai báo ứng dụng tồn tại, nên ArgoCD không xóa.",
      "Sai. ArgoCD có Self-Heal sẽ tự động ghi đè, không bỏ qua.",
      ""
    ]
  },
  // Q29
  "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Git": {
    options: [
      "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Kubernetes",
      "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Jenkins",
      "Khóa SSL riêng tư (Private SSL Key) hoặc Personal Access Token (PAT) của Git",
      "Khóa SSH riêng tư (Private SSH Key) hoặc Personal Access Token (PAT) của Git"
    ],
    correct: 3,
    wrongExplanations: [
      "Sai ở `Kubernetes`. Kubernetes không quản lý mã nguồn.",
      "Sai ở `Jenkins`. Jenkins là CI server, không phải nơi lưu code.",
      "Sai ở `Khóa SSL`. Xác thực với Git dùng SSH Key, không dùng SSL Key của web.",
      ""
    ]
  },
  // Q33
  "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, giao tiếp với nhau qua API": {
    options: [
      "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, giao tiếp với nhau qua API",
      "Gộp chung ứng dụng thành một khối duy nhất, giao tiếp với nhau qua API",
      "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, giao tiếp với nhau qua ổ cứng chung",
      "Chia nhỏ ứng dụng thành nhiều dịch vụ độc lập, hoàn toàn không giao tiếp với nhau"
    ],
    correct: 0,
    wrongExplanations: [
      "",
      "Sai ở `Gộp chung`. Đó là kiến trúc Monolithic.",
      "Sai ở `ổ cứng chung`. Microservices giao tiếp qua mạng (API/Message Queue), không qua ổ cứng vật lý.",
      "Sai ở `không giao tiếp`. Nếu không giao tiếp thì không thể tạo thành 1 ứng dụng hoàn chỉnh."
    ]
  },
  // Q34
  "Kết hợp công cụ kiểm tra bảo mật tự động ngay từ bước viết code và commit": {
    options: [
      "Tách rời công cụ kiểm tra bảo mật tự động ngay từ bước viết code và commit",
      "Kết hợp công cụ kiểm tra bảo mật thủ công ngay từ bước viết code và commit",
      "Kết hợp công cụ kiểm tra hiệu năng tự động ngay từ bước viết code và commit",
      "Kết hợp công cụ kiểm tra bảo mật tự động ngay từ bước viết code và commit"
    ],
    correct: 3,
    wrongExplanations: [
      "Sai ở `Tách rời`. DevSecOps đòi hỏi sự KẾT HỢP chặt chẽ.",
      "Sai ở `thủ công`. Tự động hóa là linh hồn của DevOps.",
      "Sai ở `kiểm tra hiệu năng`. Shift-Left trong DevSecOps nói về BẢO MẬT (Security).",
      ""
    ]
  },
  // Q35
  "Người dùng cuối không hề nhận ra sự gián đoạn hay mất kết nối khi ứng dụng cập nhật phiên bản mới": {
    options: [
      "Lập trình viên không hề nhận ra sự gián đoạn hay mất kết nối khi ứng dụng cập nhật phiên bản mới",
      "Người dùng cuối sẽ nhận ra sự gián đoạn và mất kết nối khi ứng dụng cập nhật phiên bản mới",
      "Người dùng cuối không hề nhận ra sự gián đoạn hay mất kết nối khi máy chủ sập nguồn",
      "Người dùng cuối không hề nhận ra sự gián đoạn hay mất kết nối khi ứng dụng cập nhật phiên bản mới"
    ],
    correct: 3,
    wrongExplanations: [
      "Sai ở `Lập trình viên`. Lập trình viên chính là người thực hiện, họ biết rõ nhất. Zero Downtime hướng tới trải nghiệm NGƯỜI DÙNG CUỐI.",
      "Sai ở `sẽ nhận ra`. Ý nghĩa của Zero Downtime là KHÔNG hề gián đoạn.",
      "Sai ở `máy chủ sập nguồn`. Máy chủ sập nguồn là sự cố (disaster), không phải cập nhật phiên bản (deployment).",
      ""
    ]
  }
};

if (quizSets['on_tap_7']) {
  quizSets['on_tap_7'].questions.forEach((q, qIndex) => {
    // Find the correct option text in original
    const correctOpt = q.options[q.correct];
    
    // Replace if we have tricky options defined
    for (const key in trickyReplacements) {
      if (correctOpt.includes(key)) {
        q.options = trickyReplacements[key].options;
        q.correct = trickyReplacements[key].correct;
        q.wrongExplanations = trickyReplacements[key].wrongExplanations;
      }
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Fixed tricky options for Set 07.');
