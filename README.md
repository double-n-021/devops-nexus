<div align="center">
  <h1>DevOps Nexus Quiz</h1>
  <p><b>Automated Quiz & Knowledge Assessment Web Application for DevOps</b></p>
  
  [![Vercel](https://img.shields.io/badge/Deployed-Vercel-000000.svg?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)
  [![Firebase](https://img.shields.io/badge/Database-Firebase-FFCA28.svg?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
</div>

---

**DevOps Nexus Quiz** is a web application designed to help users review and test their knowledge of DevOps concepts. The application provides a comprehensive question bank, including multiple-choice and essay questions, wrapped in a developer-friendly Dark Mode interface.

<div align="center">
  <img src="img/login_screen.png" alt="Login Screen" width="48%">
  <img src="img/main_interface.png" alt="Main Interface" width="48%">
</div>

## 1. Key Features

* **Master Test Mode**: An advanced testing mode where users can select at least 3 question sets. The system automatically merges and randomly selects 40 questions to create a comprehensive test.
* **Real-time Timer**: Includes a countdown timer and tracks the exact duration of each test session.
* **Leaderboard**: Displays a ranking of users based on their scores and completion time. The top user in the Master Test mode receives a visual Gold Crown indicator.
* **User Interface**: Designed with a minimalist Dark Mode, utilizing subtle micro-animations for a responsive experience on both desktop and mobile devices.
* **Progress Tracking**: Integrates with Firebase to securely save test scores and maintain the online leaderboard.
* **Review System**: Each question includes detailed explanations and reference links back to the original lecture materials for effective studying.

## 2. Project Structure

The source code is organized into a clean folder structure for maintainability:

<details>
<summary><b>Click to expand folder structure</b></summary>

```text
/devops-nexus
├── index.html              # Main application layout
├── style.css               # Styling (Vanilla CSS with variables)
├── app.js                  # Core application logic
├── data.js                 # Multiple-choice question bank
├── study-data.js           # Essay questions and dictionary
├── firebase-config.js      # Firebase connection configuration
├── img/                    # Image assets and diagrams
└── scripts/                # Utility and data processing scripts
    ├── generators/         # Scripts to generate data from Markdown
    ├── fixers/             # Data cleaning and patching scripts
    ├── dictionaries/       # Translation and dictionary tools
    ├── assets/             # Temporary data and text lists
    └── misc/               # Miscellaneous utilities
```
</details>

---

## 3. Getting Started

Because the application is built entirely with vanilla web technologies (HTML/CSS/JS), it does not require complex build tools or Node.js to run locally.

1. **Run Locally:**
   Open the `index.html` file directly in any modern web browser, or use an extension like **Live Server** in VS Code for hot-reloading.

2. **Deployment:**
   The source code is production-ready and can be deployed directly to static hosting platforms such as **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 4. Author

| Name | Role | GitHub Profile |
|---|:---:|---|
| **Bui Dang Nhat Nguyen** | DevOps Engineering | [@double-n-021](https://github.com/double-n-021) |

---
*Copyright © 2026 double-n.*
