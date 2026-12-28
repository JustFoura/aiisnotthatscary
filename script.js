(function () {
  "use strict";

  // Theme toggle (dark default, plain light mode option)
  var toggleBtn = document.getElementById("theme-toggle");

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      toggleBtn.setAttribute("aria-label", "Switch to dark mode");
      toggleBtn.setAttribute("title", "Switch to dark mode");
      toggleBtn.setAttribute("aria-pressed", "true");
    } else {
      document.documentElement.removeAttribute("data-theme");
      toggleBtn.setAttribute("aria-label", "Switch to light mode");
      toggleBtn.setAttribute("title", "Switch to light mode");
      toggleBtn.setAttribute("aria-pressed", "false");
    }
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }

  if (toggleBtn) {
    applyTheme(currentTheme());
    toggleBtn.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
    });
  }

  // Vertical hover flip for links inside posts to reveal original source URL
  var postLinks = Array.prototype.slice.call(document.querySelectorAll(".card-body a[href]"));

  function alignFlipLink(link, backEl) {
    var rect = link.getBoundingClientRect();
    var maxAllowed = Math.min(window.innerWidth * 0.86, 620);
    var estimatedWidth = Math.min(backEl.scrollWidth + 14, maxAllowed);
    var overflowsRight = rect.left + estimatedWidth > window.innerWidth - 28;
    link.classList.toggle("flip-align-right", overflowsRight);
  }

  postLinks.forEach(function (link) {
    var href = link.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) {
      return;
    }

    var label = (link.textContent || "").replace(/\s+/g, " ").trim();
    if (!label) {
      return;
    }

    link.classList.add("flip-link");
    link.setAttribute("data-orig-text", label);

    var inner = document.createElement("span");
    inner.className = "flip-link-inner";

    var front = document.createElement("span");
    front.className = "flip-link-front";
    front.textContent = label;

    var back = document.createElement("span");
    back.className = "flip-link-back";
    back.setAttribute("aria-hidden", "true");
    back.textContent = href;

    inner.appendChild(front);
    inner.appendChild(back);

    link.textContent = "";
    link.appendChild(inner);

    link.addEventListener("mouseenter", function () {
      alignFlipLink(link, back);
    });
    link.addEventListener("focus", function () {
      alignFlipLink(link, back);
    });
  });

  // Plain-text serializer for per-section [ Copy ] buttons
  function cleanWhitespace(text) {
    return text.replace(/\s+/g, " ");
  }

  function normalizeForCompare(str) {
    return str.replace(/^https?:\/\//i, "").replace(/\/+$/, "").toLowerCase();
  }

  function serializeInline(node) {
    if (node.nodeType === 3) {
      return cleanWhitespace(node.nodeValue || "");
    }
    if (node.nodeType !== 1) {
      return "";
    }
    var tag = node.tagName.toLowerCase();
    if (tag === "a") {
      var href = node.getAttribute("href") || "";
      var visible = node.getAttribute("data-orig-text");
      if (!visible) {
        var frontEl = node.querySelector(".flip-link-front");
        visible = cleanWhitespace(frontEl ? frontEl.textContent : node.textContent).trim();
      }
      if (/^mailto:/i.test(href)) {
        return visible;
      }
      if (/^https?:\/\//i.test(href)) {
        if (normalizeForCompare(visible) === normalizeForCompare(href)) {
          return "[" + href + "]";
        }
        return visible + " [" + href + "]";
      }
      return visible;
    }
    var out = "";
    for (var i = 0; i < node.childNodes.length; i++) {
      out += serializeInline(node.childNodes[i]);
    }
    return out;
  }

  function extractSectionText(section) {
    var body = section.querySelector(".card-body");
    if (!body) {
      return "";
    }
    var blocks = [];
    for (var i = 0; i < body.children.length; i++) {
      var el = body.children[i];
      var tag = el.tagName.toLowerCase();
      if (tag === "h2") {
        blocks.push("# " + cleanWhitespace(el.textContent).trim());
      } else if (tag === "h3") {
        blocks.push("## " + cleanWhitespace(el.textContent).trim());
      } else if (tag === "p") {
        var line = serializeInline(el).replace(/\s+([,.;:!?])/g, "$1").trim();
        if (line) {
          blocks.push(line);
        }
      } else if (tag === "ul" || tag === "ol") {
        var items = [];
        var lis = el.querySelectorAll("li");
        for (var j = 0; j < lis.length; j++) {
          var itemText = serializeInline(lis[j]).replace(/\s+([,.;:!?])/g, "$1").trim();
          if (itemText) {
            items.push("- " + itemText);
          }
        }
        if (items.length > 0) {
          blocks.push(items.join("\n"));
        }
      }
    }
    return blocks.join("\n\n");
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }

  var copyButtons = Array.prototype.slice.call(document.querySelectorAll(".copy-btn"));
  copyButtons.forEach(function (btn) {
    var resetTimer = null;
    btn.addEventListener("click", function () {
      var section = btn.closest("section.card");
      if (!section) return;
      var text = extractSectionText(section);
      copyText(text).then(function () {
        btn.textContent = "[ Copied ]";
        btn.classList.add("is-copied");
        if (resetTimer) {
          window.clearTimeout(resetTimer);
        }
        resetTimer = window.setTimeout(function () {
          btn.textContent = "[ Copy ]";
          btn.classList.remove("is-copied");
        }, 1600);
      });
    });
  });

  // Custom stylized scrollbar with subtle section markers
  var rail = document.getElementById("scroll-rail");
  var track = document.getElementById("scroll-track");
  var thumb = document.getElementById("scroll-thumb");
  var markersContainer = document.getElementById("scroll-markers");
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[data-rail-label]"));

  if (!rail || !track || !thumb || !markersContainer || sections.length === 0) {
    return;
  }

  document.documentElement.classList.add("has-custom-rail");

  var markerEls = sections.map(function (sec) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "scroll-marker";
    var labelText = sec.getAttribute("data-rail-label") || "";
    btn.setAttribute("aria-label", "Jump to " + labelText);

    var label = document.createElement("span");
    label.className = "scroll-marker-label";
    label.textContent = labelText;
    btn.appendChild(label);

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      sec.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    markersContainer.appendChild(btn);
    return { el: btn, section: sec };
  });

  var rafId = null;

  function getMetrics() {
    var docEl = document.documentElement;
    var scrollHeight = docEl.scrollHeight;
    var viewportHeight = window.innerHeight;
    var maxScroll = Math.max(1, scrollHeight - viewportHeight);
    var trackHeight = track.clientHeight;
    return {
      scrollHeight: scrollHeight,
      viewportHeight: viewportHeight,
      maxScroll: maxScroll,
      trackHeight: trackHeight
    };
  }

  function layoutMarkers() {
    var m = getMetrics();
    markerEls.forEach(function (item) {
      var rect = item.section.getBoundingClientRect();
      var absoluteTop = rect.top + window.scrollY;
      var ratio = Math.min(1, Math.max(0, absoluteTop / m.maxScroll));
      item.el.style.top = (ratio * 100).toFixed(3) + "%";
    });
  }

  function updateScrollState() {
    rafId = null;
    var m = getMetrics();
    var y = window.scrollY;
    var progress = Math.min(1, Math.max(0, y / m.maxScroll));

    var thumbRatio = Math.min(1, m.viewportHeight / m.scrollHeight);
    var thumbHeight = Math.max(24, Math.round(m.trackHeight * thumbRatio));
    var maxThumbTop = Math.max(0, m.trackHeight - thumbHeight);
    var thumbTop = Math.round(progress * maxThumbTop);

    thumb.style.height = thumbHeight + "px";
    thumb.style.top = thumbTop + "px";

    // Highlight active section marker
    var activeIndex = -1;
    var triggerY = y + Math.min(140, m.viewportHeight * 0.28);
    for (var i = 0; i < markerEls.length; i++) {
      var top = markerEls[i].section.getBoundingClientRect().top + y;
      if (top <= triggerY) {
        activeIndex = i;
      }
    }
    if (y + m.viewportHeight >= m.scrollHeight - 4) {
      activeIndex = markerEls.length - 1;
    }

    markerEls.forEach(function (item, idx) {
      item.el.classList.toggle("is-active", idx === activeIndex);
    });
  }

  function scheduleUpdate() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(updateScrollState);
    }
  }

  function scrollToClientY(clientY, smooth) {
    var rect = track.getBoundingClientRect();
    var m = getMetrics();
    var ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    window.scrollTo({
      top: ratio * m.maxScroll,
      behavior: smooth ? "smooth" : "auto"
    });
  }

  // Click on track to jump
  track.addEventListener("click", function (e) {
    if (e.target === thumb || e.target.closest(".scroll-marker")) {
      return;
    }
    scrollToClientY(e.clientY, true);
  });

  // Drag thumb
  var dragging = false;

  thumb.addEventListener("pointerdown", function (e) {
    dragging = true;
    thumb.classList.add("dragging");
    thumb.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  thumb.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    scrollToClientY(e.clientY, false);
  });

  function stopDrag(e) {
    if (!dragging) return;
    dragging = false;
    thumb.classList.remove("dragging");
    try {
      thumb.releasePointerCapture(e.pointerId);
    } catch (err) {}
  }

  thumb.addEventListener("pointerup", stopDrag);
  thumb.addEventListener("pointercancel", stopDrag);

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", function () {
    layoutMarkers();
    scheduleUpdate();
  });

  layoutMarkers();
  updateScrollState();
})();
