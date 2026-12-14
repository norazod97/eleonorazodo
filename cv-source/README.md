# Translated CVs

Source for the Italian, German, Spanish, French and Dutch CVs in `public/cv/`.
The English CV is the original Figma export.

- Text for every language lives in `cvdata.py`; layout in `cv.css`.
- `build.sh it de es fr nl` writes `cv_<lang>.html` and prints each one to PDF with Microsoft Edge.
  It needs a Python with `pymupdf` at `../pdfenv2` (only used to count pages and make previews).
- Copy the PDFs to `public/cv/Eleonora_Zodo_CV_<LANG>.pdf`.
