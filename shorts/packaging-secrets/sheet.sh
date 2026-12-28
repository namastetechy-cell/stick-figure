#!/bin/bash
# sheet.sh name cols t1,t2,...  -> labelled contact sheet in scratchpad
O=/tmp/claude-0/s/745716330015/scratchpad/$1; rm -rf $O; node stills.mjs $O $3 | grep -v FILE_NOT
i=0; for t in ${3//,/ }; do f=$(printf %03d $i); ffmpeg -v error -y -i $O/$f.jpg -vf "scale=640:-1,drawtext=text='$t':x=8:y=8:fontsize=26:fontcolor=white:box=1:boxcolor=black" $O/l$f.png; i=$((i+1)); done
ffmpeg -v error -y -i $O/l%03d.png -vf "tile=$2x$(( (i+$2-1)/$2 ))" -frames:v 1 $O/sheet.png
