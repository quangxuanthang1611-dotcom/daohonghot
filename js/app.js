/* =====================================================================
   APP — phần xử lý. Bình thường bạn KHÔNG cần sửa file này.
   (Tin tức: js/news.js — Chuyên mục, link nhóm: js/config.js)
   ===================================================================== */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const app = $("#app");

  /* ---------- Chế độ đường dẫn ----------
     Trên Netlify: /giai-tri, /the-thao...
     Khi mở file trực tiếp trên máy (file://) hoặc qua index.html: #/giai-tri */
  const HASH_MODE = location.protocol === "file:" || /\.html?$/.test(location.pathname) ||
    /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname); // Live Server trên máy

  const hrefFor = (route) => (HASH_MODE ? "#/" + route : route || "./");

  function currentRoute() {
    const raw = HASH_MODE ? location.hash.replace(/^#\/?/, "") : location.pathname.replace(/^\/+|\/+$/g, "");
    return decodeURIComponent(raw.split("?")[0]);
  }

  function getQuery() {
    return new URLSearchParams(location.search).get("q") || "";
  }

  /* ---------- Tiện ích ---------- */
  const catMap = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  // Bỏ dấu để tìm kiếm: "Trúng số" -> "trung so"
  function normalize(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "d").toLowerCase();
  }

  function parseDate(s) {
    const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/);
    if (!m) return new Date(0);
    return new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
  }

  function timeAgo(d) {
    const now = new Date();
    const diffMin = Math.floor((now - d) / 60000);
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dayDiff = Math.round((startToday - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
    if (diffMin >= 0 && diffMin < 60 && d.getHours() + d.getMinutes() > 0) return diffMin <= 1 ? "Vừa xong" : diffMin + " phút trước";
    if (dayDiff === 0) {
      const h = Math.floor(diffMin / 60);
      return h >= 1 && (d.getHours() + d.getMinutes() > 0) ? h + " giờ trước" : "Hôm nay";
    }
    if (dayDiff === 1) return "Hôm qua";
    if (dayDiff > 1 && dayDiff < 7) return dayDiff + " ngày trước";
    return d.toLocaleDateString("vi-VN");
  }

  /* ---------- Dữ liệu tin (sắp xếp mới nhất lên đầu) ---------- */
  const ALL = (typeof NEWS !== "undefined" ? NEWS : [])
    .filter((n) => n && n.tieude)
    .map((n, i) => ({ ...n, _date: parseDate(n.ngay), _search: normalize(n.tieude + " " + (n.tomtat || "")), _i: i }))
    .sort((a, b) => b._date - a._date || a._i - b._i);

  /* ---------- Tạo HTML ---------- */
  function cardHtml(n, big) {
    const cat = catMap[n.chuyenmuc] || { ten: n.chuyenmuc || "Tin", mau: "#234E70", slug: "" };
    const hasLink = !!(n.link && n.link.trim());
    const tag = hasLink ? "a" : "div";
    const attrs = hasLink ? `href="${escapeHtml(n.link)}" target="_blank" rel="noopener noreferrer"` : `aria-disabled="true"`;
    return `
      <article class="card ${big ? "card-big" : ""}" style="--accent:${cat.mau}">
        <${tag} class="card-hit" ${attrs}>
          <div class="card-img"><img src="${escapeHtml(n.anh)}" alt="" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"></div>
          <div class="card-body">
            <div class="card-meta">
              <span class="card-cat">${escapeHtml(cat.ten)}</span>
              <span class="dot">•</span>
              <time datetime="${escapeHtml(n.ngay)}">${timeAgo(n._date)}</time>
            </div>
            <h3 class="card-title">${escapeHtml(n.tieude)}</h3>
            ${n.tomtat ? `<p class="card-sum">${escapeHtml(n.tomtat)}</p>` : ""}
            <span class="card-more">${hasLink ? "Xem bài viết ↗" : "Đang cập nhật…"}</span>
          </div>
        </${tag}>
      </article>`;
  }

  function socialButtons(cls) {
    return SOCIALS.map((s) => `
      <a class="${cls}" href="${escapeHtml(s.link)}" target="_blank" rel="noopener">
        <img src="${escapeHtml(s.icon)}" alt="" width="20" height="20"> ${escapeHtml(s.ten)}
      </a>`).join("");
  }

  /* Lưới tin có nút "Xem thêm" */
  function renderGrid(container, list, emptyText) {
    let shown = 0;
    const grid = document.createElement("div");
    grid.className = "grid";
    const more = document.createElement("button");
    more.className = "btn btn-outline load-more";
    more.textContent = "Xem thêm";
    container.append(grid, more);

    function step() {
      const next = list.slice(shown, shown + PAGE_SIZE);
      grid.insertAdjacentHTML("beforeend", next.map((n) => cardHtml(n)).join(""));
      shown += next.length;
      more.hidden = shown >= list.length;
    }
    more.addEventListener("click", step);

    if (!list.length) {
      grid.outerHTML = `<p class="empty">${emptyText}</p>`;
      more.hidden = true;
    } else step();
  }

  /* ---------- Các trang ---------- */
  function pageHome() {
    document.title = "Đảo Hóng Hớt — Tin tức, drama, giao thông mỗi ngày";
    app.innerHTML = `
      <section class="banner">
        <img class="banner-img" src="img/banner.jpg" alt="Cộng đồng Đảo Hóng Hớt">
        <div class="banner-actions">${socialButtons("banner-btn")}</div>
      </section>
      <section id="featured"></section>
      <section>
        <div class="section-head"><h2>Tin mới nhất</h2></div>
        <div id="latest"></div>
      </section>`;

    const featured = ALL.filter((n) => n.noibat).slice(0, 1);
    const rest = ALL.filter((n) => !featured.includes(n));
    if (featured.length) $("#featured").innerHTML = cardHtml(featured[0], true);
    renderGrid($("#latest"), rest, "Chưa có tin nào.");
  }

  function pageCategory(cat) {
    document.title = cat.ten + " | Đảo Hóng Hớt";
    const list = ALL.filter((n) => n.chuyenmuc === cat.slug);
    app.innerHTML = `
      <div class="page-head" style="--accent:${cat.mau}">
        <h1>${escapeHtml(cat.ten)}</h1>
        <span class="muted">${list.length} tin</span>
      </div>
      <div id="list"></div>`;
    renderGrid($("#list"), list, "Chuyên mục này chưa có tin. Quay lại sau nhé!");
  }

  function pageSearch(q) {
    document.title = "Tìm: " + q + " | Đảo Hóng Hớt";
    const words = normalize(q).split(/\s+/).filter(Boolean);
    const list = ALL.filter((n) => words.every((w) => n._search.includes(w)));
    app.innerHTML = `
      <div class="page-head">
        <h1>Kết quả cho “${escapeHtml(q)}”</h1>
        <span class="muted">${list.length} tin</span>
      </div>
      <div id="list"></div>`;
    renderGrid($("#list"), list, "Không tìm thấy tin nào. Thử từ khóa khác xem!");
  }

  function pageStatic(id, title) {
    document.title = title + " | Đảo Hóng Hớt";
    app.innerHTML = "";
    app.append($("#page-" + id).content.cloneNode(true));
  }

  /* ---------- Tài khoản Premium (dữ liệu: js/premium.js) ---------- */
  const PM = typeof PREMIUM !== "undefined" ? PREMIUM : [];
  const pmMap = Object.fromEntries(PM.map((p) => [p.slug, p]));
  const priceNum = (g) => +String(g || "").split("/")[0].replace(/\D/g, "") || 0;
  const fmtPrice = (n) => n.toLocaleString("vi-VN") + "đ";

  function pmVars(p) {
    const t = p.theme || {};
    return `--pm-bg:${t.bg || "#234E70"};--pm-fg:${t.fg || "#fff"};--pm-accent:${t.accent || "#fff"};` +
      `--pm-accent-text:${t.accentText || "#fff"};--pm-panel:${t.panel || "rgba(255,255,255,.1)"};` +
      `--pm-muted:${t.muted || "rgba(255,255,255,.7)"};--pm-border:${t.border || "transparent"}`;
  }
  const pmStatus = (p) => `<span class="pm-status ${p.conhang ? "in" : "out"}">${p.conhang ? "Còn hàng" : "Hết hàng"}</span>`;

  function pagePremium() {
    document.title = "Tài khoản Premium | Đảo Hóng Hớt";
    app.innerHTML = `
      <div class="pm-head">
        <h1>⭐ Tài khoản Premium</h1>
        <p class="muted">Chọn loại tài khoản để xem chi tiết các gói và giá.</p>
      </div>
      <div class="pm-grid">${PM.map((p) => {
        const min = Math.min(...(p.goi || []).map((g) => priceNum(g.gia)).filter(Boolean));
        return `
        <a class="pm-card ${p.conhang ? "" : "is-out"}" style="${pmVars(p)}" href="${hrefFor("tai-khoan-premium/" + p.slug)}" data-route="tai-khoan-premium/${p.slug}">
          <img class="pm-watermark${p.mark ? " is-mark" : ""}" src="${escapeHtml(p.mark || p.logo)}" alt="" aria-hidden="true">
          <img class="pm-logo" src="${escapeHtml(p.logo)}" alt="Logo ${escapeHtml(p.ten)}" width="88" height="88">
          <div class="pm-card-text">
            <span class="pm-kicker">Tài khoản</span>
            <h2 class="pm-name">${escapeHtml(p.ten)}</h2>
            <div class="pm-card-meta">${pmStatus(p)}${isFinite(min) ? `<span class="pm-from">Từ <b>${fmtPrice(min)}</b></span>` : ""}</div>
          </div>
        </a>`;
      }).join("")}</div>`;
  }

  function pagePremiumDetail(p) {
    document.title = "Tài khoản " + p.ten + " | Đảo Hóng Hớt";
    const li = (arr) => (arr || []).map((x) => `<li>${escapeHtml(x)}</li>`).join("");
    const feats = (p.tinhnang || []);
    const featHtml = feats.length && typeof feats[0] === "object"
      ? `<div class="pm-tiers">${feats.map((t) => `
          <div class="pm-tier"><h3>${escapeHtml(t.ten)}</h3><ul class="pm-checks">${li(t.ds)}</ul>
          ${t.ghichu ? `<p class="pm-note">${escapeHtml(t.ghichu)}</p>` : ""}</div>`).join("")}</div>`
      : `<ul class="pm-checks">${li(feats)}</ul>`;
    const boxes = [["Bảo hành", p.baohanh], ["Lưu ý", p.luuy], ["Hỗ trợ riêng", p.hotro]]
      .filter(([, a]) => a && a.length)
      .map(([h, a]) => `<div class="pm-box"><h3>${h}</h3><ul>${li(a)}</ul></div>`).join("");
    const zalo = (typeof LIEN_HE_MUA !== "undefined" && LIEN_HE_MUA.zalo) || CONTACT_LINK;
    const tele = (typeof LIEN_HE_MUA !== "undefined" && LIEN_HE_MUA.tele) || CONTACT_LINK;

    app.innerHTML = `
      <a class="pm-back" href="${hrefFor("tai-khoan-premium")}" data-route="tai-khoan-premium">← Tất cả tài khoản</a>
      <article class="pm-detail" style="${pmVars(p)}">
        <img class="pm-watermark${p.mark ? " is-mark" : ""}" src="${escapeHtml(p.mark || p.logo)}" alt="" aria-hidden="true">
        <header class="pm-hero">
          <img class="pm-logo" src="${escapeHtml(p.logo)}" alt="" width="88" height="88">
          <div>
            <span class="pm-kicker">Tài khoản</span>
            <h1 class="pm-name">${escapeHtml(p.ten)}</h1>
            ${pmStatus(p)}
          </div>
        </header>
        <section class="pm-section"><h2>Tính năng</h2>${featHtml}</section>
        <section class="pm-section"><h2>Các gói</h2>
          <div class="pm-plans">${(p.goi || []).map((g) => `
            <div class="pm-plan">
              <div><h3>${escapeHtml(g.ten)}</h3>${g.mota ? `<p>${escapeHtml(g.mota)}</p>` : ""}</div>
              <span class="pm-price">${escapeHtml(g.gia)}</span>
            </div>`).join("")}</div>
        </section>
        ${boxes ? `<div class="pm-boxes">${boxes}</div>` : ""}
        <div class="pm-cta">
          <p class="pm-cta-title">${escapeHtml(p.nutmua || "Nhắn tin cho trưởng nhóm để đặt mua")}${p.conhang ? "" : " (đang hết hàng, nhắn để đặt trước)"}</p>
          <div class="pm-cta-btns">
            <a class="pm-btn" href="${escapeHtml(zalo)}" target="_blank" rel="noopener"><img src="img/premium/zalo.png" alt="" width="26" height="26"> Nhắn qua Zalo</a>
            <a class="pm-btn" href="${escapeHtml(tele)}" target="_blank" rel="noopener"><img src="img/premium/telegram.png" alt="" width="26" height="26"> Nhắn qua Telegram</a>
          </div>
        </div>
      </article>`;
  }

  function page404() {
    document.title = "Không tìm thấy | Đảo Hóng Hớt";
    app.innerHTML = `
      <div class="static-page center">
        <h1>Ơ, trang này không có 🤔</h1>
        <p class="muted">Có thể link bị sai hoặc chuyên mục đã đổi tên.</p>
        <a class="btn" href="${hrefFor("")}" data-route="">Về trang chủ</a>
      </div>`;
  }

  /* ---------- Điều hướng ---------- */
  function render() {
    const route = currentRoute();
    const q = getQuery().trim();
    const input = $("#searchInput");
    if (document.activeElement !== input) input.value = q;

    if (q && (route === "" || route === "tim-kiem")) pageSearch(q);
    else if (route === "") pageHome();
    else if (catMap[route]) pageCategory(catMap[route]);
    else if (route === "huong-dan") pageStatic("huong-dan", "Hướng dẫn");
    else if (route === "hoi-dap") pageStatic("hoi-dap", "Câu hỏi thường gặp");
    else if (route === "tai-khoan-premium") pagePremium();
    else if (route.startsWith("tai-khoan-premium/") && pmMap[route.slice(18)]) pagePremiumDetail(pmMap[route.slice(18)]);
    else page404();

    // Đánh dấu chuyên mục đang mở
    document.querySelectorAll("[data-route]").forEach((a) => {
      a.classList.toggle("active", a.dataset.route === route && !(q && route === ""));
    });
  }

  function go(route, query) {
    let url;
    if (HASH_MODE) {
      url = location.pathname + (query ? "?q=" + encodeURIComponent(query) : "") + "#/" + route;
    } else {
      url = "/" + route + (query ? "?q=" + encodeURIComponent(query) : "");
    }
    history.pushState(null, "", url);
    render();
    window.scrollTo({ top: 0 });
  }

  // Bấm link nội bộ -> chuyển trang không tải lại (popup không bật lại)
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-route]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    closeSupport();
    closeCats();
    go(a.dataset.route);
  });
  window.addEventListener("popstate", render);
  window.addEventListener("hashchange", () => HASH_MODE && render());

  /* ---------- Tìm kiếm (gõ tới đâu lọc tới đó) ---------- */
  let typingTimer;
  $("#searchInput").addEventListener("input", (e) => {
    clearTimeout(typingTimer);
    const q = e.target.value.trim();
    typingTimer = setTimeout(() => {
      const url = q ? "?q=" + encodeURIComponent(q) : "";
      const base = HASH_MODE ? location.pathname + url + "#/" : "/" + url;
      history.replaceState(null, "", base);
      render();
    }, 200);
  });
  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#searchInput").value.trim();
    go("", q);
    $("#searchInput").blur();
  });

  /* ---------- Thanh chuyên mục, drawer, footer ---------- */
  const navLinks = (cls) =>
    `<a class="${cls}" href="${hrefFor("")}" data-route="">Trang chủ</a>` +
    CATEGORIES.map((c) => `<a class="${cls}" style="--accent:${c.mau}" href="${hrefFor(c.slug)}" data-route="${c.slug}">${escapeHtml(c.ten)}</a>`).join("");

  $("#catBar").innerHTML = navLinks("drawer-link");
  $("#menuCats").innerHTML = navLinks("menu-cat");
  $("#footerCats").innerHTML = CATEGORIES.map((c) => `<li><a href="${hrefFor(c.slug)}" data-route="${c.slug}">${escapeHtml(c.ten)}</a></li>`).join("");
  $("#footerSocials").innerHTML = SOCIALS.map((s) => `<li><a href="${escapeHtml(s.link)}" target="_blank" rel="noopener">${escapeHtml(s.ten)} ↗</a></li>`).join("");
  $("#year").textContent = new Date().getFullYear();
  $("#contactLink").href = CONTACT_LINK;
  // Sửa href của các link nội bộ viết sẵn trong HTML cho đúng chế độ
  document.querySelectorAll("a[data-route]").forEach((a) => (a.href = hrefFor(a.dataset.route)));


  // Tiêu đề "Tin tức" -> xổ / thu danh sách chuyên mục
  const catToggle = $("#catToggle"), catPanel = $("#catPanel");
  function closeCats() { catPanel.hidden = true; catToggle.setAttribute("aria-expanded", "false"); }
  catToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    catPanel.hidden = !catPanel.hidden;
    catToggle.setAttribute("aria-expanded", String(!catPanel.hidden));
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".cat-wrap")) closeCats(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !catPanel.hidden) { closeCats(); catToggle.focus(); } });

  // Trong menu ☰: bấm "Tin tức" / "Hỗ trợ" để xổ / thu mục con
  document.querySelectorAll("button.menu-group").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const sub = document.getElementById(btn.getAttribute("aria-controls"));
      sub.hidden = !sub.hidden;
      btn.setAttribute("aria-expanded", String(!sub.hidden));
    });
  });

  const supportBtn = $("#supportBtn"), supportMenu = $("#supportMenu");
  function closeSupport() { supportMenu.hidden = true; supportBtn.setAttribute("aria-expanded", "false"); }
  supportBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    supportMenu.hidden = !supportMenu.hidden;
    supportBtn.setAttribute("aria-expanded", String(!supportMenu.hidden));
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".support")) closeSupport(); });

  /* ---------- Popup nhóm + nội quy (hiện mỗi lần mở trang) ---------- */
  const groupModal = $("#groupModal"), rulesModal = $("#rulesModal");
  let chosen = null;

  $("#groupList").innerHTML = GROUPS.map((g, i) => `
    <div class="group-item">
      <div><h3>${escapeHtml(g.ten)}</h3><p>${escapeHtml(g.mota)}</p></div>
      <button class="btn btn-sm" data-group="${i}">Tham gia</button>
    </div>`).join("");

  function openModal(m) { m.hidden = false; document.body.classList.add("no-scroll"); }
  function closeModal(m) { m.hidden = true; if (groupModal.hidden && rulesModal.hidden) document.body.classList.remove("no-scroll"); }

  groupModal.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-group]");
    if (btn) { chosen = GROUPS[+btn.dataset.group]; closeModal(groupModal); openModal(rulesModal); return; }
    if (e.target.closest("[data-close-modal]") || e.target === groupModal) closeModal(groupModal);
  });
  $("#rulesBack").addEventListener("click", () => { closeModal(rulesModal); openModal(groupModal); });
  $("#rulesAgree").addEventListener("click", () => {
    if (chosen && chosen.link) window.open(chosen.link, "_blank", "noopener,noreferrer");
    chosen = null;
    closeModal(rulesModal);
  });
  rulesModal.addEventListener("click", (e) => { if (e.target === rulesModal) { closeModal(rulesModal); openModal(groupModal); } });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!rulesModal.hidden) { closeModal(rulesModal); openModal(groupModal); }
    else if (!groupModal.hidden) closeModal(groupModal);
  });

  /* ---------- Khởi động ---------- */
  render();
  openModal(groupModal);
})();
