# S Rajathesh Bhat – Personal Portfolio Website

A modern, dark-themed personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Project Structure

- `index.html` – SEO metadata, Open Graph tags, favicon, and Google Fonts
- `public/profile.jpg` – Profile photograph
- `public/favicon.svg` – Brand favicon
- `public/resume.pdf` – *(Place your actual resume PDF here so the Download Resume buttons serve it directly)*
- `src/data/portfolioData.js` – Portfolio content, education, skills, projects, and profile links
- `src/components/` – Modular UI sections (`Navbar`, `Hero`, `About`, `Skills`, `Education`, `Projects`, `Achievements`, `GitHubActivity`, `Contact`, `Footer`)
- `vercel.json` – Vercel SPA routing configuration

## Setup & Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Add your Resume PDF & LinkedIn URL**

   - Copy your actual resume PDF file to `public/resume.pdf`.
   - Copy `.env.example` to `.env` and set `VITE_LINKEDIN_URL` to your LinkedIn profile URL (or update `linkedinUrl` in `src/data/portfolioData.js`).

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Create a production build**

   ```bash
   npm run build
   npm run preview
   ```

## Contact Form Email Delivery

The contact form in `src/components/Contact.jsx` supports:
- **FormSubmit AJAX** (`https://formsubmit.co/ajax/rajathmkt95@gmail.com`) out of the box (confirm the one-time activation email sent to `rajathmkt95@gmail.com` after the first submission).
- **EmailJS** (optional): Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env` or Vercel Environment Variables.
- **Web3Forms** (optional): Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env` or Vercel Environment Variables.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import the repository.
3. Keep the default Vite settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variables (`VITE_LINKEDIN_URL`, and optional EmailJS/Web3Forms keys) in **Project Settings → Environment Variables**.
5. Click **Deploy**.
