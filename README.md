# SkillBridge – Job Portal & Recruitment Platform

🌐 Live Website: https://skillbridge-job-portal.netlify.app/

A React + Node.js + Express + MongoDB job portal with a refreshed, presentation-focused interface.

## Presentation-ready frontend
- Dark navy hero section with an opportunity dashboard preview and clear calls to action
- Refined jobs listing with responsive search filters and redesigned job cards
- Candidate and recruiter dashboards with summary metrics, profile tools, job posts and application tracking
- Split-panel sign-in and registration experience
- Responsive layouts for desktop, tablet and mobile

## Features included
- Candidate and recruiter registration/login
- JWT authentication and role-based route protection
- Candidate profile editing and resume upload to Cloudinary
- Recruiter job posting, listing, editing and deletion
- Job search by keyword, location, skill and experience
- Candidate job applications and duplicate-application protection
- Application status tracking (Applied, Under Review, Shortlisted, Rejected, Hired)
- In-app notifications and optional email notifications
- Candidate and recruiter dashboards

## Requirements
- Node.js 18+
- MongoDB local service or MongoDB Atlas
- Cloudinary account for resume upload (optional until upload is used)

## 1. Start backend
```bash
cd backend
npm install
copy .env.example .env
```
Edit `.env`: set `MONGO_URI`, a long random `JWT_SECRET`, and Cloudinary credentials for resume uploads.
```bash
npm run dev
```
Backend: http://localhost:5000  
Health check: http://localhost:5000/api/health

## 2. Start frontend (new terminal)
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```
Frontend: http://localhost:5173

The frontend includes `vite.config.js` with the React plugin and automatic JSX runtime. You do not need to import `React` in every `.jsx` file when using this configuration.

## Test flow
1. Register a Candidate account and complete the profile.
2. Register a separate Recruiter account.
3. Login as recruiter and post a job.
4. Login as candidate, search the job and apply.
5. Login as recruiter and update the application status.
6. Login as candidate to see the updated status and notifications endpoint.

## API overview
- `POST /api/auth/register` – register candidate/recruiter
- `POST /api/auth/login` – login
- `GET /api/auth/me` – current user
- `GET /api/jobs` – search jobs (`search`, `location`, `skill`, `experience`)
- `GET /api/jobs/:id` – job details
- `POST /api/jobs` – recruiter creates job
- `GET /api/jobs/mine` – recruiter's jobs
- `PUT /api/jobs/:id` – recruiter edits own job
- `DELETE /api/jobs/:id` – recruiter deletes own job
- `POST /api/applications/:jobId` – candidate applies
- `GET /api/applications/mine` – candidate applications
- `GET /api/applications/recruiter/all` – recruiter applications
- `PATCH /api/applications/:id/status` – recruiter changes status
- `GET /api/applications/notifications/mine` – current user's notifications
- `GET /api/profile` and `PUT /api/profile` – candidate profile
- `POST /api/profile/resume` – upload resume (`multipart/form-data`, field name `resume`)

## Important production notes
- Never commit `.env` files or secrets.
- Public registration cannot create admin users. Create an admin account manually through a secure database/admin process.
- Add pagination, rate limiting, request validation, audit logging, CSRF strategy if cookie auth is introduced, and automated tests before production use.
- The admin dashboard is currently a protected placeholder; admin user management/moderation is not implemented in this starter.
- Job update API is implemented; an edit form is not yet included in the recruiter UI.
- Email sends only after SMTP variables are configured. Otherwise messages are logged by the backend.
