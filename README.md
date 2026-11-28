# K. Ganesh — Personal Portfolio

A modern, responsive, five-page personal portfolio made for the **HTML5 Semantic Structure & Accessibility** assignment.

## Pages
- `index.html` — Home
- `about.html` — About and education
- `skills.html` — Skills and learning areas
- `projects.html` — Project showcase
- `contact.html` — Accessible contact form

## Features
- Semantic HTML5 landmarks and page structure
- Accessible skip link, keyboard focus indicators, labeled form fields, live validation messages
- ARIA attributes for mobile navigation and form status
- Responsive CSS for desktop, tablet and mobile
- SEO metadata and descriptive page titles
- JavaScript for menu behavior, current year, and form validation
- Reduced-motion preference support

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a browser. For a local development server, open the folder in VS Code and use the Live Server extension.
3. Navigate between the five pages using the top menu.

## Customize before submission
- Add your actual email address in `contact.html`.
- Replace the example project cards in `projects.html` with projects you have completed.
- Add real links to project repositories if available.
- Review the text and update it to your own details.

## Publish with GitHub Pages
1. Sign in or create a GitHub account.
2. Click **New repository** and name it `ganesh-portfolio`.
3. Choose **Public**, then create the repository.
4. Upload the project files and folders (the five HTML files, `css`, `js`, and `README.md`) to the repository root. Alternatively, use Git:
   ```bash
   git init
   git add .
   git commit -m "Create accessible portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ganesh-portfolio.git
   git push -u origin main
   ```
5. In the repository, go to **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. Wait for GitHub Pages to publish. Your website URL will look like:
   `https://YOUR-USERNAME.github.io/ganesh-portfolio/`
9. Copy that published link (or the repository link) into your assignment's **Submission Link** field.

## Contact form note
The contact form currently validates in the browser only. It does **not** send messages to an inbox. For real submissions, connect a form backend/service and update this README accordingly.
