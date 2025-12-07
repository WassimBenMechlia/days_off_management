const path = require("path");
const fs = require("fs");
const puppeteer = require("puppeteer");

(async () => {
  const projectRoot = process.cwd();
  const htmlPath = path.join(projectRoot, "docs", "crud-presentation.html");
  if (!fs.existsSync(htmlPath)) {
    console.error("HTML file not found:", htmlPath);
    process.exit(1);
  }
  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const page = await browser.newPage();
    await page.goto("file://" + htmlPath, { waitUntil: "networkidle0" });
    const pdfPath = path.join(projectRoot, "CRUD_Presentation.pdf");
    await page.pdf({ path: pdfPath, format: "A4", printBackground: true });
    console.log("PDF generated at", pdfPath);
  } finally {
    await browser.close();
  }
})();
