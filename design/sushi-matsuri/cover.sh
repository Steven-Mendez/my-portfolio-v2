#!/bin/sh
# Composes the home tile (1600x1200) from the real desktop capture of the live
# site kept next to it (src/assets/work/sushi-matsuri/web-top.jpg), on ink.
A=src/assets/work/sushi-matsuri
magick -size 1600x1200 xc:'#04060f' \
  \( $A/web-top.jpg -resize 1440x -bordercolor '#2a3358' -border 2 \) -gravity center -composite \
  -quality 88 $A/cover.jpg
