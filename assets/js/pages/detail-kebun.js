/* ==========================================================================
   Palopo GreenMap: Detail Kebun Page Logic
   Reads directly from centralized GreenMapStore using ?id=...
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;
    const Icons = window.GreenMapIcons;

    UI.renderShell("peta");

    const backBtn = document.getElementById("back-to-map-btn");
    backBtn.innerHTML = `${Icons.icon("arrow-left", 16)}<span>Kembali ke Peta Persebaran</span>`;

    const container = document.getElementById("detail-kebun-container");
    const id = new URLSearchParams(window.location.search).get("id");
    const loc = id ? Store.getLocationById(id) : null;
    const currentUser = Store.getCurrentUser();

    const canViewUnapproved =
      loc &&
      (loc.status_verifikasi === "Disetujui" ||
        (currentUser && (currentUser.role === "admin" || currentUser.id_user === loc.submitted_by)));

    if (!loc || !canViewUnapproved) {
      container.innerHTML = `
        <div class="gm-state-box">
          <h1 class="h4 fw-bold mb-2">Informasi Kebun Tidak Tersedia</h1>
          <p class="small mb-3" style="color: var(--gm-muted);">
            Lokasi tidak ditemukan atau belum memperoleh persetujuan Admin untuk dipublikasikan.
          </p>
          <a href="peta.html" class="btn-gm-primary btn-gm-sm">Kembali ke Peta Persebaran</a>
        </div>
      `;
      return;
    }

    document.title = `${loc.nama_lokasi_pengelola} | Palopo GreenMap`;

    const valOrFallback = (v) => (v !== undefined && v !== null && String(v).trim() !== "" ? UI.escapeHtml(v) : "Belum tersedia");
    const luasText = loc.estimasi_luas_m2 > 0 ? `${Number(loc.estimasi_luas_m2).toLocaleString("id-ID")} m²` : "Belum tersedia";
    const waUrl =
      loc.izin_publikasi_wa && loc.nomor_wa
        ? UI.buildWhatsAppUrl(loc.nomor_wa, `Halo, saya melihat profil "${loc.nama_lokasi_pengelola}" di Palopo GreenMap.`)
        : "";

    const linkedItems = Store.getPublicCatalog().filter((c) => c.id_kebun === loc.id_kebun);
    const linkedCatalogHtml = linkedItems.length
      ? `<div class="gm-card p-4 mt-4">
          <h2 class="h5 fw-bold mb-3">Bibit & Hasil Panen dari Lokasi Ini</h2>
          <div class="row g-3">
            ${linkedItems
              .map(
                (item) => `
              <div class="col-md-6">
                <div class="p-3 border rounded-3 d-flex justify-content-between align-items-start gap-2" style="border-color: var(--gm-border) !important;">
                  <div>
                    <div class="fw-semibold small">${UI.escapeHtml(item.nama_item)}</div>
                    <div class="small" style="color: var(--gm-muted);">${UI.escapeHtml(item.kategori_katalog)}</div>
                  </div>
                  ${UI.renderStatusBadge(item.ketersediaan)}
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>`
      : "";

    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-7">
          <div class="gm-card overflow-hidden mb-4">
            <img src="${UI.escapeHtml(loc.url_foto_lokasi)}" alt="${UI.escapeHtml(loc.nama_lokasi_pengelola)}" width="960" height="540" class="gm-thumb-16x9">
            <div class="p-4">
              <div class="d-flex flex-wrap gap-2 align-items-center mb-3">
                ${UI.renderCategoryBadge(loc.kategori_objek)}
                ${UI.renderStatusBadge(loc.status_verifikasi)}
                <span class="gm-badge gm-badge-dummy">ID: ${UI.escapeHtml(loc.id_kebun)}</span>
              </div>
              <h1 class="h2 fw-bold mb-2">${UI.escapeHtml(loc.nama_lokasi_pengelola)}</h1>
              <p class="small fw-medium mb-3" style="color: var(--gm-primary);">
                Kecamatan ${UI.escapeHtml(loc.kecamatan)}, Kota Palopo
              </p>
              <p class="mb-0" style="color: var(--gm-charcoal);">
                ${valOrFallback(loc.deskripsi)}
              </p>
            </div>
          </div>

          <div class="gm-card p-4">
            <h2 class="h5 fw-bold mb-3">Atribut Budidaya & Potensi</h2>
            <div class="row g-3">
              <div class="col-sm-6">
                <div class="p-3 gm-panel-sage">
                  <div class="small" style="color: var(--gm-muted);">Metode Budidaya</div>
                  <div class="fw-semibold mt-1">${valOrFallback(loc.metode_budidaya)}</div>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="p-3 gm-panel-sage">
                  <div class="small" style="color: var(--gm-muted);">Estimasi Luas Lahan</div>
                  <div class="fw-semibold mt-1">${luasText}</div>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="p-3 gm-panel-sage">
                  <div class="small" style="color: var(--gm-muted);">Status Panen</div>
                  <div class="fw-semibold mt-1">${valOrFallback(loc.status_panen)}</div>
                </div>
              </div>
              <div class="col-sm-6">
                <div class="p-3 gm-panel-sage">
                  <div class="small" style="color: var(--gm-muted);">Komoditas Utama</div>
                  <div class="fw-semibold mt-1">${valOrFallback(loc.komoditas_utama)}</div>
                </div>
              </div>
            </div>
          </div>

          ${linkedCatalogHtml}
        </div>

        <div class="col-lg-5">
          <div class="gm-card p-4 mb-4">
            <h2 class="h5 fw-bold mb-2">Peta Mini & Koordinat</h2>
            <p class="small mb-3" style="color: var(--gm-muted);">
              Koordinat: <code>${Number(loc.latitude).toFixed(5)}, ${Number(loc.longitude).toFixed(5)}</code>
            </p>
            <div id="detail-mini-map" class="gm-mini-map mb-3" aria-label="Peta mini posisi lokasi"></div>
            <div class="d-grid gap-2">
              <a href="peta.html?routeTo=${encodeURIComponent(loc.id_kebun)}" class="btn-gm-primary">
                ${Icons.icon("route", 17)}<span>Petunjuk Rute di Peta (OSRM)</span>
              </a>
              <a href="peta.html?focus=${encodeURIComponent(loc.id_kebun)}" class="btn-gm-secondary">
                ${Icons.icon("map-pin", 17)}<span>Tampilkan di Peta Utama</span>
              </a>
            </div>
          </div>

          <div class="gm-card p-4">
            <h2 class="h5 fw-bold mb-2">Kontak Pengelola</h2>
            ${
              waUrl
                ? `<p class="small mb-3" style="color: var(--gm-muted);">Pemilik mengizinkan publikasi nomor WhatsApp untuk keperluan informasi bibit atau hasil panen.</p>
                   <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-gm-whatsapp w-100">
                     ${Icons.icon("whatsapp", 18)}<span>Hubungi via WhatsApp</span>
                   </a>`
                : `<p class="small mb-0" style="color: var(--gm-muted);">Kontak WhatsApp tidak dipublikasikan sesuai pengaturan privasi pemilik lokasi.</p>`
            }
          </div>
        </div>
      </div>
    `;

    UI.attachImgFallback(container.querySelector("img"));

    // Mini Map Initialization
    if (typeof window.L !== "undefined" && Number.isFinite(loc.latitude) && Number.isFinite(loc.longitude)) {
      const miniMap = L.map("detail-mini-map", {
        scrollWheelZoom: false
      }).setView([loc.latitude, loc.longitude], 15);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
      }).addTo(miniMap);

      const markerIcon = L.divIcon({
        html: `<div class="gm-pin ${UI.pinClass(loc.kategori_objek)}">${Icons.icon(
          Icons.categoryIconName(loc.kategori_objek),
          16
        )}</div>`,
        className: "gm-pin-wrap",
        iconSize: [34, 34],
        iconAnchor: [17, 34]
      });

      L.marker([loc.latitude, loc.longitude], { icon: markerIcon }).addTo(miniMap);
    }
  });
})();
