# Give a star if you are helped by this repo 🙏

# School-Profile-Website
This is a school profile for SDN 2 Ampeldento, Malang

Link : [website](http://tiny.cc/schl-profile-web)

## v2 — "Buku Tulis"
<img width="1322" height="749" alt="image" src="https://github.com/user-attachments/assets/6bbfb45f-0177-4f54-bca6-d0bbbf73d527" />

The site was rebuilt from scratch as a plain static site (no jQuery, Bootstrap or build step). The look is an Indonesian school exercise book: ruled paper, a red margin line, and the *tegak bersambung* handwriting taught in SD (Playwrite ID typeface). Photos are stills from the 20-second school clip (`assets/video/suasana-sekolah.mp4`), plus three photos carried over from v1 (`kelas.jpg`, `guru.jpg`, `rapat-guru.jpg`).

| File | What it is |
| --- | --- |
| `index.html` | Home page: hero, profile, subjects, video, WhatsApp form, map |
| `list_buku.html` | Library page: searchable book list with category filter |
| `en/index.html`, `en/list_buku.html` | English versions of the two pages |
| `assets/css/site.css` | All styles |
| `assets/js/site.js` | Menu highlight, WhatsApp form, click-to-load video and map |
| `assets/js/data-buku.js` | The book list — edit this file to change the books |
| `assets/js/perpustakaan.js` | Search and filter for the library page |

Things to know:
- **Two languages**: Indonesian at the root, English in `en/`. A visitor whose browser language is not Indonesian *and* whose time zone is outside Indonesia is sent to the English version automatically; everyone else gets Indonesian. The ID/EN switch in the header overrides this and the choice is remembered. Adding `?bahasa=id` or `?bahasa=en` to the home page URL forces a language. Text lives in the HTML, so a content change must be made in both `index.html` and `en/index.html` (and the same for `list_buku.html`); strings produced by scripts are at the top of `assets/js/site.js` and `assets/js/perpustakaan.js`.
- **WhatsApp number**: change it in `assets/js/site.js` (`NOMOR`), in every `wa.me` link in `index.html` and `list_buku.html`, in the printed number in the contact section, and in the JSON-LD `telephone` field in the head of `index.html`.
- **Library page**: `data-buku.js` still holds sample titles (`contoh: true`). Replace them with the real collection, set `contoh: false`, remove the `noindex` meta tag from `list_buku.html`, then un-comment the Perpustakaan link in the footer of `index.html`.
- **Video and map** load only after the visitor taps them, to save mobile data. The embedded YouTube player needs the site to be served over http(s); opened straight from disk, the button opens YouTube in a new tab instead.
- **Link previews**: once the site is online, change `og:image` in `index.html` to the full URL of `assets/img/baris-pagi.jpg` so shared links show the photo. Do the same for the `hreflang` links in the page heads, which search engines only honour as full URLs.
- Fonts (Archivo, Playwrite ID — both SIL Open Font License) are self-hosted in `assets/fonts/`.


## v1 (2023)
Screenshots of the first version (TemplateMo "Grad School" template):

![image](https://github.com/Shizu-ka/School-Profile-Website/assets/58659139/d0920738-fb55-4f72-b04d-60b1fac47e40)

![image](https://github.com/Shizu-ka/School-Profile-Website/assets/58659139/6f048ed8-f2b6-485f-83a1-8ff9330900b8)

![image](https://github.com/Shizu-ka/School-Profile-Website/assets/58659139/eab76175-8956-41d9-ae38-b82066f7e14f)

Available here : https://github.com/Shizu-ka/School-Profile-Website/tree/64b6b72c65be14bc0e5b1626115c522629513ba2

### LICENSE
<a href="https://creativecommons.org/licenses/by-nc/4.0/">
  <img width="700" height="189" alt="image" src="https://github.com/user-attachments/assets/079a8923-befa-4be8-be7a-7cbbc7500b5b" />
</a>
<a href="https://creativecommons.org/licenses/by-nc/4.0/">
  <img width="700" height="497" alt="image" src="https://github.com/user-attachments/assets/126d922d-2255-4699-bc8a-355e2b3195d2" />
</a>
