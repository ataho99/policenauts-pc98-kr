<div align="center">

# Policenauts Korean Patch

**A Korean translation of the PC-98 version of Policenauts (Konami, 1994).**
The script, the menus, and timed subtitles for the voice acting.

![version](https://img.shields.io/github/v/release/ataho99/policenauts-pc98-kr?label=version&color=f0a81e)
![platform](https://img.shields.io/badge/platform-PC--98-0078d4)

[한국어](README.md) · English

![Voice subtitles](docs/img/0.9.2_음성자막_전언듣기.png)

**[▶ Build it in your browser](https://ataho99.github.io/policenauts-pc98-kr/)**

**[☕ Support on Ko-fi](https://ko-fi.com/smash99)** — Supports tool development. Game files are not distributed.

</div>

---

## What is in this repository

- `web/`: the browser patcher. It unpacks the original script blocks, applies the differences and packs them again.
- The subtitle renderer and the timing table (5,056 lines) will be published here once they are tidied up.

## What is translated

- The script (more than 15,000 sentences), name tags, menus and choices
- Subtitles for scenes that only had speech in the original: 5,056 lines across 1,150 voice clips
- The opening: credits are redrawn in Korean, and newspaper headlines appear in Korean below the picture
- The ending: the full cast and staff roll is in Korean
- Auto mode for the shootouts: press Space and the game aims and fires for you. See [Auto mode](#auto-mode-for-shootouts)

| | |
|---|---|
| ![Auto mode](docs/img/0.9.2_자동진행.png) | ![Bomb disposal](docs/img/0.9.2_폭탄해체.png) |
| ![Shootout subtitles](docs/img/0.9.2_총격.png) | ![EMPS](docs/img/0.9.2_EMPS.png) |

## Build

**The hard disk and the CD belong together. Always use both files made by the patcher.**

1. Open the [build page](https://ataho99.github.io/policenauts-pc98-kr/) in Chrome or Edge on a PC.
2. Add the two original zip files, `Policenauts [CD].zip` and `Policenauts [HD] [for Neko Project II].zip`. If you add extracted files, include the `.ccd` and `.sub` along with the `.img` and `.hdi`.
3. Press “Build the game” and save the finished zip (676 MB).

Files are read inside your browser and are never uploaded. Only the number of builds is counted. About 1.5 GB of free disk space is needed.

## Play

1. Get [Kyuhachi X](https://github.com/ataho99/kyuhachi-x/releases/latest) 0.8.3 or later.
2. **Extract** the zip and put the whole folder into the games folder: `games\` on Windows, `Kyuhachi/games` in internal storage on Android.
3. Pick the game under **Select game**. If it is not listed, use **+ Add game > Refresh list**.

There is no disk to insert by hand. Do not keep the original CD or another hard disk image in the same folder, and do not delete `game.ini`. After saving in the game, leave with **To main menu** in the app.

### Auto mode for shootouts

If a shootout or the chase is too hard, press **Space**. The game aims and fires for you. With Kyuhachi X's default gamepad layout it is the right one of the four face buttons (Xbox B, PlayStation Circle).

- While it is on, `AUTO` is shown to the right of the LIFE bar, and it stays on for the next shootout.
- It is off at first. Press Space again, move the mouse a long way, or press the left mouse button to turn it off.
- Bomb disposal, the shooting range and the escape that follows one of the shootouts still have to be played by hand.

### Keeping your saves from an earlier version

A console game keeps its saves apart from the ROM. A PC-98 game keeps them on the same hard disk image as the game itself, so they do not carry over when you switch to a new version. Kyuhachi X can take the saves out and put them back into the new one.

If you are starting over, skip this. Add the new folder to the games folder separately and play.

To carry on from your saves, follow these steps in Kyuhachi X 0.8.3 or later.

1. **Take the saves out**: pick Policenauts and choose **Save data > Files on disk > Take out all changed files**. It should say how many files were taken out. If it says 0, stop here.
2. **Copy the new files**: copy every newly built file over the ones in your Policenauts folder.
3. **Switch to the new version**: choose **This game > Reset disks (deletes saves)**. This deletes the saves on the disk.
4. **Put the saves back**: in **Files on disk**, pick a file starting with `PNAUTS.SV` and put back everything taken out that day.
5. **Load**: start the game with **From start**, then choose your save from the continue item on the game's own title screen. Do not use **Continue** in the app: it goes back to the earlier version.

Subtitles were timed and tested in Kyuhachi X. Other emulators have not been tested.

## Requirements

| | |
|---|---|
| Build | Chrome or Edge on a PC, 1.5 GB free |
| Play | Kyuhachi X 0.8.3 or later (Windows, Android) |
| Display | 640×400, 16 colours |
| Voices | PC-9801-86 sound board |
| Controls | Mouse; Space for auto mode in shootouts |
| Saves | Stored inside the hard disk image (Kyuhachi X can take them out and put them back) |

## If something goes wrong

- **「ＣＤが使用できません！」 appears**: the CD is missing or a file was renamed.
- **Only `A:\>` on a black screen**: the hard disk is still the original, or the zip was not extracted. Extract the zip you built.
- **Names in the opening are in Japanese**: the CD is still the original. Use the one you built.
- **The mouse does not move**: on Windows, click the game screen once. On Android, slide your finger on the screen like a trackpad.
- **A strange line**: paste that one line into an [issue](https://github.com/ataho99/policenauts-pc98-kr/issues).

## File check

| File | Size | sha1 |
|---|---|---|
| Original CD `Policenauts.img` | 629,421,072 | `56c1c2f5d4fdbcb7e282da37842bb854e7d53a38` |
| Original hard disk `Policenauts [for Neko Project II].hdi` | 20,955,136 | `d061ceec64e4d4b55cd89d16086aea8376dc7e52` |
| Korean CD `Policenauts.img` | 629,421,072 | `b21694c5713e2fcba57d048cc268eea0b5517f76` |
| Korean hard disk `Policenauts.hdi` | 20,955,136 | `7665904bacb0c25ec48509598ed902a285640b35` |

## Typeface and rights

- Typeface: Tangba © 2025 Monad ABXY, based on Batang © 2024 The Batang and Gungsuh Project Authors. SIL Open Font License 1.1 ([full text](licenses/OFL.txt))
- Unofficial fan translation. The original game belongs to Konami.
