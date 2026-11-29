# Personal Portfolio Website

A responsive personal portfolio website made with HTML, CSS and JavaScript.

## Project files
- `index.html` — portfolio sections and content
- `css/style.css` — responsive design and styling
- `js/script.js` — mobile navigation, active section navigation, contact form validation and back-to-top button

## Run locally
1. Extract the project ZIP.
2. Open this folder in VS Code.
3. Open `index.html` with the Live Server extension, or open the file directly in a browser.
4. Keep the `css` and `js` folders in their current locations.

## Personalize before submission
Update your name, education, skills, projects, email, GitHub username and LinkedIn URL. Verify all achievements and project descriptions before publishing. Skill bars are illustrative and should reflect your own current self-assessment.

## Contact form limitation
The form currently performs client-side validation only. It does not send or store messages. A working message-delivery feature needs a backend or a trusted form service.

## Deploy to Amazon S3
1. Create an S3 bucket with a unique name.
2. Upload `index.html`, `css/style.css` and `js/script.js`, preserving folder structure.
3. Enable static website hosting and set `index.html` as the index document.
4. Configure access according to your assignment requirements. For a production site, prefer a private S3 bucket behind CloudFront.
5. Open the static website endpoint shown in S3 properties.

S3 website endpoints use HTTP. Use CloudFront for HTTPS.
