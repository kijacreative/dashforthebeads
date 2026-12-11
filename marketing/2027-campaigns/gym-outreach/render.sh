#!/bin/zsh
# Renders the gym outreach email preview and the DM artwork into png/ with headless Chrome.
# Run from anywhere: zsh marketing/2027-campaigns/gym-outreach/render.sh
cd "${0:A:h}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p png
node build.mjs && node build.mjs --local > /dev/null
shot() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=$4 --virtual-time-budget=8000 \
  --allow-file-access-from-files --window-size=$2,$3 --screenshot="$PWD/png/$1.png" "$5" 2>/dev/null }
shot dm-card 1080 1350 1 "file://$PWD/dm.html?a=dm-card"
shot dm-phone 1200 1400 1 "file://$PWD/dm.html?a=dm-phone"
shot gym-invite-email 660 3000 2 "file://$PWD/preview/gym-invite-email.html"
NODE_PATH="${0:A:h}/../../../node_modules" node -e "
const sharp=require('sharp');const fs=require('fs');
(async()=>{const p='png/gym-invite-email.png';const b=await sharp(p).trim({background:'#F3EEE3',threshold:6}).toBuffer();fs.writeFileSync(p,b);})()"
ls -la png
