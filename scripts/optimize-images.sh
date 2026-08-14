#!/bin/bash

echo "Starting image optimization for public/images/new-gallery..."
find "public/images/new-gallery" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) | while read -r img; do
  sips -Z 1600 -s formatOptions 80 "$img" > /dev/null 2>&1
done

echo "Optimization complete!"
du -sh "public/images/new-gallery"
