# Media credits

Every image the web app ships lives under `apps/web/public/media/`. The manifest is `apps/web/lib/media.ts`.

## Stock stills

All files were retrieved on 16 November 2026 as 1920 px wide JPEGs from the site's image CDN. Before each download the photo page was opened and showed the free licence: Unsplash pages read "Free to use under the Unsplash License", with the photo not marked Unsplash+, premium or sponsored. Pexels pages show "License: Free", linked to the Pexels License, with no premium, sponsored or editorial-only label. Each file was checked at full resolution for readable logos or trademarks, identifiable faces, overlaid captions and watermarks.

| Slot | File | Source page | Photographer | Licence | Retrieved |
| --- | --- | --- | --- | --- | --- |
| shot-01a | `public/media/stock/shot-01a.jpg` | https://unsplash.com/photos/L1R7Mg_69O0 | Aleksandrs Zeltisevs | Unsplash License | 2026-11-16 |
| shot-01b | `public/media/stock/shot-01b.jpg` | https://unsplash.com/photos/TdHkY97lxsg | Mourad Saadi | Unsplash License | 2026-11-16 |
| shot-02a | `public/media/stock/shot-02a.jpg` | https://unsplash.com/photos/29TzUQFI39o | Luca Severin | Unsplash License | 2026-11-16 |
| shot-02b | `public/media/stock/shot-02b.jpg` (cropped to 16:9, 1920×1080, from the 1920×1280 original; top rows kept) | https://www.pexels.com/photo/vintage-audio-player-with-warm-sunset-lighting-35582258/ | Steph Quernemoen | Pexels License | 2026-11-16 |
| shot-03a | `public/media/stock/shot-03a.jpg` | https://www.pexels.com/photo/misty-outdoor-lantern-pathway-at-night-30567896/ | Nguyen Ngoc Tien | Pexels License | 2026-11-16 |
| shot-03b | `public/media/stock/shot-03b.jpg` | https://unsplash.com/photos/ZQYIGGbM110 | Evgeni Tcherkasski | Unsplash License | 2026-11-16 |
| variant-b | `public/media/stock/variant-b.jpg` | https://unsplash.com/photos/SHA85I0G8K4 | Evgeni Tcherkasski | Unsplash License | 2026-11-16 |
| variant-c | `public/media/stock/variant-c.jpg` | https://unsplash.com/photos/pt95lOn1NS8 | Ethan Grey | Unsplash License | 2026-11-16 |
| variant-d | `public/media/stock/variant-d.jpg` | https://unsplash.com/photos/239aSpUemPY | Nathan Jennings | Unsplash License | 2026-11-16 |
| char-elif | `public/media/stock/char-elif.jpg` | https://unsplash.com/photos/12kKVMGAuH0 | Dadee Aissa | Unsplash License | 2026-11-16 |
| char-cem | `public/media/stock/char-cem.jpg` | https://unsplash.com/photos/6rHoet4NZ0I | Beyza Yurtkuran | Unsplash License | 2026-11-16 |
| loc-coast | `public/media/stock/loc-coast.jpg` | https://unsplash.com/photos/TEpJdLB8j8U | Sasha Matic | Unsplash License | 2026-11-16 |
| loc-observatory | `public/media/stock/loc-observatory.jpg` | https://unsplash.com/photos/hjFxqfQyuxo | Ahmed Atef | Unsplash License | 2026-11-16 |
| prop-recorder | `public/media/stock/prop-recorder.jpg` | https://www.pexels.com/photo/a-man-with-headphones-and-a-microphone-in-the-fall-27533476/ | William Gevorg Urban | Pexels License | 2026-11-16 |
| project-salt-air | `public/media/stock/project-salt-air.jpg` | https://unsplash.com/photos/Eddw3RItv14 | Daria Shepeleva | Unsplash License | 2026-11-16 |
| project-echo-room | `public/media/stock/project-echo-room.jpg` | https://unsplash.com/photos/rFlds8vzil0 | Peter Herrmann | Unsplash License | 2026-11-16 |
| usecase-film | `public/media/stock/usecase-film.jpg` | https://www.pexels.com/photo/silhouette-of-cameraman-filming-at-night-event-34611369/ | Caleb Oquendo | Pexels License | 2026-11-16 |
| usecase-drama | `public/media/stock/usecase-drama.jpg` | https://unsplash.com/photos/qJV-4gsVVrM | Radin Damandan | Unsplash License | 2026-11-16 |
| usecase-social | `public/media/stock/usecase-social.jpg` | https://unsplash.com/photos/laK7LFWDMnQ | Kenneth Schipper | Unsplash License | 2026-11-16 |
| hero-wide | `public/media/stock/hero-wide.jpg` | https://unsplash.com/photos/NBOGKyDRk8c | Al Butler | Unsplash License | 2026-11-16 |

Paths are relative to `apps/web/`.

`prop-recorder` and `usecase-film` use the owner-approved second candidate. The first candidates failed the full-resolution check: `prop-recorder` (Karl Solano, Pexels 10992804) shows legible handwriting and a printed "NOISE CANCEL" label, and `usecase-film` (Huong Do, Unsplash LP24lfRFKis) shows lit, identifiable crew faces.

## Incidental in-scene text

The approved failure test is a readable logo or trademark, or an identifiable face. Captions or watermarks laid over a photo also fail. Incidental lettering on objects in the scene does not fail. Two first candidates are used under this reading:

- `shot-02b`: the original frame had a sticker reading "DO … SEE" in the lower right corner. The shipped file is cropped to the top 1080 rows, which removes the sticker.
- `usecase-social`: the phone screen shows generic camera interface text ("00:00:00", "HD · 30", "CÁMARA LENTA", "VIDEO"). No logo and no face are visible. The file is shipped unchanged.

## Legacy keyframes

`public/media/legacy/keyframe-01.png` to `keyframe-05.png` are the owner's own legacy animatic material, the five AI keyframes from `Prototip_Video_SynergyMazeAI/assets/` (`shot_01_ai_keyframe.png`, `shot_02_tablet_ai_keyframe.png`, `shot_03_camp_ai_keyframe.png`, `shot_04_villa_ai_keyframe.png`, `shot_05_control_ai_keyframe.png`, in that order), copied byte for byte on 16 November 2026. They carry no third-party licence and no credit, and the app labels them `Legacy animatic`. Before copying, each was checked at full resolution for text, logos, company names, stamps, forms and identifiable faces. None of the legacy mp4 files and nothing else from that folder was copied.
