# Happy New Year 2027 — 3D Anime Friends Celebration

A premium, interactive, responsive **3D Anime-Inspired New Year 2027 Wishes Website** built with React, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, Lucide React, Canvas Confetti, React Router, and the HTML5 Audio API.

> **New Year, New Memories, Same Crazy Friends!**

## Features

- **Cinematic Welcome Stage**: Real-time HTML5 Canvas fireworks & twinkling starfield, floating glowing balloons, animated *Happy New Year 2027* typography, celebration tiles (works throughout all of 2027 — no stale countdown), and an interactive **React Three Fiber 3D anime mascot ("Nova 2027")** that waves, blinks, tracks your cursor, and reacts when tapped.
- **6 Original 3D Anime-Inspired Characters**: Custom-generated studio-quality 3D vinyl/anime portraits in `public/images/`:
  - **Vex** (Attitude Boy)
  - **Snooze** (Sleepy Boy)
  - **Mochi** (Cute Panda Girl)
  - **Blaze** (Drama King)
  - **Pixel** (Gaming Boy)
  - **Luxe** (Rich Vibes)
- **Interactive Character Reactions**: 3D tilt-hover cards, click-to-react animations, funny popup speech bubbles, synthesized Web Audio API sound effects (with mute toggle), full wish modal dialog (`<dialog>`), and per-character theme songs.
- **Personalized Friendship Cards**: Filterable by relation (*Best Friend*, *College Friend*, *Childhood Friend*, *Special Friend*, *Crazy Friend*, *All Friends*), with inside jokes, surprise notes, individual song buttons, copy link, and WhatsApp share.
- **Shareable Personalized URLs**: Direct routes like `/wish/rahul`, `/wish/aman`, `/wish/bestfriend`, `/wish/ananya`, `/wish/rohan`, and `/wish/all-friends` — plus dynamic greeting support for any custom `/wish/<name>` slug!
- **Surprise Gift Vault**: 4 animated gift boxes (including a golden **Best Friend VIP Box**) that pop open with confetti explosions, fireworks, fanfare SFX, and secret wishes.
- **Funny Anime Playground**: Random Funny Wish Generator, Random Anime Dialogue Generator, *Make a New Year Wish* sky launcher, and the *How Crazy Are You in 2027?* mini quiz.
- **Dual-Mode Real Music Player & Playlist** (`src/hooks/useMusicPlayer.jsx`, `src/components/GlobalMusicPlayer.jsx`, `src/components/PlaylistSection.jsx`): Global sticky glassmorphism audio player with Play/Pause, Next/Previous, seek/progress bar, volume slider, mute toggle, and artist-filtered Hindi playlist. Every song plays as audio immediately inside the app via a hidden official **YouTube IFrame Player API** engine (no video popup), and automatically switches to local `.mp3` playback if you place matching files in `public/music/`.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```text
public/
  favicon.svg
  images/         # 6 original 3D anime-inspired character portraits (.jpg)
  models/         # Optional folder if you want to drop custom .glb/.gltf models later
  music/          # Place your local MP3 songs here
src/
  components/     # Fireworks, HeroMascot3D, Navbar, GlobalMusicPlayer, CharacterCard, Gifts, Playground, Playlist, Footer
  data/
    friends.js    # Single source of truth for all 6 characters & personalized friends
    songs.js      # Song catalog pointing to /music/*.mp3
    dialogues.js  # Funny wishes, anime dialogues, gifts & quiz data
  hooks/
    useMusicPlayer.jsx  # Shared HTML5 Audio API player context
    useSoundEffects.js  # Web Audio API funny SFX with mute toggle
    useDialogModal.js   # Native accessible <dialog> controller + light-dismiss fallback
  pages/
    HomePage.jsx
    WishPage.jsx
  styles/
    index.css
  utils/
    confettiBurst.js
  App.jsx
  main.jsx
vercel.json       # SPA rewrite so direct /wish/<slug> links work on Vercel
```

## Adding Your Own Music (MP3)

This app plays real local audio files from `public/music/` and **never fakes playback** or uses broken external URLs.

1. Place your own legally obtained `.mp3` files inside `public/music/` (see `public/music/README.txt` for the complete filename list):

   | Artist / Group | Song Title | Local File Path (`public/music/`) | Default Assignment |
   | --- | --- | --- | --- |
   | **Arijit Singh** | Tera Yaar Hoon Main | `tera-yaar-hoon-main.mp3` | Vex / Rahul (Best Friend) |
   | **Arijit Singh** | Ilahi | `ilahi.mp3` | Pixel / Aman (College Friend) |
   | **Arijit Singh** | Sooraj Dooba Hain | `sooraj-dooba-hain.mp3` | Blaze / All Friends |
   | **Arijit Singh** | Kesariya | `kesariya.mp3` | Playlist |
   | **Bintu Pabra** | Kya Baat Hai | `kya-baat-hai-bintu-pabra.mp3` | Luxe / Priya (Special Friend) |
   | **Vishal Pandey** (ft.) | Tu Saath Hai Toh (Vishal Mishra) | `tu-saath-hai-toh.mp3` | Playlist |
   | **Vishal Pandey** (ft.) | Rula Ke Gaya Ishq (Stebin Ben) | `rula-ke-gaya-ishq.mp3` | Playlist |
   | **Vishal Pandey** (ft.) | Rona Likha Tha (Ramji Gulati) | `rona-likha-tha.mp3` | Playlist |
   | **Banjaare** | Bairan | `bairan-banjaare.mp3` | Playlist |
   | **Banjaare × Roni** | Barsaat | `barsaat-banjaare-roni.mp3` | Snooze / Rohan (Crazy Friend) |
   | **Roni** | Banjaara Mai Tera | `banjaara-mai-tera-roni.mp3` | Playlist |
   | **Afsr** (`Afsrmusic`) | Chhori Re | `chhori-re-afsr.mp3` | Playlist |
   | **KK** | Yaaron | `yaaron-kk.mp3` | Default `/wish/<name>` fallback |
   | **Shankar-Ehsaan-Loy** | Dil Chahta Hai | `dil-chahta-hai.mp3` | Playlist |
   | **Vishal-Shekhar** | Badtameez Dil | `badtameez-dil.mp3` | Playlist |
   | **Amit Trivedi** | Love You Zindagi | `love-you-zindagi.mp3` | Mochi / Ananya (Childhood Friend) |
   | **Darshan Raval** | Do Din | `do-din-darshan-raval.mp3` | Playlist |

   Until a local MP3 file is added, each card also includes an **Official** button that opens the track search on YouTube.

2. To add or rename tracks, edit `src/data/songs.js`:

```js
{
  id: 'my-custom-song',
  title: 'Bestie Roadtrip Vibe',
  artist: 'Our Playlist',
  mood: 'Hype • Dance',
  file: '/music/roadtrip.mp3',
  accent: '#ec4899',
  emoji: '🔥',
}
```

3. Assign that song to any friend by updating their `songId` inside `src/data/friends.js`.

> Browser autoplay policies are respected: audio only starts after a visitor interacts with a Play button.

## Adding or Editing Friends

Edit **one file only**: `src/data/friends.js`. Add an entry to the `FRIENDS` array:

```js
{
  slug: 'kabir', // Automatically creates /wish/kabir
  name: 'Kabir',
  nickname: 'Night Owl',
  relation: 'College Friend',
  characterId: 'gaming-boy', // attitude-boy | sleepy-boy | panda-girl | drama-king | gaming-boy | rich-vibes
  songId: 'ilahi',           // Must match an id in src/data/songs.js
  tag: 'Clutch Partner',
  badgeColor: 'from-cyan-400 to-purple-500',
  message: 'Your custom heartfelt New Year 2027 message...',
  joke: 'Your funny inside joke...',
  secretWish: 'Message revealed when they click the Surprise button!',
  crazyScoreHint: 94,
}
```

The Friends grid, filter pills, footer shortcuts, and `/wish/kabir` shareable page update automatically.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com).
3. Keep the default Vite settings (`npm run build`, output directory `dist`).
4. `vercel.json` is already included so deep links like `https://your-site.vercel.app/wish/rahul` load properly.
