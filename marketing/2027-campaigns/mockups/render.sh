#!/bin/zsh
# Renders mockups.html into PNGs with headless Chrome, then trims the gray canvas.
# Run from anywhere: zsh marketing/2027-campaigns/mockups/render.sh
cd "${0:A:h}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p png
for spec in "em-sponsor 640 1700 2" "em-holiday 640 1500 2" "em-gym 640 1500 2" "holiday 1080 1350 1" "gympost 1080 1350 1" \
            "poster 1200 1600 1" "flyer 1100 1700 1" "shirt-front 1400 1400 1" "shirt-back 1400 1400 1" "signature 900 520 2"; do
  set -- ${=spec}
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=$4 --virtual-time-budget=8000 \
    --allow-file-access-from-files --window-size=$2,$3 --screenshot="$PWD/png/$1.png" "file://$PWD/mockups.html?a=$1" 2>/dev/null
done
NODE_PATH="${0:A:h}/../../../node_modules" node -e "
const sharp=require('sharp');const fs=require('fs');
(async()=>{for(const f of ['em-sponsor','em-holiday','em-gym']){const p='png/'+f+'.png';const b=await sharp(p).trim({background:'#888888',threshold:4}).toBuffer();fs.writeFileSync(p,b);}})()"
ls -la png
