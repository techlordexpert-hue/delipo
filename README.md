# Delipo Marketplace (flat package: NO folders)
Use this package if folders keep getting lost when you upload to GitHub. Every file sits at the top level.

## Method A (recommended): deploy without GitHub
1. Unzip this package.
2. Windows: double-click DEPLOY-WINDOWS.bat (Mac: DEPLOY-MAC.command). It needs Node.js (free, nodejs.org, LTS version).
3. Log in to Vercel in the browser window that opens, then answer: Set up and deploy = Y, Link to existing project = Y, project name = your Delipo project.
4. The window prints a "Production:" address. Open it: the login screen must end with "Delipo v14".
5. Then do the one-time settings (database, admin password, Paystack key) and redeploy.
Any error is printed in plain text in that window.

## Method B: deploy through GitHub

1. Delete everything in your GitHub repository, then upload ALL the files from this package (select all of them). There are no folders to forget.
2. Vercel > Settings > General: leave Root Directory empty, Framework Preset "Other", and turn OFF any Output Directory / Build Command overrides.
3. Vercel > Storage: connect an Upstash Redis database to the project.
4. Vercel > Settings > Environment Variables: PAYSTACK_SECRET_KEY, ADMIN_USER, ADMIN_PASSWORD, ADMIN_KEY, SMS_API_URL, SMS_API_KEY (see .env.example). Log in as admin with ADMIN_USER and ADMIN_PASSWORD, then change the password in Admin > Settings..
5. Redeploy, then open https://YOUR-SITE.vercel.app/api/health : you should see text starting with {"functions":true and "database":true.
6. The login screen should end with "Delipo v14 · live".

If the site still shows an old screen (no "Delipo v14" at the bottom): Vercel > Deployments > top row. "Error" means a file is missing or misnamed: every file in this package must be uploaded. No new row means Vercel > Settings > Git is not watching the branch you uploaded to.

## Setting up the three red items (one time)
The login screen's "Almost ready" check lists what is missing. In Vercel:
1. **Shared database**: Storage > Create/Connect an Upstash Redis database to this project.
2. **Paystack key, Admin login**: Settings > Environment Variables, add PAYSTACK_SECRET_KEY, ADMIN_USER, ADMIN_PASSWORD, ADMIN_KEY (apply to Production).
3. Deployments > top row > Redeploy. Environment variables only take effect after a redeploy.

## Download the app
Visitors see a popup (Install / Not now) and a permanent "Get the Delipo app" card on the home page plus a "Download the Delipo app" link on the login screen. It installs the site as an app (Android, iPhone, desktop). To also offer an Android APK file, upload it to your site and put its address in config.js as apkUrl:'/delipo.apk'.

## Guest browsing
Visitors land on the market, not on a sign-up screen. They can browse stores and products and fill a cart. The site asks them to create an account only when they check out, rent a store, message a shop, leave a review or open their account, then returns them to where they were. This uses a public "pub" action in db.js that shares only stores, products and reviews, never users, orders or chats.
