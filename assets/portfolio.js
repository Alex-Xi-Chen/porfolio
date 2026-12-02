"use strict";

const mobileMenu = document.querySelector(".mobile-nav");
if (mobileMenu) {
  const menuSummary = mobileMenu.querySelector("summary");
  mobileMenu.querySelector("nav").addEventListener("click", (event) => {
    if (event.target.closest("a")) mobileMenu.open = false;
  });
  document.addEventListener("click", (event) => {
    if (!mobileMenu.contains(event.target)) mobileMenu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.open) {
      mobileMenu.open = false;
      menuSummary.focus();
    }
  });
}

const portrait = document.querySelector(".about-portrait");
if (portrait && "IntersectionObserver" in window && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const photo = portrait.querySelector("img");
  const showPortrait = () => portrait.removeAttribute("data-entering");
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .12) return;
    observer.disconnect();
    if (photo.complete) {
      showPortrait();
    } else {
      photo.addEventListener("load", showPortrait, {once: true});
      photo.addEventListener("error", showPortrait, {once: true});
    }
  }, {threshold: .12});
  portrait.setAttribute("data-entering", "");
  observer.observe(portrait);
}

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

  tabList.setAttribute("role", "tablist");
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
  const requested = panels.find((panel) => location.hash === "#" + panel.id);
  activate(requested ? requested.id : panels[0].id);
  tabList.hidden = false;
  courseDemo.dataset.ready = "true";
}

