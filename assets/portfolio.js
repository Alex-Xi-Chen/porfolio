"use strict";

// Phone menu: a <details> that works without JavaScript. With it, the menu
// also closes after a jump link, on Escape, and on a click outside it.
const menu = document.querySelector(".menu");
if (menu) {
  const menuSummary = menu.querySelector("summary");
  menu.querySelector("nav").addEventListener("click", (event) => {
    if (event.target.closest("a")) menu.open = false;
  });
  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menuSummary.focus();
    }
  });
}

// York course-entry walkthrough. Without JavaScript the three steps are
// stacked and numbered; with it they become tabs (arrow keys, Home, End),
// the in-panel buttons move to the next step, and #try-activity opens step 3.
const courseDemo = document.querySelector("[data-course-demo]");
if (courseDemo) {
  const tabList = courseDemo.querySelector("[data-tablist]");
  const tabs = Array.from(tabList.querySelectorAll("[data-tab]"));
  const panels = Array.from(courseDemo.querySelectorAll("[data-panel]"));
  const goButtons = courseDemo.querySelectorAll("[data-go]");

  function activate(panelId) {
    for (const tab of tabs) {
      const selected = tab.dataset.tab === panelId;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    for (const panel of panels) panel.hidden = panel.id !== panelId;
  }

  for (const tab of tabs) {
    tab.id = "tab-" + tab.dataset.tab;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", tab.dataset.tab);
    tab.addEventListener("click", () => activate(tab.dataset.tab));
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
      activate(target.dataset.tab);
      target.focus();
    });
  }
  for (const panel of panels) {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "tab-" + panel.id);
    panel.tabIndex = 0;
  }
  for (const button of goButtons) {
    button.hidden = false;
    button.addEventListener("click", () => {
      activate(button.dataset.go);
      document.getElementById(button.dataset.go).focus({preventScroll: true});
    });
  }

  const requestedPanel = () => panels.find((panel) => location.hash === "#" + panel.id);
  const requested = requestedPanel();
  activate(requested ? requested.id : panels[0].id);
  window.addEventListener("hashchange", () => {
    const panel = requestedPanel();
    if (panel) activate(panel.id);
  });
  tabList.hidden = false;
  courseDemo.dataset.ready = "true";
}
