const fs = require('fs');
const dataPath = 'f:\\HK_VI_2026\\NT548_Cong-nghe-DevOps-va-ung-dung\\On-thi\\quiz-app\\data.js';

let d = fs.readFileSync(dataPath, 'utf-8');
const evalContent = d.replace('const quizSets', 'var quizSets').replace('const essaySets', 'var essaySets');
eval(evalContent);

const fileMapping = {
  '02_Git_GitHub.md': '02_Git_va_GitHub.md',
  '10_Terraform.md': '10_Terraform_CloudFormation.md',
  '03_Docker_Swarm.md': '03_Docker_va_Docker_Swarm.md',
  '11_Monitoring_Prometheus_Grafana.md': '11_Prometheus_Grafana.md',
  '04_Docker_Containers.md': '03_Docker_va_Docker_Swarm.md',
  '06_CI_CD_Jenkins.md': '05_Jenkins_CICD.md',
  '05_Kubernetes.md': '04_Kubernetes.md',
  '08_IaC_Terraform.md': '10_Terraform_CloudFormation.md',
  '07_GitOps_ArgoCD.md': '09_ArgoCD_GitOps.md',
  '10_Monitoring_Prometheus.md': '11_Prometheus_Grafana.md',
  '09_Ansible.md': '08_Ansible.md'
};

let fixedCount = 0;

const fixRefs = (obj) => {
  Object.keys(obj).forEach(key => {
    obj[key].questions.forEach(q => {
      if (q.referenceFile && fileMapping[q.referenceFile]) {
        q.referenceFile = fileMapping[q.referenceFile];
        fixedCount++;
      }
    });
  });
};

fixRefs(quizSets);
fixRefs(essaySets);

const quizStr = JSON.stringify(quizSets, null, 2);
const essayStr = JSON.stringify(essaySets, null, 2);
const output = 'const quizSets = ' + quizStr + ';\n\nconst essaySets = ' + essayStr + ';\n';

fs.writeFileSync(dataPath, output, 'utf-8');
console.log('Fixed ' + fixedCount + ' references.');
