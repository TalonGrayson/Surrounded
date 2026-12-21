# Surrounded

[![Surrounded demo reel: scrolling through the curved Recent Games row](media/demo_reel.gif)](https://www.youtube.com/watch?v=LIOUFm4jNDc)

*[▶ Watch the demo reel on YouTube](https://www.youtube.com/watch?v=LIOUFm4jNDc)*

A Millennium theme for **Steam Big Picture Mode** that turns the Recent Games row on
the home screen into a curved drum that wraps around you.

![Surrounded: the Recent Games row curving round the screen](media/header.png)

- Tiles turn, grow and soften toward the edges of the screen, and stay tightly packed
- Clear reflections under each tile, with a light blur
- Game names under the tiles are hidden
- The selected game glides smoothly to the middle of the screen

![The first game, centred](media/splash.png)

## Install

1. Install [Millennium](https://steambrew.app) (Windows: the
   [official installer](https://github.com/SteamClientHomebrew/Installer/releases/latest/download/MillenniumInstaller-Windows.exe)).
2. Install Surrounded from the Millennium theme store, or copy this repository's files
   into a folder called `Surrounded` in Millennium's themes folder
   (`C:\Program Files (x86)\Steam\millennium\themes\` on Windows,
   `~/.steam/steam/millennium/themes/` on Linux).
3. In Steam, open Millennium's settings → **Themes**, choose **Surrounded** and accept the reload.
4. Open Big Picture.

## Options

In Millennium → Themes → Surrounded's settings:

- **Cylinder curve**: the drum effect. Off = a flat row (reflections stay).
- **Centre selected game**: the smooth glide to the middle. Off = Steam's normal scrolling.

## Tuning

Settings are CSS variables near the top of each file:

- `bigpicture.custom.css`: `--tiles-bottom-gap` (space under the row), `--reflect-opacity`,
  `--reflect-fade`, `--reflect-blur`, `--card-radius`
- `cylinder.css`: `--cyl-arc` (how far edge tiles turn, in radians), `--cyl-edge-scale`,
  `--cyl-perspective`, `--cyl-blur` (edge blur), `--cyl-sharp` (share of the middle kept sharp)

## Known limits

- Steam must be in **English**: the theme finds the row by its "Recent Games" label.
- Built and tested on Windows at 1920×1080 (and smaller windows). Other screen sizes and
  Linux should work but haven't been checked.
- It relies on Big Picture's current layout, so a Steam update that changes the home
  screen may break it.
