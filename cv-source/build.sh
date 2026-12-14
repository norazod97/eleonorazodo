#!/bin/bash
# usage: build.sh lang...
cd "$(dirname "$0")"
../pdfenv2/Scripts/python -I gen.py "$@" >/dev/null
for l in "$@"; do
  W=$(cygpath -w "$PWD")
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$W\\cv_$l.pdf" "file:///$(cygpath -m "$PWD")/cv_$l.html" 2>/dev/null
  ../pdfenv2/Scripts/python -I -c "
import pymupdf,sys
d=pymupdf.open('cv_$l.pdf'); print('$l pages', len(d))
d[0].get_pixmap(dpi=110).save('cv_$l.png')"
done
