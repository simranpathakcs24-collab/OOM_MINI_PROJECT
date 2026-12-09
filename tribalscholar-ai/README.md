# TribalScholar AI – React Frontend

A frontend-only academic demonstration prototype for SIH26239:
AI-Enabled Scholarship and Fellowship Management System for Scheduled Tribes.

## Requirements
- Node.js 18 or later
- npm

## Run locally
1. Extract the ZIP.
2. Open a terminal in the `tribalscholar-ai` folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown by Vite (usually http://localhost:5173).

## Demo login
Choose a role on the sign-in screen. Use any password:
- Student: aarav@example.com
- Administrator: admin@tribal.gov.in
- Verification Officer: verify@tribal.gov.in
- Scholarship Officer: officer@tribal.gov.in

Password is not validated in this frontend demo. Select the matching role.

## Included functionality
- Role-based demo login and student registration
- Student dashboard and profile editing
- Scholarship search and filters
- Rule-based AI recommendation demo and eligibility matching
- Application form and local file selection
- Application status tracking
- Verification and correction workflow
- Scholarship officer approval/rejection workflow
- Simulated disbursement
- Rule-based ScholarAI chatbot
- Notifications
- Admin scheme CRUD, user listing and reports
- Local browser persistence via localStorage

## Important limitations
- No backend, database, external API or real AI model is connected.
- Data is stored in the current browser using localStorage.
- File selection is for UI demonstration only; files are not uploaded to a server.
- Login is a role-based demo and does not provide real authentication.
- Payment/disbursement is simulated. No real funds are transferred.
- Scholarship data and eligibility rules are sample data. Verify official scheme information before real-world use.
