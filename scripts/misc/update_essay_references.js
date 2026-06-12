const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

// Add references to essay_exam_prev
if (essaySets.essay_exam_prev && essaySets.essay_exam_prev.questions[0]) {
  essaySets.essay_exam_prev.questions[0].referenceFile = '04_Docker_Containers.md';
  essaySets.essay_exam_prev.questions[0].referenceSection = '⭐ Vấn đề "It works on my machine"';
  essaySets.essay_exam_prev.questions[0].referenceSectionId = '1-vấn-đề-it-works-on-my-machine';
}

// Add references to essay_mock_exam_2
if (essaySets.essay_mock_exam_2) {
  const refs = [
    { file: '06_CI_CD_Jenkins.md', sec: '⭐ Các khái niệm cốt lõi', id: '1-các-khái-niệm-cốt-lõi' }, // Q1 CI/CD
    { file: '05_Kubernetes.md', sec: '⭐ Tại sao cần Kubernetes?', id: 'tại-sao-cần-kubernetes' }, // Q2 K8s
    { file: '08_IaC_Terraform.md', sec: '⭐ Infrastructure as Code (IaC) là gì?', id: 'infrastructure-as-code-iac-là-gì' }, // Q3 IaC
    { file: '02_Git_GitHub.md', sec: '⭐ Giải quyết Xung đột (Merge Conflict)', id: '2-giải-quyết-xung-đột-merge-conflict' }, // Q4 Git
    { file: '07_GitOps_ArgoCD.md', sec: '⭐ Mô hình Push-based vs Pull-based', id: '2-mô-hình-push-based-vs-pull-based' }, // Q5 ArgoCD
    { file: '10_Monitoring_Prometheus.md', sec: '⭐ Giám sát hệ thống (Monitoring) là gì?', id: 'giám-sát-hệ-thống-monitoring-là-gì' }, // Q6 ELK
    { file: '09_Ansible.md', sec: '⭐ Đặc điểm nổi bật của Ansible', id: '2-đặc-điểm-nổi-bật-của-ansible' }, // Q7 Ansible
    { file: '12_Cloud_AWS_Azure.md', sec: '⭐ AWS (Amazon Web Services)', id: 'aws-amazon-web-services' }, // Q8 Cloud
    { file: '06_CI_CD_Jenkins.md', sec: '⭐ Các nền tảng CI/CD hiện đại', id: 'các-nền-tảng-cicd-hiện-đại' }, // Q9 Jenkins vs Modern
    { file: '06_CI_CD_Jenkins.md', sec: '⭐ Các nền tảng CI/CD hiện đại', id: 'các-nền-tảng-cicd-hiện-đại' }  // Q10 Gitlab vs Github
  ];
  
  essaySets.essay_mock_exam_2.questions.forEach((q, i) => {
    if (refs[i]) {
      q.referenceFile = refs[i].file;
      q.referenceSection = refs[i].sec;
      q.referenceSectionId = refs[i].id;
    }
  });
}

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Successfully updated essay references!');
