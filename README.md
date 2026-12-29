# Mr. CAFE website (React + Vite)

Single-page website based on the Foodu theme, Home Version Three.

## Run and build

    npm install
    npm run dev        # local preview
    npm run build      # creates the "dist" folder

## Deploy (Hostinger or any PHP hosting)

Upload everything **inside** `dist` to `public_html`. The site also works in a subfolder.

## What to edit

| What | File |
| --- | --- |
| All text, phone numbers, email, stats, reviews | `src/data/content.js` |
| All photos | `src/data/images.js` |
| Colours, spacing, responsive rules | `src/custom.css` |
| Logo | `public/images/logo.png` |
| Enquiry form email addresses | `public/contact.php` |

## Replace a stock photo with an original

1. Copy the photo into `public/images/photos/`, for example `about.jpg`.
2. In `src/data/images.js`, change `about: pexels(1833586, 900)` to `about: local('about.jpg')`.
3. Run `npm run build` and upload `dist` again.

The hero dishes and the Crispy Express picture are transparent PNG files in `src/theme/img/food/`.
Replace them with files of the same name.

## Before launch

- Confirm the outlet count (8+) and the 100+ target. The document says the target date was March 2026.
  To hide a stat, set `show: false` in `content.js`.
- Replace the 3 sample reviews with approved customer reviews, then set `sample: false`.
- Add the Managing Director's photo: `director: local('anil-kotari.jpg')`.
- Create the mailbox `website@mrcafe.in` (or change `$from` in `contact.php`) and send a test enquiry.
- The form needs PHP. It does not send from `npm run dev`, Vercel or Netlify.
