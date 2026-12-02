Fonts used by this site

schola-web-regular.woff2, schola-web-bold.woff2, schola-web-italic.woff2
  Family name: Schola Web. Used for headings, body text and the margin notes.
  Derived from TeX Gyre Schola 2.005 (B. Jackowski and J. M. Nowacki, GUST
  e-foundry), itself based on URW Century Schoolbook L. Subset to the Latin
  range and converted to WOFF2 with fontTools; the outlines are unchanged.
  Only the OpenType features the site can use are kept (kern, liga, frac,
  lnum, pnum, tnum); small caps, old-style figures and the stylistic sets
  were dropped:
    pyftsubset <font> --unicodes='*' --name-IDs='*' --name-legacy
      --name-languages='*' --notdef-outline --flavor=woff2
      --layout-features='kern,liga,clig,calt,ccmp,locl,lnum,pnum,tnum,frac'
  Renamed "Schola Web" because the GUST Font License asks that derived works
  carry new names.
  License: GUST-FONT-LICENSE.txt (an instance of the LaTeX Project Public
  License 1.3c). Original readme: README-TeX-Gyre-Schola.txt.
  Source: https://mirrors.ctan.org/fonts/tex-gyre/opentype/

atkinson-hyperlegible-next-latin-wght-normal.woff2
  Atkinson Hyperlegible Next, variable weight, Latin subset, unmodified.
  Used for the navigation, margin facts, captions and form labels.
  Braille Institute / The Atkinson Hyperlegible Next Project Authors, from the
  @fontsource-variable/atkinson-hyperlegible-next npm package.
  License: LICENSE-atkinson-hyperlegible-next.txt (SIL Open Font License 1.1).
