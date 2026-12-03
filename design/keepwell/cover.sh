#!/bin/sh
# Composes the home tile (1600x1200) from the two real captures kept next to it:
# the web Home (src/assets/work/keepwell/web-home.jpg) and the top of the iOS Home
# (a capture of the app running with its built-in sample data in the Simulator;
# the full-size PNG is not kept, only ios-home.jpg, resized).
A=src/assets/work/keepwell
magick -size 1600x1200 xc:'#04060f' \
  \( $A/web-home.jpg -resize 1000x -bordercolor '#2a3358' -border 2 \) -geometry +520+180 -composite \
  \( $A/ios-home.jpg -crop 800x1030+0+0 +repage -resize 520x -bordercolor '#2a3358' -border 2 \) -geometry +90+120 -composite \
  $A/cover.jpg
