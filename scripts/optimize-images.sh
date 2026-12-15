#!/bin/sh
# Re-encode the site's photos into web-sized JPEGs in images/opt/ using macOS `sips`
# (no ImageMagick/PIL on this machine). Originals in images/ are left untouched.
#   heroes:    <name>-1600.jpg and <name>-900.jpg (full-bleed, used with srcset)
#   content:   <name>-1200.jpg (feature images shown at <=600px CSS width)
#   og:        og-<name>.jpg at exactly 1200x630 (link previews)
# Usage: sh scripts/optimize-images.sh   (from the repo root; safe to rerun)
set -eu
cd "$(git rev-parse --show-toplevel)"
OUT=images/opt
mkdir -p "$OUT"
Q=55   # JPEG quality; these foliage-heavy photos stay visually clean at this level

resize() {  # src width dest
  sips -s format jpeg -s formatOptions "$Q" --resampleWidth "$2" "$1" --out "$3" >/dev/null
}

# Full-bleed heroes
# (hero-estate.jpg, the foliage-heavy gate shot, stayed ~850KB at any acceptable quality;
#  the estate hero uses gallery-03 instead and the gate appears lower on that page.)
for src in images/hero-home.jpg images/gallery/gallery-03.jpg images/hero-experiences.jpg images/hero-booking.jpg images/hero-contact.jpg images/gallery/gallery-24.jpg images/gallery/gallery-14.jpg; do
  name=$(basename "$src" .jpg)
  w=$(sips -g pixelWidth "$src" | awk '/pixelWidth/{print $2}')
  h=$(sips -g pixelHeight "$src" | awk '/pixelHeight/{print $2}')
  big=1600; [ "$w" -lt 1600 ] && big=$w
  resize "$src" "$big" "$OUT/$name-1600.jpg"
  if [ "$h" -gt "$w" ]; then
    # Portrait source: on wide screens only a centred landscape band is ever visible,
    # so the desktop file is cropped to 3:2. Phones get the full portrait 900px version.
    sips --cropToHeightWidth $((big * 2 / 3)) "$big" "$OUT/$name-1600.jpg" >/dev/null
  fi
  resize "$src" 900 "$OUT/$name-900.jpg"
done

# Content images
for src in images/estate-farm.jpg images/gallery/gallery-06.jpg images/gallery/gallery-21.jpg images/gallery/gallery-25.jpg images/gallery/gallery-26.jpg images/gallery/gallery-17.jpg images/gallery/gallery-14.jpg; do
  name=$(basename "$src" .jpg)
  resize "$src" 1200 "$OUT/$name-1200.jpg"
done
resize images/house-main-exterior.jpg 800 "$OUT/stables-800.jpg"   # portrait source; the stables, not a house

# Link-preview images: scale to 1200 wide, then centre-crop to 1200x630
og() {  # src name
  sips -s format jpeg -s formatOptions 60 --resampleWidth 1200 "$1" --out "$OUT/og-$2.jpg" >/dev/null
  sips --cropToHeightWidth 630 1200 "$OUT/og-$2.jpg" >/dev/null
}
og images/gallery/gallery-24.jpg estate
og images/estate-farm.jpg ankole
og images/gallery/gallery-14.jpg landscape

ls -l "$OUT" | awk 'NR>1{printf "%5.0fKB  %s\n", $5/1024, $NF}'
