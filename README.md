# Smart Green & Associates

React website for Smart Green & Associates, Barristers & Solicitors.

## Run locally

```powershell
cd client
npm install
npm start
```

Create a production build with `npm run build` from the `client` directory.
The app uses React Router, Bootstrap, EmailJS, and the Smart Green visual
identity and Nigerian legal service content.

The consultation form sends through EmailJS only after explicit submission and
consent. Configure `REACT_APP_SERVICE_ID`, `REACT_APP_TEMPLATE_ID`, and the
EmailJS browser/public key as `REACT_APP_USER_ID` in a local environment file.
Client-side environment values are public in production builds; never put
private service credentials in `REACT_APP_*` variables. Restrict allowed
origins and enable the provider's anti-abuse controls. Do not commit `.env`
files or private credentials.
