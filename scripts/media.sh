#!/bin/sh
# Sends the videos in public/media to the "media" release, then rebuilds the site.
set -e
npm run -s check
file="$(mktemp -d)/media.tar"
COPYFILE_DISABLE=1 tar --exclude .DS_Store --exclude '._*' -cf "$file" -C public media
gh release view media >/dev/null 2>&1 || gh release create media --title "Videos for the website" --notes "The website build takes its videos from here."
gh release upload media "$file" --clobber
rm "$file"
gh workflow run site.yml
