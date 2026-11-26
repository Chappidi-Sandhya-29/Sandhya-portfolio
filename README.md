# Sandhya Chappidi — React Portfolio

A responsive React + Vite portfolio built from the details in the supplied resume.

## 1. Install the tools
- Install Node.js (LTS): https://nodejs.org/
- Use VS Code or another editor.

## 2. Open the project
Extract `sandhya-portfolio.zip`, then open the `sandhya-portfolio` folder in VS Code.

## 3. Install dependencies
Open the VS Code terminal (**Terminal → New Terminal**) and run:

```bash
npm install
```

## 4. Start the development server

```bash
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

## 5. Build for deployment

```bash
npm run build
```

The production website will be generated in the `dist` folder. You can deploy that folder to a static hosting service such as Netlify or Vercel.

## Project structure

```text
sandhya-portfolio/
├── public/
│   └── Sandhya_Chappidi_Resume.pdf
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

## Personalize before publishing
- Update the email, phone, LinkedIn, and GitHub values in `src/App.jsx` if needed.
- Add actual project repository/demo URLs only after you have them. The resume did not include project-specific links, so project cards currently describe the work without inventing links.
- Check that your resume PDF is present in `public/`; the hero's “View resume” link opens that file.
- The phone number is included in the profile data for your reference; add a phone contact link to the page if you want it displayed.

## Included interactions
- Responsive mobile navigation
- Active navigation section tracking while scrolling
- Dark/light theme switch
- Hover effects on skill cards and buttons
- Email links for contacting you
