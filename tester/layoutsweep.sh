#!/bin/bash
# Layout sweep: all games, several window sizes. Usage: bash tester/layoutsweep.sh <repoRoot> <outDir> [games...]
# Laptop size runs every route; other sizes run the two quick routes. Each result lands in <outDir>/<size>/<game>/verdict.txt
R=$1; O=$2; shift 2; G=${@:-ep01 ep02 ep03 ep04 ep05 ep06 ep07 ep08}
for g in $G; do
 for vp in 1280x720 1024x768 1920x1080 390x844 360x740; do
  q=""; [ "$vp" != "1280x720" ] && q=1
  mkdir -p $O/$vp
  QA_VP=$vp QA_QUICK=$q node $(dirname $0)/qa.js $O/$vp/$g $g > $O/$vp/$g.log 2>&1
 done
done
