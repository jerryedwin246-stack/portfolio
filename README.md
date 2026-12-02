# Diamond's Dev — Portfolio (Next.js + React)

A multi-page portfolio: **Home, About, Resume, Services, Projects, Contact**.
Built with Next.js (App Router), React and plain JavaScript.

## Run it

Requires Node.js 18.18+. In the folder that contains `package.json`:

```bash
npm install     # only needed once (or when package.json changes)
npm run dev
```

Open http://localhost:3000.

## Things to do first

1. Put your photo at `public/images/Designer.png`.
2. Open `data/site.js` and replace everything marked `EDIT ME`
   (social links, location, education, experience, skill levels).
3. For the contact form to email you directly, copy `.env.local.example` to
   `.env.local` and paste your free Web3Forms key (web3forms.com).
   Restart `npm run dev` afterwards.

## Where to edit things

| What | File |
| --- | --- |
| Name, contact info, skills, services, projects, resume | `data/site.js` |
| Colors (one block at the top) | `app/globals.css` |
| Page layouts | `app/**/page.js` |
| Menu, footer, rows, form | `components/*.js` |

### Add a project

Add an object to `projects` in `data/site.js`:

```js
{
  image: "/images/my-project.png",  // file inside public/images (or use emoji: "🌐")
  imageAlt: "My Project screenshot",
  title: "My Project",
  description: "One or two sentences.",
  tags: ["Next.js", "React"],
  href: "https://my-project.vercel.app/",   // "#" shows a "Coming soon" button
},
```

### Change the colors

Edit the `:root` block at the top of `app/globals.css`. `--accent` is the orange
and `--accent-2` the amber. For example `--accent: #46b94f;` makes it green.

## Deploy

Push to GitHub and import the repo on Vercel. Add `NEXT_PUBLIC_WEB3FORMS_KEY`
under Project Settings > Environment Variables so the contact form works live.
