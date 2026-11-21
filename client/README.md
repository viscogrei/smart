# Smart Green & Associates — Website

## Development

Install dependencies and start the Create React App development server:

```powershell
npm install
npm start
```

Run `npm run build` to generate a production build in `build/`.

The consultation form sends only after the client submits it and agrees to the
privacy notice. EmailJS delivery requires these values in a local `.env` file:

- `REACT_APP_SERVICE_ID`
- `REACT_APP_TEMPLATE_ID`
- `REACT_APP_USER_ID`

Configure the EmailJS template to deliver to the chambers and accept the
`name`, `email`, `reply_to`, `phone`, `message`, `reference`, `state`, `track`,
`matter`, `mode`, `preferred_date`, and `preferred_time` template parameters.
Use the EmailJS browser/public key for `REACT_APP_USER_ID`; never put a private
email-service credential in a `REACT_APP_*` variable, because client variables
are included in the public build. Restrict allowed origins and enable the
provider's available anti-abuse controls (such as CAPTCHA and sending limits).

If EmailJS is not configured or delivery fails, the form reports that the
request was not sent and offers direct WhatsApp and email links. Case facts are
not placed in the WhatsApp URL.

Do not commit `.env` files or private credentials.
