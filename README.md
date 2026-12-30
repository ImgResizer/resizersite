# Next Page Resize

Live URL: [https://imageresize.dpdns.org/](https://imageresize.dpdns.org/)
Contact: `thehostwost@gmail.com`

## Features
- Single fixed dark/black theme with crisp white text (matches clean utility layout)
- Code-drawn inline SVG logo (`favicon.svg` + inline SVG in navbar)
- 10 client-side image tools: Resize, Bulk Resize, Compress (Target KB + Before/After slider), Crop, Convert (`JPG`, `PNG`, `WebP`, `BMP`, `ICO`), Rotate & Flip, Image to PDF, Watermark, Photo Filters, Color Picker
- Firebase Analytics + Google Sign-In + Email/Password Login with **10 failed attempts / 10-minute lockout**
- Dedicated AdSense-ready pages: `about.html`, `faq.html`, `privacy-policy.html`, `terms.html`, `contact.html`
- Google AdSense code + `ads.txt` included

## Deployment Checklist
1. Upload all files to your GitHub repo root (`CNAME` points to `imageresize.dpdns.org`).
2. In **Firebase Console**:
   - **Authentication → Sign-in method**: Enable **Google** and **Email/Password**.
   - **Authentication → Settings → Authorized domains**: Add `imageresize.dpdns.org`.
   - **Firestore Database → Rules**: Paste `firestore.rules` and click **Publish**.
   - **Storage → Rules** (if enabled): Paste `storage.rules` and click **Publish**.
   - Recommended: Enable **Firebase App Check** (reCAPTCHA v3) for extra bot protection.
3. Add your **Google Search Console** verification code in `index.html` and submit `https://imageresize.dpdns.org/sitemap.xml`.
4. Verify your domain & `ads.txt` inside **Google AdSense**.

