# Google Sheets + Apps Script setup (read-only public feed)

1. Create a Google Spreadsheet named `Tirur Varthakal News`.
2. Rename the first sheet to `News`.
3. Put these exact headings in row 1:

   `id | title | summary | content | language | category | image | source | date | status`

4. Add a test row. Use `published` in the status column only after the report is verified.
5. Open Extensions → Apps Script.
6. Paste the contents of `Code.gs`.
7. Save the project.
8. Deploy → New deployment → Web app.
9. For the public read-only feed, choose execution as the spreadsheet owner and the least restrictive access setting needed for public reading. This endpoint only returns rows marked `published`.
10. Copy the web app URL and place it in `js/config.js` as `NEWS_API_URL`.
11. Test the endpoint in a private/incognito browser window. Confirm it returns only published stories.

## Admin publishing security

Do not add an unauthenticated `doPost()` write handler to this public web app. A public endpoint with a secret embedded in the frontend is not secure.

For the next stage, create a separate Apps Script admin web app using HTML Service and server-side functions. Restrict access to the publisher's Google account(s), validate their email server-side where supported, and perform add/edit/delete operations only from that authenticated app. Keep the public `doGet()` feed read-only.

Apps Script quotas and deployment access policies can change. Test using the actual Google accounts that will operate the site before launch.
