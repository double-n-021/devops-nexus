const fs = require('fs');
const path = require('path');

const mdDir = path.resolve(__dirname, '..');
const outputFile = path.join(__dirname, 'study-data.js');

const files = [
  { id: 'devops_intro', file: '01_DevOps_Introduction.md', icon: '🚀', shortName: 'DevOps Introduction' },
  { id: 'git_github', file: '02_Git_va_GitHub.md', icon: '🔀', shortName: 'Git & GitHub' },
  { id: 'docker', file: '03_Docker_va_Docker_Swarm.md', icon: '🐳', shortName: 'Docker & Docker Swarm' },
  { id: 'kubernetes', file: '04_Kubernetes.md', icon: '☸️', shortName: 'Kubernetes' },
  { id: 'jenkins', file: '05_Jenkins_CICD.md', icon: '🔧', shortName: 'Jenkins CI/CD' },
  { id: 'github_actions', file: '06_GitHub_Actions.md', icon: '⚡', shortName: 'GitHub Actions' },
  { id: 'azure_devops', file: '07_Azure_DevOps.md', icon: '☁️', shortName: 'Azure DevOps' },
  { id: 'ansible', file: '08_Ansible.md', icon: '📦', shortName: 'Ansible' },
  { id: 'argocd', file: '09_ArgoCD_GitOps.md', icon: '🔄', shortName: 'ArgoCD & GitOps' },
  { id: 'terraform', file: '10_Terraform_CloudFormation.md', icon: '🏗️', shortName: 'Terraform & CloudFormation' },
  { id: 'prometheus', file: '11_Prometheus_Grafana.md', icon: '📊', shortName: 'Prometheus & Grafana' },
  { id: 'cloud_aws', file: '12_Cloud_AWS_Azure.md', icon: '🌐', shortName: 'Cloud, AWS & Azure' },
  { id: 'learning_devops', file: '13_Learning_DevOps_Summary.md', icon: '📚', shortName: 'Learning DevOps' },
];

function mdToHtml(md) {
  let html = md;
  
  // Escape HTML entities first (but preserve markdown syntax)
  html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  
  // Images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<div class="study-image-container"><img src="$2" alt="$1" class="study-image" /></div>');

  // EXTRACT CODE BLOCKS
  const codeBlocks = [];
  html = html.replace(/```([a-z]*)\n([\s\S]*?)```/g, (match, lang, code) => {
    let blockHtml;
    if (lang === 'mermaid') {
      // Unescape for mermaid to parse properly
      const unescapedCode = code.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      blockHtml = `<div class="mermaid">${unescapedCode.trim()}</div>`;
    } else {
      blockHtml = `<pre class="study-code"><code>${code.trim()}</code></pre>`;
    }
    const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
    codeBlocks.push(blockHtml);
    return placeholder;
  });
  
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="study-inline-code">$1</code>');

  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  
  // Italic
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // Tables
  html = html.replace(/^(\|.+\|)\s*\n\|[-| :]+\|\s*\n((?:\|.*\|\s*\n)*)/gm, (match, headerRow, bodyRows) => {
    const headers = headerRow.split('|').filter(h => h.trim() !== '');
    const headerHtml = headers.map(h => `<th>${h.trim()}</th>`).join('');
    
    const rows = bodyRows.trim().split('\n').map(row => {
      const cells = row.split('|').filter(c => c.trim() !== '');
      return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
    }).join('\n');
    
    return `\n<div class="table-container"><table class="study-table"><thead><tr>${headerHtml}</tr></thead><tbody>${rows}</tbody></table></div>\n\n`;
  });

  // Helper to generate ID
  const genId = (text) => text.replace(/[*_`]/g, '').replace(/[^a-zA-Z0-9\u00C0-\u024F\u1E00-\u1EFF ]/g, '').trim().replace(/ +/g, '-').toLowerCase();

  // Headings
  html = html.replace(/^#### (.+)$/gm, (m, p1) => `<h4 class="study-h4" id="${genId(p1)}">${p1}</h4>`);
  html = html.replace(/^### (.+)$/gm, (m, p1) => `<h3 class="study-h3" id="${genId(p1)}">${p1}</h3>`);
  html = html.replace(/^## (.+)$/gm, (m, p1) => `<h2 class="study-h2" id="${genId(p1)}">${p1}</h2>`);
  html = html.replace(/^# (.+)$/gm, (m, p1) => `<h1 class="study-h1" id="${genId(p1)}">${p1}</h1>`);

  // Blockquotes
  html = html.replace(/^&gt; (.+)$/gm, '<blockquote class="study-quote">$1</blockquote>');

  // Unordered lists (nested)
  html = html.replace(/^  - (.+)$/gm, '<li class="study-li-nested">$1</li>');
  html = html.replace(/^- (.+)$/gm, '<li class="study-li">$1</li>');
  
  // Horizontal rules
  html = html.replace(/^---+$/gm, '<hr class="study-hr">');

  // Paragraphs - wrap remaining text lines
  const lines = html.split('\n');
  const result = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      result.push('');
    } else if (
      trimmed.startsWith('<h') || trimmed.startsWith('<div') ||
      trimmed.startsWith('<table') || trimmed.startsWith('<thead') || trimmed.startsWith('<tbody') ||
      trimmed.startsWith('<tr') || trimmed.startsWith('<li') || trimmed.startsWith('<hr') ||
      trimmed.startsWith('<blockquote') || trimmed.startsWith('</') ||
      trimmed.startsWith('<code>') || trimmed.startsWith('<ul') || trimmed.startsWith('<ol') ||
      trimmed.startsWith('__CODE_BLOCK_')
    ) {
      result.push(trimmed);
    } else {
      result.push(`<p>${trimmed}</p>`);
    }
  }
  
  html = result.join('\n');

  // RESTORE CODE BLOCKS
  codeBlocks.forEach((block, index) => {
    html = html.replace(`__CODE_BLOCK_${index}__`, block);
  });

  return html;
}

function extractSections(md) {
  const sections = [];
  const lines = md.split('\n');
  for (const line of lines) {
    const m2 = line.match(/^## (.+)$/);
    const m3 = line.match(/^### (.+)$/);
    if (m2) {
      sections.push({ level: 2, title: m2[1].replace(/[*_`]/g, ''), id: m2[1].replace(/[^a-zA-Z0-9\u00C0-\u024F\u1E00-\u1EFF ]/g, '').trim().replace(/ +/g, '-').toLowerCase() });
    } else if (m3) {
      sections.push({ level: 3, title: m3[1].replace(/[*_`]/g, ''), id: m3[1].replace(/[^a-zA-Z0-9\u00C0-\u024F\u1E00-\u1EFF ]/g, '').trim().replace(/ +/g, '-').toLowerCase() });
    }
  }
  return sections;
}

let output = 'const studyMaterials = {\n';

for (const f of files) {
  const filePath = path.join(mdDir, f.file);
  const md = fs.readFileSync(filePath, 'utf-8');
  const htmlContent = mdToHtml(md);
  const sections = extractSections(md);
  
  // Escape for JS string
  const escapedHtml = htmlContent
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$/g, '\\$');
  
  output += `  "${f.id}": {\n`;
  output += `    title: ${JSON.stringify(f.shortName)},\n`;
  output += `    icon: ${JSON.stringify(f.icon)},\n`;
  output += `    fileName: ${JSON.stringify(f.file)},\n`;
  output += `    sections: ${JSON.stringify(sections)},\n`;
  output += `    content: \`${escapedHtml}\`\n`;
  output += `  },\n`;
}

output += '};\n';

fs.writeFileSync(outputFile, output, 'utf-8');
console.log(`Generated study-data.js (${(output.length / 1024).toFixed(1)} KB)`);
