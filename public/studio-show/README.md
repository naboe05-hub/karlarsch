# KARL ARSCH — Studio Show (playable 3D room)

A walk-through 3D version of the KARL ARSCH solo exhibition (Watkins 219, Queens University of Charlotte, December 3, 2026). You walk around as the MaskCharacter, look at the works, see yourself in the I ♥ KARL mirror, and can switch to third person or an overview of the whole room.

Everything runs in the browser. There is no build step and nothing to install. It's plain HTML and JavaScript using three.js.

---

## What's in this folder

```
studio-show/
├── index.html            ← the whole game: intro overview, room, artworks, character, controls
├── cover.jpg             ← still overview image (1200×690) for your homepage card
├── models/
│   └── MaskCharacter.glb ← your rigged character (Idle, Walk, Jump, Wave, Dance)
├── art/                  ← one image per artwork, plus iloveKarl.png for the mirror
└── vendor/               ← three.js 0.160 and the add-ons it needs (kept local on purpose)
```

---

## 1. Run it on your computer

The easiest way: once it's inside your website project (see section 3), run your site as usual (`npm run dev`) and open `http://localhost:3000/studio-show`.

The page has one line at the top, `<base href="/studio-show/">`, which tells the browser "my files live in /studio-show/". That's what makes it work on karlarsch.com whether people type `/studio-show` or `/studio-show/`. It also means that if you open the folder on its own with Live Server, it won't find its files. Test it through your site instead, or temporarily delete that line.

---

## 2. How it starts

When the page opens, you see the room from above as a slowly turning overview, with **KARL ARSCH · Click to enter**. Clicking (or pressing Enter) flies the camera down into the room and puts you in first person.

- To skip the intro and drop straight into the room, link to `/studio-show#play`.
- `cover.jpg` is a still of that overview. Use it as the clickable card on your homepage. That way the heavy 3D only loads once someone actually clicks.

## 3. Put it on karlarsch.com

The easiest and safest way is to treat it as its own page.

1. Copy the whole `studio-show` folder into your website project, next to your other pages, so it ends up at `karlarsch.com/studio-show/`.
2. Link to it from your site, for example from the KARL ARSCH exhibition page:
   ```html
   <a href="/studio-show">Walk through the show →</a>
   ```

**Homepage card:** the overview picture, clickable, leading into the show:
```html
<a class="studio-show-card" href="/studio-show">
  <img src="/studio-show/cover.jpg" alt="Overview of the KARL ARSCH exhibition room from above, with the large painted canvas on the far wall" width="1200" height="690" loading="lazy">
  <span>KARL ARSCH: walk through the show →</span>
</a>
```
Style it like your other gallery items. The image is the overview, and clicking it opens the game, which starts on the same overview and flies you into the room.

**Or embed it inside an existing page** (it stays a separate page, shown in a window):
```html
<iframe src="/studio-show" title="KARL ARSCH studio show, playable 3D room"
        style="width:100%;aspect-ratio:16/9;border:0" allow="fullscreen"></iframe>
```
Inside an iframe, people have to click the 3D view once before the keyboard works.

Your site is built with Next.js, so the folder goes inside `public/` (as `public/studio-show/`). Everything in `public/` gets copied to the live site as-is. Next.js doesn't open `index.html` by itself for a folder address, so `next.config` gets a small rewrite (`/studio-show` → `/studio-show/index.html`). The Claude prompt in the package does this for you.

**Upload size:** the folder is about 17 MB. Most of that is `MaskCharacter.glb` (6.6 MB) and the artwork images. Normal hosting (Netlify, Vercel, GitHub Pages, cPanel) handles this fine.

---

## 4. Controls

| Action | Keyboard / mouse | Phone / tablet |
|---|---|---|
| Enter the room (intro) | click, or Enter | tap |
| Walk | W A S D or arrow keys | left joystick |
| Run | hold Shift | — |
| Jump | Space | JUMP button |
| Look around | drag | drag |
| Wave / Dance | 1 / 2 | — |
| First ↔ third person | V, or the buttons at the bottom | buttons |
| Overview (whole room, orbit + zoom) | "Overview" button | button |
| Walk up to a work | click it | tap it |
| Read the artist statement | click the statement on the column | tap it |

There are no on-screen hints. That was on purpose, to keep the screen clean. If you want a one-line hint, add it in `index.html` next to the `KARL ARSCH` title.

---

## 5. Changing things yourself

Everything lives in `index.html`. Search for these words to find each section:

- **`const LX=8.65, LZ=6.07, H=3.08`**: the room size in metres, measured from your Polycam scan.
- **`const ART=[`**: every artwork, one line each:
  ```js
  {id:'skull', w:.67, h:.51, p:[0.81, 2.19, 0], ry:0},
  ```
  - `id` is the image name in `art/` (so `art/skull.jpg`)
  - `w`, `h` are the width and height in metres
  - `p` is the position `[x, height of centre, z]` in metres, on the wall
  - `ry` is which wall it faces (copy it from another work on the same wall)
  - `kind:'lean'` means it rests on a windowsill, `kind:'canvas'` makes it thicker like a stretched canvas, and `kind:'panel'` gives it black edges

  To swap a picture, replace the file in `art/` and keep the same name.
- **`Mirror with the I ♥ KARL graphic`**: the mirror's size (`MW`, `MH`) and position, and the graphic (`iloveKarl.png`).
- **`STATEMENT`**: the artist statement text that opens when you click the statement.
- **`st8={x:6.3,z:5.2 …`**: where you start and which way you face.
- **`play('Walk'`, `'Jump'`, `'Wave'`, `'Dance'`**: the animation names. They must match the clip names inside `MaskCharacter.glb`. If you re-export the character from Blender with different names, update them here.

The room colours, floor, ceiling and windows are drawn in code (search for `floorTex`, `ceilTex`, `winTex`), so they need no image files.

---

## 6. Good to know

- **Sizes come from your photos and the Polycam scan.** They're measured, not exact. If you know a work's real size, change its `w`/`h`.
- **The big canvas** uses the crop from your installation photo and is sized to run nearly floor to ceiling, as in the show.
- **First person:** your own view hides the character from the neck up, so the camera doesn't sit inside the mask. The mirror and third person still show the full masked head.
- **Phones:** it runs, but the mirror reflection is heavy. If it's slow on phones, lower `textureWidth:1024,textureHeight:2048` in the mirror line to `512` / `1024`.
- **three.js version 0.160** is stored in `vendor/`, so the page never breaks because of an outside update.
- **Credits:** artworks, posters, mask, character, artist statement: Noah Boeck / Karl Arsch. Room geometry: Polycam scan of Watkins 219.
