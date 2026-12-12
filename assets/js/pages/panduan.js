/* ==========================================================================
   Palopo GreenMap: Panduan Budidaya Page Logic
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;
    const Icons = window.GreenMapIcons;

    UI.renderShell("panduan");

    const listView = document.getElementById("panduan-list-view");
    const detailView = document.getElementById("panduan-detail-view");
    const detailContent = document.getElementById("panduan-detail-content");
    const backBtn = document.getElementById("panduan-back-btn");
    const grid = document.getElementById("panduan-grid");
    const tabsEl = document.getElementById("panduan-category-tabs");
    const searchEl = document.getElementById("panduan-search");

    backBtn.innerHTML = `${Icons.icon("arrow-left", 16)}<span>Kembali ke Daftar Panduan</span>`;

    let selectedCategory = "";

    function renderTabs(guides) {
      const categories = Array.from(new Set(guides.map((g) => g.kategori)));
      const allTabs = [""].concat(categories);
      tabsEl.innerHTML = allTabs
        .map((cat) => {
          const active = selectedCategory === cat;
          const label = cat || "Semua Topik";
          return `<button type="button" role="tab" aria-selected="${active}" class="${
            active ? "btn-gm-primary btn-gm-sm" : "btn-gm-ghost btn-gm-sm"
          }" data-cat="${UI.escapeHtml(cat)}">${UI.escapeHtml(label)}</button>`;
        })
        .join("");

      tabsEl.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", function () {
          selectedCategory = btn.getAttribute("data-cat") || "";
          renderList();
        });
      });
    }

    function renderList() {
      const guides = Store.getGuides();
      renderTabs(guides);
      const q = searchEl.value.trim().toLowerCase();

      const filtered = guides.filter((g) => {
        const matchCat = !selectedCategory || g.kategori === selectedCategory;
        const matchQ =
          !q ||
          g.judul.toLowerCase().includes(q) ||
          g.ringkasan.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="gm-state-box">
              <h2 class="h5 fw-bold mb-2">Panduan tidak ditemukan</h2>
              <p class="small mb-0" style="color: var(--gm-muted);">Belum ada artikel yang sesuai dengan kata kunci tersebut.</p>
            </div>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (g) => `
        <div class="col-md-6">
          <article class="gm-card gm-card-hover h-100 overflow-hidden d-flex flex-column">
            <img src="${UI.escapeHtml(g.url_foto)}" alt="${UI.escapeHtml(g.judul)}" width="800" height="450" class="gm-thumb-16x9" loading="lazy">
            <div class="p-4 d-flex flex-column flex-grow-1">
              <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                <span class="gm-badge gm-badge-kwt">${UI.escapeHtml(g.kategori)}</span>
                <span class="small" style="color: var(--gm-muted);">${UI.escapeHtml(g.waktu_baca)}</span>
              </div>
              <h2 class="h5 fw-bold mb-2">${UI.escapeHtml(g.judul)}</h2>
              <p class="small mb-3" style="color: var(--gm-muted);">${UI.escapeHtml(g.ringkasan)}</p>
              <div class="mt-auto">
                <a href="panduan.html?id=${encodeURIComponent(g.id_panduan)}" class="btn-gm-secondary btn-gm-sm" data-read-id="${UI.escapeHtml(g.id_panduan)}">Baca Panduan Lengkap</a>
              </div>
            </div>
          </article>
        </div>
      `
        )
        .join("");

      grid.querySelectorAll("img").forEach(UI.attachImgFallback);
      grid.querySelectorAll("[data-read-id]").forEach((link) => {
        link.addEventListener("click", function (e) {
          e.preventDefault();
          const id = link.getAttribute("data-read-id");
          window.history.pushState({}, "", `panduan.html?id=${encodeURIComponent(id)}`);
          openDetail(id);
        });
      });
    }

    function openDetail(id) {
      const guide = Store.getGuideById(id);
      listView.classList.add("d-none");
      detailView.classList.remove("d-none");

      if (!guide) {
        detailContent.innerHTML = `
          <div class="gm-state-box">
            <h2 class="h4 fw-bold mb-2">Artikel panduan tidak ditemukan</h2>
            <p class="small mb-3" style="color: var(--gm-muted);">Panduan yang diminta mungkin telah dihapus oleh Admin.</p>
          </div>
        `;
        return;
      }

      const paragraphs = (guide.konten_paragraf || [])
        .map((p) => `<p>${UI.escapeHtml(p)}</p>`)
        .join("");
      const steps = (guide.langkah_praktis || []).length
        ? `<div class="gm-panel-pale p-4 mt-4">
            <h3 class="h5 fw-bold mt-0 mb-2">Ringkasan Langkah Praktis</h3>
            <ol class="mb-0 ps-3 d-flex flex-column gap-2">
              ${guide.langkah_praktis.map((s) => `<li>${UI.escapeHtml(s)}</li>`).join("")}
            </ol>
          </div>`
        : "";

      detailContent.innerHTML = `
        <div class="gm-card overflow-hidden">
          <img src="${UI.escapeHtml(guide.url_foto)}" alt="${UI.escapeHtml(guide.judul)}" width="1200" height="675" class="gm-thumb-16x9">
          <div class="p-4 p-md-5 gm-article-body">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
              <span class="gm-badge gm-badge-kwt">${UI.escapeHtml(guide.kategori)}</span>
              <span class="small" style="color: var(--gm-muted);">${UI.escapeHtml(guide.waktu_baca)} | Diperbarui ${UI.escapeHtml(guide.tanggal_update)}</span>
            </div>
            <h2 class="h2 fw-bold mb-3">${UI.escapeHtml(guide.judul)}</h2>
            <p class="lead mb-4" style="color: var(--gm-muted); font-size: 1.0625rem;">${UI.escapeHtml(guide.ringkasan)}</p>
            ${paragraphs}
            ${steps}
            <div class="mt-4 pt-4 border-top d-flex flex-wrap gap-2" style="border-color: var(--gm-border) !important;">
              <a href="katalog.html" class="btn-gm-primary btn-gm-sm">Cari Bibit & Nutrisi di Katalog</a>
              <a href="peta.html" class="btn-gm-secondary btn-gm-sm">Lihat Kebun & Kios di Peta</a>
            </div>
          </div>
        </div>
      `;
      UI.attachImgFallback(detailContent.querySelector("img"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function showList() {
      detailView.classList.add("d-none");
      listView.classList.remove("d-none");
      renderList();
    }

    backBtn.addEventListener("click", function () {
      window.history.pushState({}, "", "panduan.html");
      showList();
    });

    window.addEventListener("popstate", function () {
      const id = new URLSearchParams(window.location.search).get("id");
      if (id) openDetail(id);
      else showList();
    });

    searchEl.addEventListener("input", renderList);

    const initialId = new URLSearchParams(window.location.search).get("id");
    if (initialId) {
      openDetail(initialId);
    } else {
      showList();
    }
  });
})();
