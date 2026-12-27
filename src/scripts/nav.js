(function () {
  var header = document.querySelector(".header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function updateHeaderLivePill(live) {
    var pill = document.getElementById("header-onair");
    if (!pill) return;
    var full = pill.querySelector(".header-onair-full");
    var shortEl = pill.querySelector(".header-onair-short");
    pill.classList.toggle("is-live", !!live);
    if (full) full.textContent = live ? "LIVE 配信中" : "毎日 21:00 配信";
    if (shortEl) shortEl.textContent = live ? "LIVE 配信中" : "毎日 21:00";
    pill.setAttribute("aria-label", live ? "現在配信中・配信予定を見る" : "毎日21時の配信予定を見る");
  }

  window.__SET_HEADER_LIVE__ = updateHeaderLivePill;

  function syncRegularLiveState() {
    var now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
    var minutes = now.getHours() * 60 + now.getMinutes();
    updateHeaderLivePill(minutes >= 21 * 60 && minutes < 24 * 60);
  }

  syncRegularLiveState();
  setInterval(syncRegularLiveState, 60 * 1000);

  if (!header || !toggle || !nav) return;

  function isOpen() {
    return header.classList.contains("nav-open");
  }

  function focusablesInDrawer() {
    var list = [toggle];
    var links = nav.querySelectorAll("a[href], button:not([disabled])");
    for (var i = 0; i < links.length; i++) {
      if (links[i].offsetParent !== null) list.push(links[i]);
    }
    return list;
  }

  function setOpen(open, restoreFocus) {
    header.classList.toggle("nav-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニュー");
    if (open) {
      var firstLink = nav.querySelector("a[href]");
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!isOpen(), false);
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false, false);
  });

  document.addEventListener("click", function (e) {
    if (!isOpen()) return;
    if (e.target.closest(".nav-toggle") || e.target.closest("#site-nav")) return;
    setOpen(false, false);
  });

  document.addEventListener("keydown", function (e) {
    if (!isOpen()) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false, true);
      return;
    }
    if (e.key === "Tab") {
      var items = focusablesInDrawer();
      if (items.length < 2) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
