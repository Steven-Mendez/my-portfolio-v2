#!/bin/sh
# Composes the home tile (1600x1200) from the two real captures kept next to it:
# the web Home (src/assets/work/keepwell/web-home.jpg) and the iOS Home, whole and with rounded corners (it runs past the foot)
# (a capture of the app running with its built-in sample data in the Simulator;
# the full-size PNG is not kept, only ios-home.jpg, resized).
A=src/assets/work/keepwell
magick -size 1600x1200 xc:'#04060f' \
  \( $A/web-home.jpg -resize 1000x -bordercolor '#2a3358' -border 2 \) -geometry +560+180 -composite \
  \( $A/ios-home.jpg -resize 560x \
     \( +clone -alpha extract -draw 'fill black polygon 0,0 0,62 62,0 fill white circle 62,62 62,0' \
        \( +clone -flip \) -compose Multiply -composite \( +clone -flop \) -compose Multiply -composite \) \
     -alpha off -compose CopyOpacity -composite \) -compose over -geometry +80+90 -composite \
  -quality 88 $A/cover.jpg

# The article figure (1600x900): the whole iPhone Home, corners rounded, beside
# the web Summary.
magick -size 1600x900 xc:'#04060f' \
  \( $A/web-summary.jpg -resize 1090x -bordercolor '#2a3358' -border 2 \) -geometry +470+158 -composite \
  \( $A/ios-home.jpg -resize x800 \
     \( +clone -alpha extract -draw 'fill black polygon 0,0 0,44 44,0 fill white circle 44,44 44,0' \
        \( +clone -flip \) -compose Multiply -composite \( +clone -flop \) -compose Multiply -composite \) \
     -alpha off -compose CopyOpacity -composite \) -compose over -geometry +60+50 -composite \
  -quality 88 $A/screens.jpg
