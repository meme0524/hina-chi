import { GALLERY } from "../data/gallery.js";

(function () {
  var grid = document.getElementById("gallery-grid");
  if (!grid) return;

  var mode = grid.getAttribute("data-gallery-mode") || "all";
  var TYPE_LABELS = {
    fanart: "ファンアート",
    screenshot: "配信スクショ",
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickRandom(arr, count) {
    return shuffle(arr).slice(0, Math.min(count, arr.length));
  }

  function getItemType(g) {
    return g.type === "screenshot" ? "screenshot" : "fanart";
  }

  function getAllItems() {
    return GALLERY.filter(function (g) { return g && g.src; });
  }

  function getPreviewItems() {
    var items = getAllItems();
    var fanart = items.filter(function (g) { return getItemType(g) === "fanart"; });
    var screenshots = items.filter(function (g) { return getItemType(g) === "screenshot"; });
    return shuffle(pickRandom(fanart, 2).concat(pickRandom(screenshots, 2)));
  }

  function filterByType(items, filter) {
    if (filter === "fanart") return items.filter(function (g) { return getItemType(g) === "fanart"; });
    if (filter === "screenshot") return items.filter(function (g) { return getItemType(g) === "screenshot"; });
    return items;
  }

  var EXT_ICON_SVG = "<svg class=\"gallery-ext-icon\" viewBox=\"0 0 16 16\" fill=\"none\" aria-hidden=\"true\"><path d=\"M6.5 3.5h6v6M12.5 3.5 6 10M10.5 9.5v3h-7v-7h3\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";

  function renderItem(g) {
    var src = escapeHtml("/" + g.src.replace(/^\//, ""));
    var alt = escapeHtml(g.alt || "ギャラリー画像");
    var type = getItemType(g);
    var caption = g.caption ? escapeHtml(g.caption) : "";
    var url = g.url ? escapeHtml(g.url) : "";
    var label = TYPE_LABELS[type] || TYPE_LABELS.fanart;

    var img = "<img src=\"" + src + "\" alt=\"" + alt + "\" loading=\"lazy\">";
    var captionAttr = caption ? " data-caption=\"" + caption + "\"" : "";
    var urlAttr = url ? " data-url=\"" + url + "\"" : "";
    var thumbInner = "<button type=\"button\" class=\"gallery-zoom\" data-src=\"" + src + "\" data-alt=\"" + alt + "\"" + captionAttr + urlAttr + " aria-label=\"" + alt + " を拡大表示\">" + img + "</button>";

    var badge = "<span class=\"gallery-badge gallery-badge-" + type + "\">" + label + "</span>";
    var captionHtml = "";
    if (caption) {
      captionHtml = url
        ? "<a href=\"" + url + "\" class=\"gallery-caption-text\" target=\"_blank\" rel=\"noopener\"><span>" + caption + "</span>" + EXT_ICON_SVG + "</a>"
        : "<span class=\"gallery-caption-text\">" + caption + "</span>";
    }

    return [
      "<figure class=\"gallery-item gallery-item-" + type + "\">",
      "  <div class=\"gallery-thumb\">" + badge + thumbInner + "</div>",
      captionHtml ? "  <figcaption class=\"gallery-caption\">" + captionHtml + "</figcaption>" : "",
      "</figure>",
    ].join("\n");
  }

  function renderGrid(items) {
    if (items.length === 0) {
      grid.innerHTML = "<p class=\"gallery-empty\">該当する画像はありません。</p>";
      return;
    }
    grid.innerHTML = items.map(renderItem).join("\n");
  }

  function initGalleryFilter(allItems) {
    var filterWrap = document.getElementById("gallery-filter");
    if (!filterWrap) return;

    function setActiveButton(filter) {
      filterWrap.querySelectorAll(".gallery-filter-btn").forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-filter") === filter ? "true" : "false");
      });
    }

    function applyFilter(filter, updateHash) {
      setActiveButton(filter);
      renderGrid(filterByType(allItems, filter));
      if (updateHash === false) return;
      var nextUrl = filter === "all" ? location.pathname : location.pathname + "#" + filter;
      history.replaceState(null, "", nextUrl);
    }

    filterWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".gallery-filter-btn");
      if (!btn) return;
      applyFilter(btn.getAttribute("data-filter"));
    });

    window.addEventListener("hashchange", function () {
      var hash = location.hash.replace("#", "");
      if (hash === "fanart" || hash === "screenshot") applyFilter(hash, false);
      else applyFilter("all", false);
    });

    var initial = location.hash.replace("#", "");
    if (initial === "fanart" || initial === "screenshot") applyFilter(initial, false);
    else applyFilter("all", false);
  }

  var allItems = getAllItems();
  if (allItems.length === 0) return;

  if (mode === "preview") renderGrid(getPreviewItems());
  else initGalleryFilter(allItems);

  initScreenshotLightbox(grid);
})();

function initScreenshotLightbox(grid) {
  if (grid._lightboxBound) return;
  grid._lightboxBound = true;

  var lightbox = document.getElementById("gallery-lightbox");
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.id = "gallery-lightbox";
    lightbox.className = "gallery-lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "画像を拡大表示");
    lightbox.innerHTML = [
      "<div class=\"gallery-lightbox-backdrop\" data-lightbox-close></div>",
      "<div class=\"gallery-lightbox-panel\">",
      "  <button type=\"button\" class=\"gallery-lightbox-close\" data-lightbox-close aria-label=\"閉じる\">×</button>",
      "  <button type=\"button\" class=\"gallery-lightbox-nav gallery-lightbox-prev\" data-lightbox-dir=\"-1\" aria-label=\"前の画像\">‹</button>",
      "  <button type=\"button\" class=\"gallery-lightbox-nav gallery-lightbox-next\" data-lightbox-dir=\"1\" aria-label=\"次の画像\">›</button>",
      "  <figure class=\"gallery-lightbox-figure\">",
      "    <img class=\"gallery-lightbox-img\" src=\"\" alt=\"\">",
      "    <figcaption class=\"gallery-lightbox-caption\"></figcaption>",
      "  </figure>",
      "</div>",
    ].join("");
    document.body.appendChild(lightbox);
  }

  var lightboxImg = lightbox.querySelector(".gallery-lightbox-img");
  var lightboxCaption = lightbox.querySelector(".gallery-lightbox-caption");
  var prevBtn = lightbox.querySelector(".gallery-lightbox-prev");
  var nextBtn = lightbox.querySelector(".gallery-lightbox-next");
  var closeBtn = lightbox.querySelector(".gallery-lightbox-close");
  var lastFocus = null;
  var currentButtons = [];
  var currentIndex = -1;

  function showAt(index) {
    if (currentButtons.length === 0) return;
    currentIndex = (index + currentButtons.length) % currentButtons.length;
    var btn = currentButtons[currentIndex];
    var src = btn.getAttribute("data-src") || "";
    var alt = btn.getAttribute("data-alt") || "";
    var caption = btn.getAttribute("data-caption") || "";
    var url = btn.getAttribute("data-url") || "";
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.replaceChildren();
    if (caption || url) {
      if (caption) {
        var textSpan = document.createElement("span");
        textSpan.textContent = caption;
        lightboxCaption.appendChild(textSpan);
      }
      if (url) {
        var link = document.createElement("a");
        link.className = "gallery-lightbox-ext";
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "作者のXを開く ↗";
        lightboxCaption.appendChild(link);
      }
      lightboxCaption.hidden = false;
    } else {
      lightboxCaption.hidden = true;
    }
    var hasMultiple = currentButtons.length > 1;
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
  }

  function openLightbox(btn) {
    lastFocus = document.activeElement;
    currentButtons = Array.prototype.slice.call(grid.querySelectorAll(".gallery-zoom"));
    var idx = currentButtons.indexOf(btn);
    if (idx < 0) idx = 0;
    showAt(idx);
    lightbox.hidden = false;
    document.body.classList.add("gallery-lightbox-open");
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    document.body.classList.remove("gallery-lightbox-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function trapTab(e) {
    var focusables = Array.prototype.slice.call(
      lightbox.querySelectorAll("button:not([hidden]):not([disabled]), a[href]:not([hidden])")
    );
    if (focusables.length < 2) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  lightbox.addEventListener("click", function (e) {
    if (e.target.closest("[data-lightbox-close]")) {
      closeLightbox();
      return;
    }
    var navBtn = e.target.closest("[data-lightbox-dir]");
    if (navBtn) {
      showAt(currentIndex + Number(navBtn.getAttribute("data-lightbox-dir")));
    }
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      showAt(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showAt(currentIndex + 1);
    } else if (e.key === "Tab") {
      trapTab(e);
    }
  });

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".gallery-zoom");
    if (!btn) return;
    openLightbox(btn);
  });
}
