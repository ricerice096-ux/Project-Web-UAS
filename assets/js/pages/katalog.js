/* ==========================================================================
   Palopo GreenMap: Katalog Pertanian Page Logic
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;
    const Icons = window.GreenMapIcons;

    UI.renderShell("katalog");

    const searchInput = document.getElementById("kat-search");
    const katSelect = document.getElementById("kat-kategori");
    const kecSelect = document.getElementById("kat-kecamatan");
    const statusSelect = document.getElementById("kat-status");
    const resetBtn = document.getElementById("kat-reset");
    const grid = document.getElementById("katalog-grid");
    const countEl = document.getElementById("kat-result-count");

    // Populate filter dropdowns
    Store.KATALOG_KATEGORI.forEach((k) => {
      katSelect.insertAdjacentHTML("beforeend", `<option value="${UI.escapeHtml(k)}">${UI.escapeHtml(k)}</option>`);
    });
    Store.KECAMATAN_LIST.forEach((kec) => {
      kecSelect.insertAdjacentHTML("beforeend", `<option value="${UI.escapeHtml(kec)}">${UI.escapeHtml(kec)}</option>`);
    });
    Store.KETERSEDIAAN_LIST.forEach((st) => {
      statusSelect.insertAdjacentHTML("beforeend", `<option value="${UI.escapeHtml(st)}">${UI.escapeHtml(st)}</option>`);
    });

    // Check URL query param
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) {
      searchInput.value = params.get("q");
    }
    if (params.get("kategori")) {
      katSelect.value = params.get("kategori");
    }

    function renderCatalog() {
      const items = Store.getPublicCatalog();
      const q = searchInput.value.trim().toLowerCase();
      const kat = katSelect.value;
      const kec = kecSelect.value;
      const st = statusSelect.value;

      const filtered = items.filter((item) => {
        const matchQ =
          !q ||
          item.nama_item.toLowerCase().includes(q) ||
          item.nama_penyedia.toLowerCase().includes(q) ||
          (item.satuan_catatan || "").toLowerCase().includes(q);
        const matchKat = !kat || item.kategori_katalog === kat;
        const matchKec = !kec || item.kecamatan === kec;
        const matchSt = !st || item.ketersediaan === st;
        return matchQ && matchKat && matchKec && matchSt;
      });

      countEl.textContent = `Menampilkan ${filtered.length} dari ${items.length} item katalog disetujui`;

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="gm-state-box">
              <h2 class="h5 fw-bold mb-2">Tidak ada item katalog yang cocok</h2>
              <p class="small mb-3" style="color: var(--gm-muted);">
                Coba ubah kata kunci pencarian atau atur ulang filter kategori dan kecamatan.
              </p>
              <button type="button" id="empty-reset-btn" class="btn-gm-secondary btn-gm-sm">Atur Ulang Filter</button>
            </div>
          </div>
        `;
        const emptyBtn = document.getElementById("empty-reset-btn");
        if (emptyBtn) {
          emptyBtn.addEventListener("click", resetFilters);
        }
        return;
      }

      grid.innerHTML = filtered
        .map((item) => {
          const waUrl =
            item.izin_publikasi_wa && item.nomor_wa
              ? UI.buildWhatsAppUrl(
                  item.nomor_wa,
                  `Halo, saya melihat "${item.nama_item}" di katalog Palopo GreenMap. Apakah saat ini masih tersedia?`
                )
              : "";
          const kebunLink = item.id_kebun
            ? `<a href="detail-kebun.html?id=${encodeURIComponent(item.id_kebun)}" class="btn-gm-ghost btn-gm-sm flex-grow-1">Lokasi Penyedia</a>`
            : "";

          return `
            <div class="col-sm-6 col-lg-4">
              <article class="gm-card gm-card-hover h-100 overflow-hidden d-flex flex-column">
                <img src="${UI.escapeHtml(item.url_foto)}" alt="${UI.escapeHtml(item.nama_item)}" width="640" height="480" class="gm-thumb-4x3" loading="lazy">
                <div class="p-3 p-md-4 d-flex flex-column flex-grow-1">
                  <div class="d-flex flex-wrap justify-content-between align-items-center gap-1 mb-2">
                    <span class="gm-badge gm-badge-kebun">${UI.escapeHtml(item.kategori_katalog)}</span>
                    ${UI.renderStatusBadge(item.ketersediaan)}
                  </div>
                  <h2 class="h5 fw-semibold mb-1">${UI.escapeHtml(item.nama_item)}</h2>
                  <p class="small mb-2" style="color: var(--gm-muted);">
                    ${UI.escapeHtml(item.satuan_catatan || "Keterangan ketersediaan belum diisi")}
                  </p>
                  <div class="small mb-3 pt-2 border-top" style="border-color: var(--gm-border) !important; color: var(--gm-charcoal);">
                    <div><strong>Penyedia:</strong> ${UI.escapeHtml(item.nama_penyedia)}</div>
                    <div><strong>Wilayah:</strong> Kec. ${UI.escapeHtml(item.kecamatan)}</div>
                  </div>
                  <div class="mt-auto d-flex flex-wrap gap-2">
                    ${kebunLink}
                    ${
                      waUrl
                        ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-gm-whatsapp btn-gm-sm flex-grow-1">${Icons.icon("whatsapp", 15)}<span>Hubungi WA</span></a>`
                        : `<span class="small align-self-center" style="color: var(--gm-muted);">Kontak WA privat</span>`
                    }
                  </div>
                </div>
              </article>
            </div>
          `;
        })
        .join("");

      grid.querySelectorAll("img").forEach(UI.attachImgFallback);
    }

    function resetFilters() {
      searchInput.value = "";
      katSelect.value = "";
      kecSelect.value = "";
      statusSelect.value = "";
      renderCatalog();
    }

    searchInput.addEventListener("input", renderCatalog);
    katSelect.addEventListener("change", renderCatalog);
    kecSelect.addEventListener("change", renderCatalog);
    statusSelect.addEventListener("change", renderCatalog);
    resetBtn.addEventListener("click", resetFilters);
    document.getElementById("katalog-filter-form").addEventListener("submit", function (e) {
      e.preventDefault();
      renderCatalog();
    });

    renderCatalog();
  });
})();
