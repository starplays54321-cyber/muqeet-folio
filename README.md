# Abdul Muqeed's Folio

A modern, dark-themed personal branding & digital marketing portfolio built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

---

## 1. Running the Website Locally

### Prerequisites
- [Node.js LTS](https://nodejs.org/) (v18+ recommended)

### Steps
```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal (typically `http://localhost:5173`).

To create a production build:
```bash
npm run build
npm run preview
```

---

## 2. Replacing Your Photograph

Your uploaded photograph is already placed at:

```
public/images/abdul-muqeed.jpg
```

To replace it later:
1. Save your new photo as `public/images/abdul-muqeed.jpg` (overwrite the existing file), **or**
2. Save it with a different filename in `public/images/` and update `PROFILE.portraitPath` inside `src/data/portfolioData.ts`.

---

## 3. Updating Your Personal Information

All editable content lives in one centralized file:

```
src/data/portfolioData.ts
```

From that single file, you can update:
- **Brand name, headlines, and bio copy** (`PROFILE`)
- **CV download link** (`PROFILE.cvUrl` — put your PDF at `public/cv/abdul-muqeed-cv.pdf` and set `cvUrl: '/cv/abdul-muqeed-cv.pdf'`)
- **Contact details** (`email`, `phone`, `location`)
- **Social media links** (`SOCIAL_LINKS` — change `isPlaceholder` to `false` once you add your real URLs)
- **Services**, **Skills**, **Tools**, **Journey Timeline**, and **Testimonials**

---

## 4. Adding New Portfolio Projects

In `src/data/portfolioData.ts`, add or edit objects in the `PROJECTS` array. Each project supports:
- `title`, `category`, `isDemo` (set to `false` for real completed work)
- `visualTheme`: `'lime' | 'emerald' | 'cyan' | 'amber' | 'violet' | 'slate'`
- `thumbnailLabel`, `summary`, `overview`, `role`, `strategy`, `results`, and `tools`

---

## 5. Connecting Your Contact Form

The contact form includes client-side validation and honest status handling. To deliver messages to your email inbox:

1. Create a free form endpoint at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com).
2. Paste the endpoint URL into `src/data/portfolioData.ts`:
   ```ts
   formEndpoint: 'https://formspree.io/f/yourFormId',
   ```
3. Rebuild and redeploy. Submissions will now send live.

---

## 6. Deploying Online

This project deploys effortlessly to **Vercel**, **Netlify**, or **Cloudflare Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`

After deploying, replace `https://your-domain.com/` with your real domain in:
- `index.html` (canonical URL & Open Graph URL)
- `public/robots.txt`
- `public/sitemap.xml`
