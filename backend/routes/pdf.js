const express = require("express");
const router = express.Router();
const puppeteer = require("puppeteer");

router.post("/generate", async (req, res) => {
  try {
    const resume = req.body;

    const html = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; padding: 30px; }
            h1 { color: #333; }
            h2 { color: #555; margin-top: 20px; }
            p { margin: 5px 0; }
            .section { margin-bottom: 15px; }
          </style>
        </head>
        <body>
          <h1>${resume.personal.name}</h1>
          <p>Email: ${resume.personal.email}</p>
          <p>Phone: ${resume.personal.phone}</p>
          <p>Address: ${resume.personal.address}</p>
          <p>LinkedIn: ${resume.personal.linkedin}</p>
          <p>Portfolio: ${resume.personal.portfolio}</p>

          <div class="section">
            <h2>Summary</h2>
            <p>${resume.summary}</p>
          </div>

          <div class="section">
            <h2>Skills</h2>
            <p>${resume.skills.join(", ")}</p>
          </div>

          <div class="section">
            <h2>Experience</h2>
            ${resume.experience.map(exp => `
              <p><strong>${exp.title}</strong> at ${exp.subtitle} (${exp.start} - ${exp.end})</p>
              <p>${exp.description}</p>
            `).join("")}
          </div>

          <div class="section">
            <h2>Education</h2>
            ${resume.education.map(edu => `
              <p><strong>${edu.title}</strong> at ${edu.subtitle} (${edu.start} - ${edu.end})</p>
              <p>${edu.description}</p>
            `).join("")}
          </div>

          <div class="section">
            <h2>Projects</h2>
            ${resume.projects.map(proj => `
              <p><strong>${proj.title}</strong> at ${proj.subtitle} (${proj.start} - ${proj.end})</p>
              <p>${proj.description}</p>
              <p>Link: ${proj.link}</p>
            `).join("")}
          </div>

          <div class="section">
            <h2>Certifications</h2>
            ${resume.certifications.map(cert => `<p>${cert.title}</p>`).join("")}
          </div>

          <div class="section">
            <h2>Languages</h2>
            <p>${resume.languages.join(", ")}</p>
          </div>

          <div class="section">
            <h2>Hobbies</h2>
            <p>${resume.hobbies}</p>
          </div>
        </body>
      </html>
    `;

    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });

    await browser.close();

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=resume.pdf",
    });
    res.send(pdfBuffer);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate PDF" });
  }
});

module.exports = router;
