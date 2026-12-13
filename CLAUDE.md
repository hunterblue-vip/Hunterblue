# Hunter Blue website: notes for Claude

This is the official website of **Hunter Blue** (Naz): artist, singer, songwriter, based in Cape Town.
Naz edits it by asking Claude, often from an iPad. Keep changes simple, explain them in plain words, and make sure each one can be undone.

## How the site is built
- Plain HTML and CSS, hosted on GitHub Pages. There's no build step and no framework.
- Pages: `index.html` (home), `music.html`, `videos.html`, `odyssey.html`, `about.html`, `thanks.html` (after a form is sent), `404.html`.
- The header and footer are **copied into every page**. If you change the menu or the footer, change it on every page.
- After changing a CSS or JS file, bump the `?v=` number on its links in every page so browsers fetch the new copy.
- Use **relative links** (`music.html`, `assets/...`), so the site works both on the GitHub preview address and on hunter-blue.com.
- Contact: the same **Contact section** ("Let's work together, gorgeous" + Email the team button) sits at the bottom of Home, Music, Videos and About, and the footer Contact column has the same button. If you change the copy or the email address, change it in all of them. The menu Contact tab jumps to Home (`index.html#contact`). The menu Contact tab jumps there; `contact.html` just redirects to it.
- The folders `about-hunter/`, `news/`, `get-more/`, `music-downloads/`, `visual-stories/`, `stylist/`, `music/` and `video/` are redirects from the old Wix site. Keep them.

## Music and videos (newest first)
- Every release lives in **one file**: `assets/js/releases.js`. It fills the Music page and the music row on the home page.
- To add a new release, add **one line at the top** of the list (newest first). Use the number from the end of its Apple Music link as `id`.
- Tapping a release opens album.link, which lists every platform (Spotify, Apple Music, iTunes to buy, TIDAL and more).
- Videos live in `assets/js/videos.js` (newest first). To add one, paste one line at the top with the code after "v=" in its YouTube link.

## Brand
- From the Hunter Blue Brand Book: **black, gold and royal indigo**, with pink only as a rare pop. All colours and fonts live in the `:root` block at the top of `assets/css/style.css`. To restyle the whole site, change them there.
- Fonts: Cinzel (headings), Montserrat (menus, buttons, labels; stands in for Gotham), Libre Baskerville (body). Loaded from Google Fonts in each page's `<head>`.
- Logo: `assets/img/brand/hb-diamond.png` (the gold Hb diamond). The indigo pattern band is `assets/img/brand/pattern.jpg`.
- Album covers live in `assets/img/covers/` (taken from the EPK). Other images in `assets/img/` are temporary copies from the old site, so swap in the originals when they arrive.

## Content rules
- Use British spelling.
- Never make up facts, quotes, reviews, tour dates or venues. If something is missing, leave a clear placeholder.
- Never put show fees or prices on the site.
- Don't publish personal email addresses. Bookings go through the forms and the bookings address.
- Draft notes are shown in `<p class="todo">` boxes. Remove each one when its item is done.

## Still to do before launch
- [ ] Hero photo on the home page (currently says "Picture to be added")
- [x] About page built from Naz's EPK
- [x] About page video: Full Showreel (swap for his "cute video" if wanted)
- [ ] Odyssey: promo reel, photos, EPK request
- [ ] Confirm the "Email the team" inbox (management@hunter-blue.com, on Home and Contact) works, or swap the address
- [ ] Web3Forms access key: replace `WEB3FORMS_ACCESS_KEY` in `odyssey.html` (Contact is just an "Email the team" button)
- [ ] Curator.io feed for Instagram and TikTok on the home page
- [ ] Original images from the Wix export
- [ ] At launch: add a `CNAME` file containing `www.hunter-blue.com`, set GitHub Pages' custom domain, and update the DNS at GoDaddy. **Keep the email (MX) records exactly as they are.**
