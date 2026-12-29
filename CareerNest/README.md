# CareerNest – Job Portal Application

A responsive React job portal demo built with Vite, React Router, CSS and LocalStorage.

## Features
- Browse job listings and view job details
- Search by role, skill, company or location
- Faceted filters: remote/on-site, experience, job type and minimum salary
- Application form in a modal
- PDF resume selection with a 5 MB size limit
- Application tracker with status updates and delete option
- Responsive layout for desktop, tablet and mobile

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the `CareerNest` folder in VS Code.
3. Open Terminal in that folder and run:

```bash
npm install
npm run dev
```

4. Open the localhost address printed in the terminal.

## Build for production
```bash
npm run build
npm run preview
```

## Important demo limitations
This is a frontend-only project. Applications and status changes are stored in the browser's LocalStorage. The selected resume's filename is saved, but the actual PDF is **not uploaded or stored**. A real production portal needs a backend, database, authentication, secure file storage and server-side validation. The tracker status is manually editable for demonstration.

## Tech stack
HTML, CSS, JavaScript, React, Vite, React Router, Lucide React, LocalStorage.
