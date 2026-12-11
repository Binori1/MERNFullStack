device-portal-app/
│
├── server.js          Starting point: sessions, sign-in guards, connects the files
├── config.js          All settings: Entra IDs and secret, port, admin role,
│                      Group Tags, database connection
├── auth.js            Microsoft sign-in (/auth/...), Portal.Admin check,
│                      Graph token, guards that block anyone not signed in
├── routes.js          Every /api address + one-serial check, CSV reading,
│                      saving history, error messages
├── graph.js           The ONLY file that calls Microsoft Graph (Autopilot)
├── db.js              The ONLY file that talks to the database (SQLite, in use)
├── db-azuresql.js     Azure SQL version of db.js (rename to db.js to use)
├── db-mysql.js        MySQL version of db.js (rename to db.js to use)
│
├── package.json       Libraries + "npm start" / "npm run dev"
├── package-lock.json  Exact library versions
├── .env.example       Template for secrets (copy to .env)
├── .gitignore         Keeps .env, node_modules, data, uploads out of Git
│
├── data/portal.db     Created on first run (SQLite only)
├── uploads/           Created on first CSV upload; files deleted after import
│
└── public/            Runs in the BROWSER
    ├── login.html     Sign-in page
    ├── index.html     The portal: Blades sidebar, 3 action cards, Reports
    ├── console.css    Your original styles + Reports + sign-in page
    └── console.js     All browser code: one function per button
