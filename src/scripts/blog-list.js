(function () {
  var PAGE_SIZE = 6;
  var list = document.getElementById("post-list");
  var filterWrap = document.getElementById("tag-filter");
  var searchInput = document.getElementById("blog-search");
  var countEl = document.getElementById("blog-count");
  var noResults = document.getElementById("no-results");
  var loadMore = document.getElementById("load-more");
  if (!list || !filterWrap || !loadMore) return;

  var currentTag = "";
  var currentQuery = "";
  var renderedCount = PAGE_SIZE;

  function items() {
    return Array.prototype.slice.call(list.querySelectorAll(".post-item"));
  }

  function syncUrl() {
    var params = new URLSearchParams(location.search);
    if (currentTag) params.set("tag", currentTag);
    else params.delete("tag");
    if (currentQuery) params.set("q", currentQuery);
    else params.delete("q");
    var qs = params.toString();
    var nextUrl = qs ? location.pathname + "?" + qs : location.pathname;
    history.replaceState(null, "", nextUrl);
  }

  function setTagButtonState(tag) {
    var matched = false;
    filterWrap.querySelectorAll(".tag-btn").forEach(function (b) {
      var active = (b.getAttribute("data-tag") || "") === tag;
      if (active) matched = true;
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (!matched) {
      currentTag = "";
      var allBtn = filterWrap.querySelector('.tag-btn[data-tag=""]');
      if (allBtn) allBtn.setAttribute("aria-pressed", "true");
    }
  }

  function matchesQuery(li, query) {
    if (!query) return true;
    var text = (li.textContent || "").toLowerCase();
    return text.indexOf(query.toLowerCase()) !== -1;
  }

  function apply() {
    var all = items();
    var filtered = all.filter(function (li) {
      if (currentTag) {
        var tags = (li.getAttribute("data-tags") || "").split(",");
        if (tags.indexOf(currentTag) === -1) return false;
      }
      return matchesQuery(li, currentQuery);
    });

    all.forEach(function (li) { li.hidden = true; });
    var visible = filtered.slice(0, renderedCount);
    visible.forEach(function (li) { li.hidden = false; });

    if (countEl) {
      if (currentTag || currentQuery) {
        countEl.textContent = "全 " + all.length + " 件中 " + filtered.length + " 件該当（" + visible.length + " 件表示）";
      } else {
        countEl.textContent = "全 " + all.length + " 件中 " + visible.length + " 件表示";
      }
    }

    if (noResults) noResults.hidden = filtered.length > 0;
    loadMore.hidden = renderedCount >= filtered.length;
  }

  filterWrap.addEventListener("click", function (e) {
    var btn = e.target.closest(".tag-btn");
    if (!btn) return;
    currentTag = btn.getAttribute("data-tag") || "";
    setTagButtonState(currentTag);
    renderedCount = PAGE_SIZE;
    syncUrl();
    apply();
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      currentQuery = searchInput.value.trim();
      renderedCount = PAGE_SIZE;
      syncUrl();
      apply();
    });
  }

  loadMore.addEventListener("click", function () {
    renderedCount += PAGE_SIZE;
    apply();
  });

  var initParams = new URLSearchParams(location.search);
  currentTag = initParams.get("tag") || "";
  currentQuery = (initParams.get("q") || "").trim();
  setTagButtonState(currentTag);
  if (searchInput && currentQuery) searchInput.value = currentQuery;

  apply();
})();
