# AngularLandingPage (Forma Interior)

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.1.5 and is deployed on **Firebase Hosting**.

---

## Prerequisites

- Node.js (LTS recommended)
- Angular CLI
  ```bash
  npm i -g @angular/cli
  ```
- Firebase CLI
  ```bash
  npm i -g firebase-tools
  ```

---

## Install dependencies

```bash
npm install
```

---

## Run locally (development)

```bash
ng serve
```

Open: `http://localhost:4200/`

---

## Build (production)

```bash
ng build --configuration production
```

Output is generated under:

- `dist/angular-landing-page/browser/`

> NOTE: This project uses SSR build output (`browser/` and `server/` folders). We host the **browser** output on Firebase.

---

## Firebase Hosting setup (one-time)

1. Login:
   ```bash
   firebase login
   ```

2. Initialize hosting (if not already):
   ```bash
   firebase init hosting
   ```
   Use these settings:
   - Public directory: `dist/angular-landing-page/browser`
   - Configure as SPA: **Yes**
   - Overwrite index.html: **No**

3. Confirm `firebase.json` contains:
   ```json
   {
     "hosting": {
       "public": "dist/angular-landing-page/browser",
       "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
       "rewrites": [{ "source": "**", "destination": "/index.html" }]
     }
   }
   ```

---

## Deploy to Firebase (production)

Run:

```bash
ng build --configuration production
firebase deploy
```

Firebase will output the live Hosting URL (example):
- `https://<project-id>.web.app`

---

## Custom domain (GoDaddy) setup

If a custom domain is used:
1. Firebase Console → Hosting → Add custom domain
2. Add DNS records in GoDaddy exactly as Firebase suggests (A/TXT/CNAME).
3. Wait for DNS propagation and HTTPS certificate provisioning.

---

## Favicon notes (important)

This project copies static files from the `public/` folder (as per `angular.json` assets config).  
So favicon must be placed here:

- `public/favicon.ico`

Do **NOT** edit `dist/` directly because it is regenerated on every build.

To update favicon:
1. Replace `public/favicon.ico`
2. Rebuild and deploy:
   ```bash
   ng build --configuration production
   firebase deploy
   ```

---

## Troubleshooting

### Site shows "index.html not found"
Make sure `firebase.json` `public` is:
- `dist/angular-landing-page/browser`

Then rebuild + deploy.

### Favicon not updating
Favicons are heavily cached. Use hard refresh (Cmd+Shift+R / Ctrl+F5) or open in Incognito.

---

## Additional Resources

- Angular CLI Overview: https://angular.dev/tools/cli
- Firebase Hosting: https://firebase.google.com/docs/hosting
