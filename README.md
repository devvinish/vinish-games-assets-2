# vinish-games-assets-2

Models, textures and sounds for the newer games on [vinish.dev](https://vinish.dev), one folder per game.
Older games stay in [vinish-games-assets](https://github.com/devvinish/vinish-games-assets).

Games load the files through jsDelivr from a tag per game, for example:

    https://cdn.jsdelivr.net/gh/devvinish/vinish-games-assets-2@<game>-v1/<game>/models/<file>.glb

If that fails, they load the same file from GitHub:

    https://raw.githubusercontent.com/devvinish/vinish-games-assets-2/<game>-v1/<game>/models/<file>.glb

Each game folder has a `CREDITS.md` with the source, author and licence of every file.
A new tag (`<game>-v2`, `-v3`, ...) is made for every change to a game's assets, so pages that use an older tag keep working.
