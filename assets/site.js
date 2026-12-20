// Language menu: close it when clicking elsewhere or pressing Escape.
// The menu itself is plain HTML links, so it also works without JavaScript.
(function () {
  var menu = document.querySelector("details.lang");
  if (!menu) return;

  document.addEventListener("click", function (event) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
})();
