# Gangadhar V - Developer Portfolio

A highly responsive, modern professional portfolio built with React and Vanilla CSS, featuring a unique "Liquid Glassmorphism" design aesthetic. 

**[View Live Demo](https://gangadhar-v.vercel.app)** *(Replace with your actual Vercel link after deployment)*

---

## ✨ Features

- **Liquid Glassmorphism UI:** Custom CSS keyframe animations creating a fluid, mesmerizing background paired with frosted glass components.
- **Embedded Video Demos:** Project cards feature seamless video playback with thumbnail overlays to showcase complex AI and ML applications instantly.
- **Config-Driven Architecture:** All portfolio content (projects, skills, links, resume) is centralized in `src/config.js` for zero-friction updates without touching UI components.
- **Fully Responsive:** Fluid typography and advanced CSS Grid ensure the layout looks perfect on mobile, tablet, and desktop viewports.
- **ATS-Ready Resume Integration:** Built-in PDF resume download functionality, paired with a matching LaTeX-generated resume.

## 🛠️ Tech Stack

- **Frontend Framework:** React (Vite)
- **Styling:** Vanilla CSS3 (Custom keyframe animations, Grid, Flexbox)
- **Icons:** Tabler Icons (`@tabler/icons-react`)
- **Deployment:** Vercel

## 🚀 Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/gangadharv444/gangadhar-portfolio.git
   cd gangadhar-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

## 📁 Updating Content

You do not need to modify React components to update your portfolio. Simply edit the `src/config.js` file:
- Update project details, videos, and GitHub links.
- Add or remove skills.
- Update your social links (LinkedIn, LeetCode, GitHub).

To update your resume, compile `resume.tex` via Overleaf, download the PDF as `resume.pdf`, and place it in the `public/` directory.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
