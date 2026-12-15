---
sidebar_position: 3
title: "A-DOS — source code and licences"
description: "The complete source of the A-DOS build, published as GPLv2 requires, with the licence of every part it is made of."
---

# A-DOS — source code and licences

**A-DOS** is the Android port of DOSBox. It embeds the DOSBox emulator
core, which is **GPLv2**, so A-DOS is a GPLv2 work as well.

GPLv2 puts two obligations on every copy of the program, and this page is
where both of them are answered:

- **§2** — the licence and the copyright notices have to travel with the
  program. The app carries them: open the game launcher and tap
  **Licences** in its footer to see the full GNU General Public License
  version 2 and the attribution notices.
- **§3** — everyone who receives the program has to receive its source as
  well. The complete source of each build is published below.

## The source of the current release

| | |
|---|---|
| Version | 1.0.1.5 (`versionCode` 1000105) |
| Source | [`a-dos-1.0.1.5-source.tar.gz`](/downloads/a-dos-1.0.1.5-source.tar.gz) — the complete source of this build |
| Source commit | `8cb6246` — the commit the archive is taken from |
| Licence | GNU General Public License, version 2 |
| SHA-256 | `ff58e04b3365009fede06ae04601ab88d5ba33863eb205726d2356b7838509d4` |

Verify it before you build it:

```sh
curl -LO https://whereq.github.io/downloads/a-dos-1.0.1.5-source.tar.gz
sha256sum a-dos-1.0.1.5-source.tar.gz
# ff58e04b3365009fede06ae04601ab88d5ba33863eb205726d2356b7838509d4
```

The archive is the tree of the release commit plus a `SOURCE-RELEASE.md`
that names the version, the commit and the build. The shipped build was
made from `8cb6246` — the commit the archive is taken from, so the
archive is the exact source of the binary. It holds the DOSBox core with
its per-file copyright and licence headers intact, the Android
application, the NDK/CMake build of the native library, the desktop Linux
baseline, the benchmark, the dev toolchain and the build scripts.

The source of the previous releases is still published, as it has to be:
[`a-dos-1.0.1.4-source.tar.gz`](/downloads/a-dos-1.0.1.4-source.tar.gz),
SHA-256 `151370b483c24df2035030eac4570c4f36f449d1d08fe6b0194406c667f30329`,
[`a-dos-1.0.1.3-source.tar.gz`](/downloads/a-dos-1.0.1.3-source.tar.gz),
SHA-256 `0cafcd60c8d436e57623e849ac88da22dc9b83d21ab9117c0ae0fb00f800020c`,
[`a-dos-1.0.1.2-source.tar.gz`](/downloads/a-dos-1.0.1.2-source.tar.gz),
SHA-256 `b6ab29bf4e949b3c1e895842c9270bbbcf58c0a45ff69dd697a3eab74c43f409`,
[`a-dos-1.0.1.1-source.tar.gz`](/downloads/a-dos-1.0.1.1-source.tar.gz),
SHA-256 `d584411ab02dcdebd347c2dc4661adf77ee0b69b1f523eda88dce45add9f3a48`,
[`a-dos-1.0.1.0-source.tar.gz`](/downloads/a-dos-1.0.1.0-source.tar.gz),
SHA-256 `ea89c8ed6cd834dacc6d6190a320d36fb7b0c369b71753a8f98fd3c379cffe02`,
[`a-dos-1.0.0.1-source.tar.gz`](/downloads/a-dos-1.0.0.1-source.tar.gz),
SHA-256 `2018c65b5f6d0776578020020ea9a0024ce776dfacf5e1cb4a0f77f9847cd45a`,
and [`a-dos-1.0.0.0-source.tar.gz`](/downloads/a-dos-1.0.0.0-source.tar.gz),
SHA-256 `dea45295125a765225289f4b6922432be1f4dfb72297ce0bb46af8642b7bad80`.

### What this build changes

**A real keyboard now types.** Until now the app only listened to its own
on-screen keyboard. A Bluetooth or USB keyboard could be connected, it lit up,
and it typed into nothing: SDL2's Android back end feeds the IME, and the
native side never sees a hardware key event, so a key pressed on a physical
keyboard never reached the emulator at all. The games whose start key is not
on the on-screen keyboard's face — Mortal Kombat starts on **F1** — could not
be played from a keyboard even when one was attached.

The hardware keyboard is now forwarded into DOSBox. The Android key code is
turned into the name of a DOSBox key, the name into an SDL scancode through
the same native table the on-screen keyboard uses, and the scancode is pushed
into the emulator's event queue. One path, one scancode, whether the key came
from the screen or from a keyboard.

**The keys DOSBox does not know still work.** The back button and the volume
keys keep travelling through Android's own dispatch, so the app's handling of
them is unchanged. The launch-script editor is a text field as well: its
keystrokes belong to the field and not to the game behind it, so they are
left alone.

**A held key is not held twice.** Android repeats a held key by sending more
press events; DOSBox does its own auto-repeat, from the BIOS keyboard timer.
Forwarding every one of those would put one scancode too many into the BIOS
buffer, so only the first press is passed on and the repeats are swallowed.

**Shift, Ctrl and Alt travel with the key.** DOS reads the shift state of the
BIOS and not Android's, so a key pressed with a modifier held has to carry
that modifier along. A modifier that is physically down is already pressed in
the BIOS, and is therefore not wrapped around the key a second time.

**The keypad follows the guest's Num Lock.** The keypad keys are forwarded as
the keypad, so they behave the way the guest is set up for: with the BIOS Num
Lock flag off they move the cursor, and with it on they type digits. The
hardware **Num Lock** key flips that flag, and the app keeps track of it, so
the Game Mode D-pad knows what the keypad will look like when it sends one
itself.

**Nothing else changed.** The CPU, the mixer, the DOS core and the keyboard
table are untouched — this release changes the app layer and nothing below it.
The **save-state format did not change**, so the slots written by 1.0.1.0,
1.0.1.1, 1.0.1.2, 1.0.1.3 and 1.0.1.4 still load, and the new build installs
over the old one in place: same signing key, no uninstall, no lost saves. The
permission is still `VIBRATE` alone — the app still does not ask for
`INTERNET`, so it still cannot send anything anywhere.

Everything else is the app of **1.0.1.4**, described below.

### What 1.0.1.4 changed

**The NUMPAD D-pad turns the guest's Num Lock on.** A guest booted by the app
comes up with the BIOS Num Lock flag **off**, so the numeric keypad arrives in
its **cursor form**: the keypad's 2, 4, 6 and 8 move the text cursor instead of
typing digits. A game that binds its movement to the keypad reads no movement
key at all — Lode Runner (偷金子) binds MOVE RIGHT to the keypad **6**, so its
runner simply stands still.

Switching the D-pad to **NUMPAD** now sends one **Num Lock** to the guest, so
the keypad is in its digit form from that moment on — no Num Lock key to find,
no habit to learn. The change is in the app layer, not in the emulator, and it
costs one key press exactly when the mode says so.

**A keypad that already works is never switched off again.** The flag lives in
the guest, so a Num Lock is a **toggle** and not a setting: sending one while
the flag is already on would turn the keypad back into a cursor. The app
therefore remembers what it has sent — a fresh guest counts as *off* — and
only sends the key when the keypad would otherwise be dead. The user's own
Num Lock key is the correction for the one thing the app cannot know: a DOS
program that writes the flag itself.

**The other modes are unchanged.** ARROWS, WASD and CUSTOM never needed a Num
Lock, and CUSTOM still sends the keys the pad was taught.

**Nothing else changed.** The CPU, the mixer, the DOS core and the keyboard
table are untouched — this release changes the app layer and nothing below it.
The **save-state format did not change**, so the slots written by 1.0.1.0,
1.0.1.1, 1.0.1.2 and 1.0.1.3 still load, and the new build installs over the
old one in place: same signing key, no uninstall, no lost saves. The
permission is still `VIBRATE` alone — the app still does not ask for
`INTERNET`, so it still cannot send anything anywhere.

Everything else is the app of **1.0.1.3**, described below.

### What 1.0.1.3 changed

**Six buttons in the ACTION profile.** The face-button diamond of ENTER, USE,
JUMP and FIRE is now a two-column, three-row grid of six: **USE**, **ENT**,
**JUMP**, **E**, **FIRE** and **R**. Every one of them can be remapped, and
two of them are **spare** — **E** and **R** carry no role of their own, so
they are yours to bind to whatever the game wants. That is the answer to the
games that want a sixth key.

**A button can carry a combination.** The remap menu gains **Ctrl / Alt /
Shift + key… (combo)**: tick the modifiers, then pick the key they wrap. The
label reads **C-1** for Ctrl+1, **A-S** for Alt+Shift, **SC-2** for
Shift+Ctrl+2. The modifiers go down first and come back up in reverse, so
the game sees a real chord and not a pretend one.

**A key is counted, not assumed.** Two buttons that share a key — a combo's
Ctrl and the visible CTRL button, the D-pad and a button bound to the same
key — no longer steal the key from each other. The key goes down with the
first holder and comes up only with the last.

**Y and X are remappable.** The two small keys at the top of the right pad
can be taught a key, like every other button. The way out of Game Mode is
untouched: the reverse-Konami code still reads the *physical* button, so it
keeps working whatever those two keys are bound to.

**The menus read on one line.** The profile and remap lists take most of the
screen width — 92 %, capped at 560 dp — so “Hybrid (D-pad + trackball)” no
longer wraps onto two lines.

**Nothing else changed.** The CPU, the mixer, the DOS core and the keyboard
table are untouched — this release changes the button layer of Game Mode and
nothing below it. The **save-state format did not change**, so the slots
written by 1.0.1.0, 1.0.1.1 and 1.0.1.2 still load, and the new build
installs over the old one in place: same signing key, no uninstall, no lost
saves. The permission is still `VIBRATE` alone — the app still does not ask
for `INTERNET`, so it still cannot send anything anywhere.

Everything else is the app of **1.0.1.2**, described below.

### What 1.0.1.2 changed

**The D-pad can be taught the keys a game reads.** Until now the pad sent the
arrow keys, the numeric keypad or WASD, and that was that: a game that wants
**I / J / K / L** — Lode Runner (偷金子) climbs and digs with them — had no
way to get it. The pad has a **CUSTOM** mode now. Tap the D-pad button in the
bottom row of the left pad until it reads **CUSTOM**, tap the pad, and bind
**up**, **down**, **left** and **right** to the keys you want. A diagonal fires
the two neighbours, the way ARROWS and WASD do, and the directions you do not
set keep their arrow.

**Any button can be given any key by tapping it.** The remap menu used to
offer a fixed list — the action keys, the function keys, the letters, the
digits, the arrows and a few symbols — and a game that read something else was
out of luck. The list carries one more entry now, **⌨ Press a key…**: pick it,
and the app asks you to press the key it should send. A cancelled capture
leaves the old mapping exactly as it was.

**The on-screen keyboard itself can be remapped, per game.** **File → Settings
→ Remap keyboard keys** puts the keyboard into a remap mode: a banner says
*Remap: tap a key, then pick what it sends*, the ordinary keys light up and
the modifiers go dim. Tap a key, pick what it should send, and the key says so
on itself. The mapping belongs to the game, so one game can have its own keys
and the others stay as they are.

**The pads keep their room on a tablet.** The letterbox bar beside the 4:3 DOS
picture is narrow on a tablet, so the keypad fell back to its cramped column
layout — and Game Mode's pads vanished with it. The app now reserves a margin
of **150 dp** for the pads and draws the DOS picture a little narrower inside
it, so the two-pad layout survives on a tablet. On a phone nothing changes: the
natural bar there is already wider than the margin.

**The D-pad remap menu is one entry now.** *Remap buttons…* became *Remap
buttons & D-pad…*, the banner reads *Tap a button or the D-pad to remap*, the
D-pad wears a gold ring with **TAP MAP** in the middle when it can be mapped,
and the first time Game Mode opens a short note says where the mapping lives.

**Nothing else changed.** The CPU, the mixer, the DOS core and the keyboard
table are untouched — the only native change is the display path that reserves
the margin. The **save-state format did not change**, so the slots written by
1.0.1.0 and 1.0.1.1 still load, and the new build installs over the old one in
place: same signing key, no uninstall, no lost saves. The permission is still
`VIBRATE` alone — the app still does not ask for `INTERNET`, so it still cannot
send anything anywhere.

Everything else is the app of **1.0.1.1**, described below.

### What 1.0.1.1 changed

**The ⇄ key swaps the two thumb pads.** The on-screen keyboard puts the arrow
D-pad under the left thumb and the action keys under the right one. A few DOS
games fight with that: *Karateka* (決戦富士山) moves with the arrows **and**
punches with `a s d x`, so one thumb is asked to do both at once.

Tap **⇄** on the top row of the left pad, next to **RMB**, and the two thumb
blocks change pads: the arrows move under the right thumb and the left one is
free for the letters. The key stays lit while the swap is on, and a second tap
puts everything back. The split alphabet does **not** move — the left letters
stay on the left, which is the whole point.

**The app remembers it per game.** One game stays swapped and the others stay
normal, because the swap is stored under the game's own key, the same way the
Game Mode remaps are.

**Nothing else changed.** The emulator core is the one of 1.0.1.0, byte for
byte; the save-state format did not change, so the slots written by 1.0.1.0
still load. The permission is still `VIBRATE` alone — the app still does not
ask for `INTERNET`, so it still cannot send anything anywhere.

Everything else is the app of **1.0.1.0**, described below.

### What 1.0.1.0 changed

**The version number and the version code agree.** They did not before. The
version code is what Google Play enforces — it has to be higher than every
code the app has ever uploaded, on any track — and the encoding this
repository uses (`major·10⁶ + minor·10⁴ + patch·10² + build`) turned the
release that went to production into `1.0.0.2` carrying the code `1000003`.
The store showed a version that did not correspond to its own code, and the
numbering had to skip a step because of it.

**1.0.1.0 carries the code `1000100`**, which is what the encoding says
`1.0.1.0` is. The name in the store, the name in the launcher footer, the
name the emulator core reports and the code Play holds are now one thing.

**The build survives a machine without an NDK.** The lookup of the NDK in
`toolchain/env.sh` ran `ls` on a glob that matches nothing when the SDK
carries no NDK — a CI runner, for instance — and under `set -e` the failing
command substitution killed the build with a bare exit code and no message.
The glob is expanded by the shell and filtered with a directory test now, so
a machine without an NDK ships the untrimmed debug symbols instead of
failing.

Everything else is the app of 1.0.0.1, described below.

### What 1.0.0.1 changed

**The Save states sheet scrolls, so the last slot is reachable.** The sheet —
the dialog with the five save-state slots — put its content into the dialog
as a plain `LinearLayout`. A dialog's custom view panel is capped by the
screen height, and a view that is not a scrolling container is **clipped** at
that cap, not scrolled. On a phone held in landscape the bottom of the sheet
was cut off: the fifth slot was half a row high, its **Save** and **Load**
buttons were drawn as empty grey rectangles, and the *Load saves from a
folder…* link below them was gone altogether, with no way to reach any of it.

The content goes into a `ScrollView` now, so every slot is within reach on
every screen and the link at the bottom comes back into view by scrolling. It
is one dialog with two ways in — the launcher's **States** button and the
gamepad's **SAVE** chip that floats the sheet over the gamepad — so the one
fix covers both.

Everything else is the app of 1.0.0.0, described below.

### What 1.0.0.0 adds

**Game Mode** turns the on-screen keyboard into a gamepad: a full-screen
overlay with an 8-way D-pad, a trackball and a face button, in three
profiles — HYBRID, ACTION and POINT & CLICK — with per-game button
remaps. It is opened from the keyboard with a Konami code and left with
the hardware Back button. The implementation lives in
`android/app/src/main/java/com/whereq/ados/GameModeView.kt` in the
archive, and the release notes in `docs/releases/1.0.0.0.md` describe
the gesture and the profiles.

**The gamepad's top bar is new.** The bar is 230 dp wide, and its three
chips used to share that width by weight, so every chip got a slice too small
for its own text — the gold button lost the arrow after *HYBRID*, and **ESC**
was cut down to **ES**. The bar no longer divides itself: the gold button
carries a single capital (**H**, **A**, **P**), a label that still does not fit
shrinks to fit instead of being cut off, and the freed width went to the
profile chip and to ESC. Next to them sits a green **SAVE** chip — the
floppy-disk mark, drawn in the chip's own colour.

**Saving without leaving the game.** Tapping the **SAVE** chip writes the
running machine into a slot right away — the first free one, or the oldest when
they are all full — and says which slot it wrote to. Holding it opens the
**Save states** sheet over the gamepad, so a slot can be picked without going
back to the keyboard pads; Game Mode is still there when the sheet closes.

**Five slots, and they say when.** A game has five save-state slots now instead
of three, and a slot more than a day old says *when* it was made — "Yesterday
21:40", "Nov 25 09:12" — so two saves from the same day can be told apart by
eye. The number of slots is one number for the whole app
(`SaveStore.STATE_SLOTS`), so the sheet, the "newest slot" search and the
backup to the durable folder cannot disagree about it. The state file format
did not change: the slots written by the earlier builds still load.

**The sound is tuned for a phone.** The mixer's defaults (44100 / block
size 1024 / prebuffer 25 ms) are tuned for a desktop; under the steady CPU
load of OPL/FM music the mixer's rate-tracking loop hunts and bends a
sustained FM note into an audible warble — "a beep that is only there
while the BGM plays". This build runs the mixer at 48000, the native rate
of most phones, with a larger block and a deeper prebuffer. It changes
the audio buffering only; the latency rises by about 50 ms, which is
inaudible in a DOS game. The configuration is regenerated from the asset
on every boot, so the new settings take effect on the next start.

**The mixer interpolates the channels that do not run at its own rate.** The
OPL and the PC speaker are created at 44100 Hz while the mixer runs at
48000 Hz, and `MIXER_AddChannel()` overwrote the flag that decides how such
a channel is read back — so every resampled channel was *held* instead of
interpolated, which put the images of the carrier back into the audio band
and roughened every sustained FM note. Measured on this build, capturing the
mixer output of a sustained 440 Hz OPL note: the non-harmonic junk under the
note drops from −11.7 dB to −51.3 dB relative to the fundamental. The carrier
was never wrong — 440.003 Hz, +0.0 cents against A4, a pitch wander of
1.8 cents, no clipped samples.

**The PC speaker falls silent when it is switched off.** Port 61h bit 0 gates
the speaker amplifier, and with the gate closed the output is 0 V. The code
held the *low level of the square wave* instead and walked it back to zero
one step per mixer block, so every beep left a −15 % FS DC step behind that
took about 4.5 seconds to decay — a thump after every sound effect. The beep
itself is unchanged: the same 994 Hz square wave at the same level. With the
step gone, the DC offset under a sustained FM note measures −49.7 dB below
the peak, where it used to be −13 dB.

**There is no foreground service.** This build removes the `specialUse`
foreground service the earlier snapshot carried, together with the
`FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_SPECIAL_USE` and
`POST_NOTIFICATIONS` permissions it needed. The app declares one permission,
`VIBRATE`. Leaving the app ends the emulator process — the emulator is
normally kept as a cached process, and the save states you made are what
bring the game back. The release notes in `docs/releases/1.0.0.0.md` describe
the trade in full.

**The release build cannot sign itself.** `bin/build.sh apk --release` now
fails with an actionable message when no release keystore is configured,
instead of quietly signing with the debug key.

**A save made in Game Mode says so out loud.** The launcher's status line is
not on screen while the gamepad is, so a save made from there had no feedback
at all: the machine state was written and nothing said so. The result comes as
a toast over the game now, so the player learns which slot was written without
leaving the game.

**The build has one home for the packaged app.** The Gradle tree is the single
source of truth for the APK and the App Bundle
(`android/app/build/outputs/`), the native tree holds the C/C++ output
(`build/`), and the signing material lives in `keys/` — outside the build tree,
so a clean can never delete a signing key. `docs/BUILD-LAYOUT.md` in the
archive is the map.

## Building it

```sh
./bin/build.sh bootstrap            # fetch SDL2 and build the toolchain
./bin/build.sh android --abis "arm64-v8a armeabi-v7a x86_64"
./bin/build.sh apk --release        # the signed APK
```

`BUILDING.md` and `bin/build.sh doctor` say what is missing.

**SDL2 is not in the archive.** `third_party/fetch-sdl2.sh` downloads the
exact release the build uses — SDL2 **2.30.0** — from

```
https://github.com/libsdl-org/SDL/releases/download/release-2.30.0/SDL2-2.30.0.tar.gz
```

`./bin/build.sh bootstrap` runs that fetch for you.

## Try it — the example bundle

The archive carries an example bundle: **STARFALL**, a tiny DOS game written
for this project. It is published on its own as well, so that the bundle
launcher can be seen working without building anything:

| | |
|---|---|
| Archive | [`a-dos-demo-bundle.zip`](/downloads/a-dos-demo-bundle.zip) |
| SHA-256 | `fa53db56ac78ecf4dead745a247c1d970950ae0442d2763b0730e6689bf20a36` |
| Contents | `STARFALL.COM`, `PLAY.BAT`, `README.TXT` |

To install it in the app:

1. Download `a-dos-demo-bundle.zip` to the phone.
2. Open A-DOS and tap the **File** key on the on-screen keyboard (top left) to
   open the bundle launcher.
3. Tap **Install a bundle (.zip)** and pick the downloaded file.
4. It appears in the list. Tap **Play** and the emulator reboots into
   STARFALL.

The app itself ships no games — this bundle is an example, published with the
source code, and the user brings their own software.

## The licence of every part

| Part | Licence | What it means |
|---|---|---|
| DOSBox core (`src/`, `include/`, `scripts/`, `visualc_net/`) | **GPLv2** | the emulator itself, © the DOSBox Team and its contributors, imported with its headers, `AUTHORS`, `ChangeLog` and `COPYING` intact |
| The WhereQ porting work (`android/`, `native/`, `bench/`, `toolchain/`, `bin/`) | **GPLv2** | a derivative of the core, so it cannot be relicensed under MIT or anything more permissive |
| SDL2 (statically linked into `libdosbox.so`) | **zlib** | the notice has to travel with the binary and is in `NOTICE`; its source does not have to be published |
| Kotlin standard library, AndroidX | Apache-2.0 | runtime dependencies; neither collects nor transmits anything |

The full text of the licence is in `COPYING`, the attribution notices are in
`NOTICE`, and both are in the archive and in the app itself.

## Earlier work

The native port this app grew out of is public as
[`whereq/whereq-dosbox`](https://github.com/whereq/whereq-dosbox) — the
DOSBox core, the JNI glue and the build scripts under GPLv2. The emulator
core in A-DOS is that same code with the product name changed; what sits
on top of it is A-DOS's own application layer — the Play build — and its
own documentation, which is why the A-DOS source is published here as an
archive of its own.

## Trademarks

"DOSBox" is a trademark of the DOSBox project. A-DOS is not affiliated with,
sponsored or endorsed by the DOSBox team.

## See also

- [Privacy Policy — A-DOS](/docs/privacy/a-dos)
