# Hunter Blue website: notes for Claude

This is the official website of **Hunter Blue** (Naz): artist, singer, songwriter, based in Cape Town.
Naz edits it by asking Claude, often from an iPad. Keep changes simple, explain them in plain words, and make sure each one can be undone.

## How the site is built
- Plain HTML and CSS, hosted on GitHub Pages. There's no build step and no framework.
- Pages: `index.html` (home), `music.html`, `videos.html`, `art.html`, `odyssey.html`, `about.html`, `thanks.html` (after a form is sent), `404.html`.
- The header and footer are **copied into every page**. If you change the menu or the footer, change it on every page.
- Every menu page opens with a `page-top` section: small line (eyebrow), heading, gold rule, line underneath, all in the same place and size. Change it in the `page-top` block at the end of `style.css`, never on one page.
- After changing a CSS or JS file, bump the `?v=` number on its links in every page so browsers fetch the new copy.
- Use **relative links** (`music.html`, `assets/...`), so the site works both on the GitHub preview address and on hunterblue.vip.
- Contact: Home, About, Music, Videos and Art each end with the same **contact section** (`<section id="contact">`: "Work with Hunter", the line, the Email the team button and the signature video), just above the footer. The menu Contact tab goes to Home's (`index.html#contact`). To change the copy or the email address, change it on all five pages.
- **Email buttons**: write them as normal `mailto:` links. On computers, `assets/js/site.js` shows a small box for every one (Gmail, Outlook, email app or copy the message), and for the Odyssey booking form (Sheena, 26 Dec). Phones and iPads open their email app as usual. New songs and pictures get it automatically.
- The folders `about-hunter/`, `news/`, `get-more/`, `music-downloads/`, `visual-stories/`, `stylist/`, `music/` and `video/` are redirects from the old Wix site. Keep them.

## Music and videos (newest first)
- Every release lives in **one file**: `assets/js/releases.js`. It fills the Music page and the music row on the home page.
- To add a new release, add **one line at the top** of the list (newest first). Use the number from the end of its Apple Music link as `id`.
- Tapping a release opens its **DistroKid HyperFollow** page if it has a `link` (paste it into that release's line). Until then: Apple devices go to iTunes to buy, everyone else goes to his Spotify artist page.
- Videos live in `assets/js/videos.js` (newest first). To add one, paste one line at the top with the code after "v=" in its YouTube link.

## Art page
- `art.html` is a lookbook: one big square picture at a time, swiped left and right. Pictures grow as they reach the middle and shrink as they leave, and each title and description moves with its picture. There is one `<figure>` line per picture, with the pictures in `assets/img/art/`. The note above the list explains how to add, move or crop one.
- **Every Art picture carries a watermark** (Sara's idea, Sheena, 1 Jan). To add one: download the original from Google Drive to a folder **outside** this repository, then run `pip install pillow` and `python3 tools/watermark.py "<original>" short-name`. It makes the square, web-sized, marked copy in `assets/img/art/`. Look at the result, and use `--keep` if the cut is wrong.
- **Never commit an unmarked original.** This repository is public, and old versions stay visible even after a file is deleted. A GitHub check (`.github/workflows/art-watermark.yml`) goes red if a picture in `assets/img/art/` has no watermark, or is too big (over 1200 pixels a side or 700 KB). Full-size pictures stay in Google Drive (Sheena, 1 Jan). To change the mark, replace `tools/watermark.png` and run the script again on the originals.
- If Google Drive won't hand over a picture because it's over 10 MB, ask for a smaller copy.
- The nine pictures are Naz's own choice from the Drive folder "Art prints for website" (1 Jan), all taken by Aidan Tobias. Sheena OK'd them for the preview site (1 Jan); **Aidan's signed release must be back before launch**. Three more in that folder are over 10 MB, so they need smaller copies. The release doesn't cover selling prints.
- It is laid out like `film-tv.html` (pitch and buttons at the top, three ways to work together, then the pictures), because both are sales pages. They share `assets/css/film-tv.css`, so a change there shows on both. The pitch is for **curators and festival organisers, not shoppers** (wording approved by Sheena, 26 Dec). "Exhibit the work" opens an email to the team. "Ask about this piece" under each picture is added by `assets/js/site.js` and uses that picture's title, so new pictures get it automatically. No prices and no shop.
- **Titles and stories are still to come** from Naz, so each picture says "Picture 1" and "Title and story to come". Use Naz's own wording from the Artwork list, then remove the `art-note` line. Never add invented titles, years, photographers or exhibitions.

## Odyssey page
- `odyssey.html` sells the show to **promoters and venues**. It matches `film-tv.html` and `art.html` (Sheena, 26 Dec): all the selling at the top (the full pitch, "Two moods, one show", then "The essentials"), then the pictures, then the album, then the booking form. **Say each thing once**: the page used to repeat itself (Sheena, 26 Dec). All three sales pages share `assets/css/film-tv.css`.
- **Pictures** ("Preview the magic") are three "Coming soon" placeholders in a row, and the **soundtrack** is one placeholder for a single Odyssey album. Leave them as placeholders until Naz's team supply the real ones: no stand-in photos, no list of his existing songs, no swiping (Sheena, 26 Dec). The three are two show photos and one backstage picture. **Photos and the album only: no reels on this page.** Reels and other content go on Home (Sheena, 28 Dec). The notes in the page explain how to fill each one.

## Film & TV page (draft)
- `film-tv.html` is for people who license music for films, TV and adverts. It's in the menu (Sheena, 26 Dec) but hidden from Google (`noindex`) until Naz approves it. Keep its words plain (no film jargon) (Sheena, 26 Dec).
- Its songs live in `assets/js/film-songs.js`, one block per song. Fill in `best` (e.g. "1:12") and the play button starts there. Its styles are in `assets/css/film-tv.css`. `assets/js/song-rows.js` draws the songs on this page, so there is nothing to edit in it. It also makes each song's "License this song" email link from its title.
- Only say a song has an instrumental or clean version once Naz confirms it.

## Keep the Google Sheets in step
The team tracks everything in Google Sheets, in the team Google Drive. Keep them up to date **without being asked** (Sheena, 1 Jan), in the same chat as the website change. Say what you'll write, wait for a yes, then do it.
- Each page is filled from its own list. Where a list asks "Ready for the site?", use only the ones marked Yes. Use the wording in the list:
  - Art page: "Artwork list for website"
  - Odyssey page: "Odyssey photo list for website" and "Album details for website"
  - Film & TV page: "Song list for website"
  - Music page links: "DistroKid links for website"
- Once Naz says the page looks right, choose Yes under "On the site now" for each one you added (the DistroKid list has no such column). Then tick the job in that folder's to-do list.
- If Naz changes a title, a story or a credit on the site, change it in the list too, so the two always match. If something comes off the site, change its row to No.
- The "Start here" page in each Drive folder has the full rules, under "Notes for Claude". If you can't reach Google Sheets, say so and list what still needs writing down.

## Being found (Google, AI tools and shared links)
- **Share pictures** (shown when a link is sent on WhatsApp or LinkedIn) are in `assets/img/share/`, 1200 x 630: `home.jpg` for most pages, and one each for Art, Odyssey and Film & TV. The photo in `art.jpg` has the watermark too, and the GitHub check looks for it. If you remake it, use a picture already marked by `tools/watermark.py` and save it with the comment `HB-WATERMARKED`.
- **Fact labels**: Home, Odyssey and Film & TV have a hidden `application/ld+json` block in the `<head>`. `llms.txt` is a short fact sheet for AI tools. If a fact changes on a page (dates, show length, links), change it in both. Only put in facts that are on the page.
- **Art is hidden from Google** (`noindex`) until Naz approves the picture titles.
- Film & TV songs are also in a plain list inside `film-tv.html`, for AI tools that can't read `film-songs.js`. When a song changes, change both.

## Brand
- From the Hunter Blue Brand Book: **black, gold and royal indigo**, with pink only as a rare pop. All colours and fonts live in the `:root` block at the top of `assets/css/style.css`. To restyle the whole site, change them there.
- **Text sizes** are the `--fs-` lines in the same `:root` block. Use only those, on every page, never a one-off size.
- **Heading colours** (26 Dec): small line gold, heading white with the **last word in plain gold** (`<span class="gold">`, never a fade), text underneath white. Card titles, picture titles and song names stay white.
- **Gold is always one flat gold**, `--gold` (#c79a3b): words, buttons, lines and hovers. No fades and no second, lighter or yellower gold (Sheena, 26 Dec).
- **Sets of short points** (such as "Three ways to work with us") always use `<ul class="points">`: gold line, white title, white text, three across on iPad and stacked on phones. No boxes, no numbers.
- **Pictures of Naz** are square with rounded corners. Section headings are centred, except on Home, in the contact section and beside the Spotify player.
- Fonts: Cinzel (headings), Montserrat (menus, buttons, labels; stands in for Gotham), Libre Baskerville (body). Loaded from Google Fonts in each page's `<head>`.
- Logo: `assets/img/brand/hb-diamond.png` (the gold Hb diamond). The indigo pattern band is `assets/img/brand/pattern.jpg`.
- Album covers live in `assets/img/covers/` (taken from the EPK). Other images in `assets/img/` are temporary copies from the old site, so swap in the originals when they arrive.

## Content rules
- Use British spelling.
- Never make up facts, quotes, reviews, tour dates or venues. If something is missing, leave a clear placeholder.
- Never put show fees or prices on the site.
- Don't publish personal email addresses. The one public address is the team inbox, hunterblueteam@gmail.com.
- Draft notes are shown in `<p class="todo">` boxes. Remove each one when its item is done.

## Still to do before launch
- [x] Home header: the Maharani video (replaces the hero photo)
- [ ] Music page: a DistroKid HyperFollow `link` for each of the 34 releases in `assets/js/releases.js` (the newest 10 first, as they also show on Home)
- [ ] Film & TV: Naz's own 5 to 8 songs, the best moment in each, links to the instrumentals and clean versions, and the signed producer and co-writer agreements. Then remove the draft note, delete the `noindex` line and add the page to `sitemap.xml` and `llms.txt`
- [ ] Home TikTok row: newest videos are missing (26 Dec). Reconnect TikTok in Curator under Settings, Social Connections (no code change)
- [x] About page built from Naz's EPK
- [x] About page video: Full Showreel (swap for his "cute video" if wanted)
- [ ] Odyssey: two real show photos, one backstage picture, the Odyssey album, EPK request (no reel, Sheena, 28 Dec)
- [x] Email inbox: every "Email the team" button and the Odyssey booking email go to **hunterblueteam@gmail.com** (Sheena, 13 Dec). To change it, find and replace that address in `index.html`, `music.html`, `videos.html`, `about.html`, `film-tv.html`, `art.html`, `odyssey.html` and `assets/js/song-rows.js`.
- [x] Odyssey booking form now opens a pre-filled email (no Web3Forms needed)
- [x] Curator.io feed on the home page (TikTok live; add Instagram as a source in the Curator dashboard, no code change)
- [ ] Art page: Naz's titles and stories, Aidan Tobias's signed release and credit, and a separate agreement with Aidan before any prints are sold. Naz to confirm the offer of signed, limited edition prints. Then remove the `art-note` line, delete the `noindex` line and add the page to `sitemap.xml` and `llms.txt`
- [ ] Original images from the Wix export (save them before Wix is cancelled)
- [x] Web address: **hunterblue.vip** (Sheena, 28 Dec). The page links, share pictures, fact labels, `sitemap.xml`, `robots.txt` and `llms.txt` all use it
- [ ] At launch, in this order: save hunterblue.vip as the custom domain in GitHub (Settings, Pages; needs Naz's login, and GitHub adds the `CNAME` file itself), add the DNS records in Cloudflare, tick Enforce HTTPS, then forward hunter-blue.com from GoDaddy. Nobody uses the @hunter-blue.com email (Sheena, 1 Jan), so its old email records don't need keeping. First check that no login Naz still needs (GoDaddy, Wix, DistroKid) uses that address

## After launch
- [ ] Original video files for Maharani and the Full Showreel, so the header videos start faster than YouTube
- [ ] Audio files for the Film & TV songs, to play on the page instead of YouTube
- [ ] Instagram beside TikTok on Home, if Naz wants it (added in Curator, no code change)
