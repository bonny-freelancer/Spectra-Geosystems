const fs = require("fs");
const pdf = require("pdf-parse");

// Path to PDF inside blogs folder
const inputPath = "blogs/Understanding Hydrographic Surveys.pdf";
const outputPath = "blogs/understanding-hydrographic-surveys.html";

// Read PDF
let dataBuffer = fs.readFileSync(inputPath);

pdf(dataBuffer).then(function(data) {
    let text = data.text;

    // Convert to HTML
    let htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Understanding Hydrographic Surveys</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: auto; padding: 20px; }
            h1 { color: #2B677A; }
            h2 { color: #1A4D5E; margin-top: 20px; }
            p { margin-bottom: 15px; }
            ul { margin-left: 20px; }
        </style>
    </head>
    <body>
        <h1>Understanding Hydrographic Surveys</h1>
        <p>${text.replace(/\n\s*\n/g, "</p><p>").replace(/\n/g, "<br>")}</p>
    </body>
    </html>
    `;

    fs.writeFileSync(outputPath, htmlContent, "utf-8");
    console.log("✅ Blog created → " + outputPath);
});
