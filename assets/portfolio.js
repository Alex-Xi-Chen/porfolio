"use strict";

// Phone menu: a <details> that works without JavaScript. With it, the menu
// also closes after a jump link, on Escape while focus is inside it, and on a
// click outside it.
{
  const menu = document.querySelector(".menu");
  if (menu) {
    const summary = menu.querySelector("summary");
    menu.querySelector("nav").addEventListener("click", (event) => {
      if (event.target.closest("a")) menu.open = false;
    });
    document.addEventListener("click", (event) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    menu.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        summary.focus();
      }
    });
  }
}

// Printing: a closed disclosure in the page's content is opened so that it
// prints, then closed again (Chromium already does this from the stylesheet).
// The transcripts are left as the reader has them: each repeats the document
// shown above it, so a closed one does not print.
{
  const opened = [];
  window.addEventListener("beforeprint", () => {
    for (const details of document.querySelectorAll("main details:not([open]):not(.transcript)")) {
      details.open = true;
      opened.push(details);
    }
  });
  window.addEventListener("afterprint", () => {
    for (const details of opened.splice(0)) details.open = false;
  });
}
