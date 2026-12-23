// The project menu closes with a tap outside it, the Escape key, or when a link is followed
for (const menu of document.querySelectorAll(".bar details")) {
  document.addEventListener("click", e => { if (!menu.contains(e.target) || e.target.closest(".menu-list a")) menu.open = false; });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });
}
