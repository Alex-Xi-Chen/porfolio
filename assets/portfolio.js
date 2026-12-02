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

// York course-entry walkthrough. Without JavaScript, and on narrow screens,
// the three steps are stacked and numbered, and the in-panel buttons scroll
// to the next step. From 37.5em they become tabs (arrow keys, Home, End),
// the buttons select the next tab, and #try-activity opens step 3.
{
  const demo = document.querySelector("[data-course-demo]");
  if (demo) {
    const tabList = demo.querySelector("[data-tablist]");
    const tabs = Array.from(tabList.querySelectorAll("[data-tab]"));
    const panels = Array.from(demo.querySelectorAll("[data-panel]"));
    const goButtons = Array.from(demo.querySelectorAll("[data-go]"));
    const wide = window.matchMedia("(min-width: 37.5em)");
    const requested = () => panels.find((panel) => location.hash === "#" + panel.id);
    let current = (requested() || panels[0]).id;

    const select = (id) => {
      current = id;
      for (const tab of tabs) {
        const selected = tab.dataset.tab === id;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      }
      for (const panel of panels) panel.hidden = panel.id !== id;
    };

    // Tabs from 37.5em; stacked steps below it. Re-run when the width changes.
    const setMode = () => {
      const tabbed = wide.matches;
      demo.dataset.mode = tabbed ? "tabs" : "steps";
      tabList.hidden = !tabbed;
      for (const panel of panels) {
        if (tabbed) {
          panel.setAttribute("role", "tabpanel");
          panel.setAttribute("aria-labelledby", "tab-" + panel.id);
          panel.tabIndex = 0;
        } else {
          panel.removeAttribute("role");
          panel.removeAttribute("aria-labelledby");
          panel.removeAttribute("tabindex");
          panel.hidden = false;
        }
      }
      if (tabbed) select(current);
    };

    for (const tab of tabs) {
      tab.id = "tab-" + tab.dataset.tab;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", tab.dataset.tab);
      tab.addEventListener("click", () => select(tab.dataset.tab));
      tab.addEventListener("keydown", (event) => {
        const index = tabs.indexOf(tab);
        let target;
        switch (event.key) {
          case "ArrowRight": target = tabs[(index + 1) % tabs.length]; break;
          case "ArrowLeft": target = tabs[(index + tabs.length - 1) % tabs.length]; break;
          case "Home": target = tabs[0]; break;
          case "End": target = tabs[tabs.length - 1]; break;
          default: return;
        }
        event.preventDefault();
        select(target.dataset.tab);
        target.focus();
      });
    }

    for (const button of goButtons) {
      button.hidden = false;
      button.addEventListener("click", () => {
        const panel = document.getElementById(button.dataset.go);
        if (demo.dataset.mode === "tabs") {
          select(panel.id);
          panel.focus({ preventScroll: true });
        } else {
          // Stacked: bring the next step up and put focus on it for this move
          // only. Remember it, so a wider window opens the tabs on this step.
          current = panel.id;
          panel.scrollIntoView({ block: "start" });
          panel.tabIndex = -1;
          panel.focus({ preventScroll: true });
          panel.addEventListener("blur", () => panel.removeAttribute("tabindex"), { once: true });
        }
      });
    }

    setMode();
    wide.addEventListener("change", setMode);
    // A link to a hidden step: show it, then scroll to it (stacked steps scroll natively).
    window.addEventListener("hashchange", () => {
      const panel = requested();
      if (!panel || demo.dataset.mode !== "tabs") return;
      select(panel.id);
      panel.scrollIntoView({ block: "start" });
    });
    demo.dataset.ready = "true";
  }
}

// Printing: open every closed disclosure on the page so samples and notes
// print (Chromium already does this from the stylesheet), then close them.
// The York transcripts stay as the reader left them; closed, they don't print.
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
