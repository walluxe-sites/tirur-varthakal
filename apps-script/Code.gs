/*
 * Tirur Varthakal — Google Apps Script starter
 *
 * Sheet columns (row 1):
 * id | title | summary | content | language | category | image | source | date | status
 *
 * SECURITY:
 * - This file is a backend starter, not a complete production admin app.
 * - Deploy the public reader as a read-only web app.
 * - Do NOT add a write method to the public endpoint.
 * - Build/serve the admin UI inside Apps Script and restrict access to named Google accounts.
 * - Never put admin secrets in GitHub Pages JavaScript.
 */

const SHEET_NAME = "News";

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sheet) return json_({ error: "News sheet not found" });

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return json_([]);

  const headers = values.shift().map(String);
  const rows = values
    .filter(row => String(row[headers.indexOf("status")] || "").toLowerCase() === "published")
    .map(row => {
      const item = {};
      headers.forEach((header, index) => item[header] = row[index]);
      return {
        id: String(item.id || ""),
        title: String(item.title || ""),
        summary: String(item.summary || ""),
        content: String(item.content || ""),
        language: String(item.language || "ml"),
        category: String(item.category || "local"),
        image: String(item.image || ""),
        source: String(item.source || ""),
        date: item.date instanceof Date ? item.date.toISOString() : String(item.date || ""),
        published: true
      };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return json_(rows);
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
