import { readScheduleFile } from "../data/read-schedule.js";

(function () {
  var STORAGE_KEY = "hina-chi-schedule-plan";
  var DEFAULT_TIME = "21:00";
  var seed = window.__SCHEDULE_SEED__ || { streams: [], events: [] };
  var viewYear = 0;
  var viewMonth = 0;
  var state = { streams: [], events: [] };
  var editing = null;
  var lastTrigger = null;

  var grid = document.getElementById("schedule-calendar-grid");
  var label = document.getElementById("schedule-cal-label");
  var dialog = document.getElementById("planner-dialog");
  var form = document.getElementById("planner-form");
  var formTitle = document.getElementById("planner-form-title");
  var errorEl = document.getElementById("planner-error");
  var deleteBtn = document.getElementById("planner-delete");
  var statusEl = document.getElementById("planner-status");
  var dirtyBadge = document.getElementById("planner-dirty-badge");
  var todayBtn = document.getElementById("schedule-cal-today");

  function canonicalPlan(plan) {
    return JSON.stringify({
      streams: (plan.streams || []).map(function (item) {
        return { title: item.title, date: item.date, startTime: item.startTime || DEFAULT_TIME };
      }).sort(function (a, b) {
        return a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime) || a.title.localeCompare(b.title);
      }),
      events: (plan.events || []).map(function (item) {
        return {
          title: item.title,
          startDate: item.startDate,
          endDate: item.endDate || item.startDate,
          desc: item.desc || "",
        };
      }).sort(function (a, b) {
        return a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title);
      }),
    });
  }

  var seedSignature = canonicalPlan(seed);

  function updateDirtyBadge() {
    if (!dirtyBadge) return;
    dirtyBadge.hidden = canonicalPlan(state) === seedSignature;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function getJSTDate() {
    return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
  }

  function dateKey(date) {
    return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
  }

  function uid() {
    return Math.random().toString(36).slice(2, 8) + Date.now().toString(36);
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text || "";
  }

  function showError(text) {
    if (!errorEl) return;
    errorEl.hidden = !text;
    errorEl.textContent = text || "";
  }

  function withIds(plan) {
    return {
      streams: (plan.streams || []).map(function (item) {
        return {
          id: item.id || uid(),
          title: item.title,
          date: item.date,
          startTime: item.startTime || DEFAULT_TIME,
        };
      }),
      events: (plan.events || []).map(function (item) {
        return {
          id: item.id || uid(),
          title: item.title,
          startDate: item.startDate,
          endDate: item.endDate || item.startDate,
          desc: item.desc || "",
        };
      }),
    };
  }

  function load() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return withIds(JSON.parse(saved));
    } catch (err) {
      // 壊れた下書きは捨てて公開中の予定に戻す
    }
    return withIds(seed);
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function coversDate(item, key) {
    var end = item.endDate || item.date;
    return item.date <= key && end >= key;
  }

  function calendarItems() {
    var streams = state.streams.map(function (item) {
      return {
        id: item.id,
        kind: "stream",
        date: item.date,
        endDate: "",
        time: item.startTime,
        title: item.title,
        type: "",
      };
    });
    var events = state.events.map(function (item) {
      var end = item.endDate && item.endDate > item.startDate ? item.endDate : "";
      return {
        id: item.id,
        kind: "event",
        date: item.startDate,
        endDate: end,
        time: "",
        title: item.title,
        type: "event",
      };
    });
    return streams.concat(events);
  }

  function eventLabel(item) {
    var title = String(item.title).trim();
    return item.time ? item.time + " " + title : title;
  }

  function render() {
    if (!grid || !viewYear || !viewMonth) return;
    if (label) label.textContent = viewYear + "年 " + viewMonth + "月";
    var today = dateKey(getJSTDate());
    var todayParts = today.split("-");
    if (todayBtn) {
      todayBtn.disabled = Number(todayParts[0]) === viewYear && Number(todayParts[1]) === viewMonth;
    }
    var first = new Date(viewYear, viewMonth - 1, 1);
    var lead = (first.getDay() + 6) % 7;
    var count = new Date(viewYear, viewMonth, 0).getDate();
    var tail = (7 - ((lead + count) % 7)) % 7;
    var items = calendarItems();
    var cellList = [];

    for (var blank = 0; blank < lead; blank++) {
      cellList.push("<div class=\"schedule-cal-day is-pad\" role=\"gridcell\" aria-hidden=\"true\"></div>");
    }

    for (var day = 1; day <= count; day++) {
      var date = new Date(viewYear, viewMonth - 1, day);
      var key = dateKey(date);
      var dow = date.getDay();
      var classes = ["schedule-cal-day"];
      if (dow === 6) classes.push("is-sat");
      if (dow === 0) classes.push("is-sun");
      if (key === today) classes.push("is-today");
      var dayItems = items.filter(function (item) { return coversDate(item, key); });
      dayItems.sort(function (a, b) {
        if (a.date !== b.date) return a.date < b.date ? -1 : 1;
        return (a.time || "").localeCompare(b.time || "");
      });
      var chips = dayItems.map(function (item) {
        var text = eventLabel(item);
        var span = item.endDate && item.endDate > item.date;
        var cls = "schedule-cal-event" + (item.type === "event" ? " is-event" : "") + (span ? " is-span" : "");
        return "<button type=\"button\" class=\"" + cls + "\" data-id=\"" + escapeHtml(item.id) + "\" data-kind=\"" + item.kind + "\" title=\"" + escapeHtml(text) + "\">" + escapeHtml(text) + "</button>";
      }).join("");
      var addAria = viewMonth + "月" + day + "日に予定を追加";
      cellList.push(
        "<div class=\"" + classes.join(" ") + "\" data-date=\"" + key + "\" role=\"gridcell\">" +
          "<button type=\"button\" class=\"schedule-cal-day-trigger\" data-add-date=\"" + key + "\" aria-label=\"" + escapeHtml(addAria) + "\">" +
            "<span class=\"schedule-cal-num\">" + day + "</span>" +
            "<span class=\"schedule-cal-add-hint\" aria-hidden=\"true\">＋</span>" +
          "</button>" +
          chips +
        "</div>"
      );
    }

    for (var pad = 0; pad < tail; pad++) {
      cellList.push("<div class=\"schedule-cal-day is-pad\" role=\"gridcell\" aria-hidden=\"true\"></div>");
    }

    var rows = [];
    for (var r = 0; r < cellList.length; r += 7) {
      rows.push("<div class=\"schedule-cal-row\" role=\"row\">" + cellList.slice(r, r + 7).join("") + "</div>");
    }
    grid.innerHTML = rows.join("");
    updateDirtyBadge();
  }

  function shiftMonth(delta) {
    viewMonth += delta;
    if (viewMonth < 1) {
      viewMonth = 12;
      viewYear -= 1;
    } else if (viewMonth > 12) {
      viewMonth = 1;
      viewYear += 1;
    }
    render();
  }

  function setKind(kind) {
    form.kind.value = kind;
    form.querySelectorAll("[data-kind-panel]").forEach(function (panel) {
      var on = panel.getAttribute("data-kind-panel") === kind;
      panel.hidden = !on;
    });
    form.date.required = kind === "stream";
    form.startTime.required = kind === "stream";
    form.startDate.required = kind === "event";
    form.endDate.required = kind === "event";
  }

  function openForm(kind, date, item) {
    lastTrigger = document.activeElement;
    editing = item || null;
    showError("");
    form.reset();
    setKind(kind);
    formTitle.textContent = item ? "予定を編集" : "予定を追加";
    deleteBtn.hidden = !item;
    if (kind === "stream") {
      form.date.value = item ? item.date : date;
      form.startTime.value = item ? item.startTime : DEFAULT_TIME;
      form.title.value = item ? item.title : "";
      form.startDate.value = date || "";
      form.endDate.value = date || "";
    } else {
      form.startDate.value = item ? item.startDate : date;
      form.endDate.value = item ? item.endDate : date;
      form.title.value = item ? item.title : "";
      form.desc.value = item ? item.desc : "";
      form.date.value = date || "";
      form.startTime.value = DEFAULT_TIME;
    }
    dialog.showModal();
    form.title.focus();
  }

  function findItem(kind, id) {
    var list = kind === "event" ? state.events : state.streams;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function exportPlan() {
    var payload = {
      formatVersion: 2,
      exportedAt: new Date().toISOString(),
      streams: state.streams.map(function (item) {
        return { title: item.title, date: item.date, startTime: item.startTime };
      }).sort(function (a, b) {
        return a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime) || a.title.localeCompare(b.title);
      }),
      events: state.events.map(function (item) {
        var event = {
          title: item.title,
          startDate: item.startDate,
          endDate: item.endDate || item.startDate,
        };
        if (item.desc) event.desc = item.desc;
        return event;
      }).sort(function (a, b) {
        return a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title);
      }),
    };
    var blob = new Blob([JSON.stringify(payload, null, 2) + "\n"], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "streams.json";
    link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1500);
    setStatus("streams.json を書き出しました。src/data/streams.json と置き換えてください。");
  }

  function importPlan(raw) {
    var plan = readScheduleFile(raw);
    if (!plan.streams.length && !plan.events.length) {
      setStatus("読み込める配信かイベントがありません。");
      return;
    }
    if (raw && raw.formatVersion === 2) {
      state = withIds(plan);
    } else {
      state.streams = withIds(plan).streams;
    }
    save();
    render();
    setStatus(raw && raw.formatVersion === 2
      ? "予定ファイルを読み込みました。"
      : "配信のタイトル・日付・開始時刻を読み込みました。");
  }

  if (!grid || !form || !dialog) return;

  state = load();
  var now = getJSTDate();
  viewYear = now.getFullYear();
  viewMonth = now.getMonth() + 1;
  render();

  document.getElementById("schedule-cal-prev").addEventListener("click", function () { shiftMonth(-1); });
  document.getElementById("schedule-cal-next").addEventListener("click", function () { shiftMonth(1); });
  if (todayBtn) {
    todayBtn.addEventListener("click", function () {
      var current = getJSTDate();
      viewYear = current.getFullYear();
      viewMonth = current.getMonth() + 1;
      render();
    });
  }

  dialog.addEventListener("close", function () {
    if (lastTrigger && lastTrigger.isConnected && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  });

  grid.addEventListener("click", function (event) {
    var chip = event.target.closest("[data-id]");
    if (chip) {
      var item = findItem(chip.getAttribute("data-kind"), chip.getAttribute("data-id"));
      if (item) openForm(chip.getAttribute("data-kind"), item.date || item.startDate, item);
      return;
    }
    var trigger = event.target.closest("[data-add-date]");
    if (trigger) {
      openForm("stream", trigger.getAttribute("data-add-date"), null);
      return;
    }
    var day = event.target.closest("[data-date]");
    if (day) openForm("stream", day.getAttribute("data-date"), null);
  });

  form.kind.addEventListener("change", function () {
    setKind(form.kind.value);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    showError("");
    var kind = form.kind.value;
    var title = form.title.value.trim();
    if (!title) {
      showError("タイトルを入力してください。");
      return;
    }
    if (kind === "stream") {
      var nextStream = {
        id: editing ? editing.id : uid(),
        title: title,
        date: form.date.value,
        startTime: form.startTime.value || DEFAULT_TIME,
      };
      if (!nextStream.date) {
        showError("日付を入力してください。");
        return;
      }
      if (editing && editing.startDate) {
        state.events = state.events.filter(function (item) { return item.id !== editing.id; });
      }
      var streamIndex = state.streams.findIndex(function (item) { return item.id === nextStream.id; });
      if (streamIndex >= 0) state.streams[streamIndex] = nextStream;
      else state.streams.push(nextStream);
    } else {
      var startDate = form.startDate.value;
      var endDate = form.endDate.value || startDate;
      if (!startDate || !endDate) {
        showError("開始日と終了日を入力してください。");
        return;
      }
      if (endDate < startDate) {
        showError("終了日は開始日以降にしてください。");
        return;
      }
      var nextEvent = {
        id: editing ? editing.id : uid(),
        title: title,
        startDate: startDate,
        endDate: endDate,
        desc: form.desc.value.trim(),
      };
      if (editing && editing.date && !editing.startDate) {
        state.streams = state.streams.filter(function (item) { return item.id !== editing.id; });
      }
      var eventIndex = state.events.findIndex(function (item) { return item.id === nextEvent.id; });
      if (eventIndex >= 0) state.events[eventIndex] = nextEvent;
      else state.events.push(nextEvent);
    }
    save();
    dialog.close();
    render();
    setStatus("下書きを保存しました。公開するには JSON を書き出してください。");
  });

  deleteBtn.addEventListener("click", function () {
    if (!editing) return;
    if (!window.confirm("「" + editing.title + "」を削除しますか？")) return;
    state.streams = state.streams.filter(function (item) { return item.id !== editing.id; });
    state.events = state.events.filter(function (item) { return item.id !== editing.id; });
    save();
    dialog.close();
    render();
    setStatus("予定を削除しました。");
  });

  document.getElementById("planner-cancel").addEventListener("click", function () {
    dialog.close();
  });

  document.getElementById("planner-export").addEventListener("click", exportPlan);
  document.getElementById("planner-import-btn").addEventListener("click", function () {
    document.getElementById("planner-import").click();
  });
  document.getElementById("planner-import").addEventListener("change", function (event) {
    var file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    file.text().then(function (text) {
      try {
        importPlan(JSON.parse(text));
      } catch (err) {
        setStatus("JSONとして読めませんでした。この画面の「JSONを書き出す」で保存した streams.json を選んでください。");
      }
    });
  });
  document.getElementById("planner-reset").addEventListener("click", function () {
    if (!window.confirm("下書きを消して、公開中の予定に戻しますか？")) return;
    localStorage.removeItem(STORAGE_KEY);
    state = withIds(seed);
    render();
    setStatus("公開中の予定に戻しました。");
  });
})();
