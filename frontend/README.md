# Enterprise RBAC frontend

The Next.js Pages Router frontend provides account registration and recovery,
an authenticated administration dashboard, user and profile management, role
and permission CRUD, a role-permission matrix, category management, and product
catalogue management.

## Connect to the backend

Create `frontend/.env.local` and set the backend API base URL:

```env
BACKEND_API_URL=http://localhost:3001/api
```

The frontend proxies API and upload requests through Next.js, avoiding browser
CORS issues. Run the backend on port `3001` (for example, set `PORT=3001` in
its environment file), then start the frontend:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Sign in with an account
that has the permissions needed for the administration sections. Backend
authorization errors are shown in the interface.

## Production

Set `BACKEND_API_URL` to the deployed backend API base URL, then run:

```bash
npm run build
npm start
```
