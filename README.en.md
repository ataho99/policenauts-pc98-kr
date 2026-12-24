<div align="center">

# Policenauts Korean Patch

**A Korean translation of the PC-98 version of Policenauts (Konami, 1994).**
The script, the menus, and timed subtitles for the voice acting.

![version](https://img.shields.io/github/v/release/ataho99/policenauts-pc98-kr?label=version&color=f0a81e)
![platform](https://img.shields.io/badge/platform-PC--98-0078d4)

[한국어](README.md) · English

![Voice subtitles](docs/img/0.9.0_음성자막_전언듣기.png)

**[▶ Build it in your browser](https://ataho99.github.io/policenauts-pc98-kr/)**

**[☕ Support on Ko-fi](https://ko-fi.com/smash99)** — Supports tool development. Game files are not distributed.

</div>

---

## What is in this repository

- `web/`: the browser patcher. It unpacks the original script blocks, applies the differences and packs them again.
- The subtitle renderer and the timing table (4,637 lines) will be published here once they are tidied up.

## What is translated

- The full script (more than 15,000 sentences), name tags, menus and choices
- Subtitles for scenes that only had speech in the original
- Text inside pictures: opening credits, newspaper headlines, documents

## Build

**The hard disk and the CD belong together. Always use both files made by the patcher.**

1. Open the [build page](https://ataho99.github.io/policenauts-pc98-kr/) in Chrome or Edge on a PC.
2. Add the two original zip files, `Policenauts [CD].zip` and `Policenauts [HD] [for Neko Project II].zip`. The extracted `.img` and `.hdi` work too.
3. Press “Build the game” and save the finished zip (676 MB).

Files are read inside your browser and are never uploaded. Only the number of builds is counted. About 1.5 GB of free disk space is needed.

## Play

1. Get [Kyuhachi X](https://github.com/ataho99/kyuhachi-x/releases/latest) 0.8.2 or later.
2. **Extract** the zip and put the whole folder into the games folder: `games\` on Windows, `Kyuhachi/games` in internal storage on Android.
3. Pick the game under **Select game**. If it is not listed, use **+ Add game > Refresh list**. On Android this is needed once after installing.

There is no disk to insert by hand. Do not keep the original CD or another hard disk image in the same folder, and do not delete `game.ini`. Put a newer version into a new folder.

Subtitles were timed in Kyuhachi X. In other emulators, boot from the hard disk image with the CD image inserted.

## Requirements

| | |
|---|---|
| Build | Chrome or Edge on a PC, 1.5 GB free |
| Play | Kyuhachi X 0.8.2 or later (Windows, Android) |
| Display | 640×400, 16 colours |
| Voices | PC-9801-86 sound board |
| Controls | Mouse |
| Saves | Stored inside the hard disk image |

## If something goes wrong

- **「ＣＤが使用できません！」 appears**: the CD is missing or a file was renamed.
- **Only `A:\>` on a black screen**: the hard disk is still the original, or the zip was not extracted. Extract the zip you built.
- **Names in the opening are in Japanese**: the CD is still the original. Use the one you built.
- **The mouse does not move**: use **Select game > + Add game > Set game folder** and choose the folder that holds the game.
- **A strange line**: paste that one line into an [issue](https://github.com/ataho99/policenauts-pc98-kr/issues).

## File check

| File | Size | sha1 |
|---|---|---|
| Original CD `Policenauts.img` | 629,421,072 | `56c1c2f5d4fdbcb7e282da37842bb854e7d53a38` |
| Original hard disk `Policenauts [for Neko Project II].hdi` | 20,955,136 | `d061ceec64e4d4b55cd89d16086aea8376dc7e52` |
| Korean CD `Policenauts.img` | 629,421,072 | `1271f3277cbe9cb91595cd08f7ead20f2b19ace0` |
| Korean hard disk `Policenauts.hdi` | 20,955,136 | `4048d96b2a6fbd40bc2993217f1669190bd82afa` |

## Typeface and rights

- Typeface: Tangba © 2025 Monad ABXY, based on Batang © 2024 The Batang and Gungsuh Project Authors. SIL Open Font License 1.1 ([full text](licenses/OFL.txt))
- Unofficial fan translation. The original game belongs to Konami.
