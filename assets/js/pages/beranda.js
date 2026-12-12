/* ==========================================================================
   Palopo GreenMap: Beranda Page Logic
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;
    const Icons = window.GreenMapIcons;

    UI.renderShell("beranda");

    const heroMapIcon = document.getElementById("hero-map-icon");
    const heroAddIcon = document.getElementById("hero-add-icon");
    if (heroMapIcon) heroMapIcon.innerHTML = Icons.icon("map-pin", 18);
    if (heroAddIcon) heroAddIcon.innerHTML = Icons.icon("plus", 18);

    const locations = Store.getPublicLocations();
    const catalog = Store.getPublicCatalog();
    const guides = Store.getGuides();

    // Summary counters computed directly from centralized store
    document.getElementById("stat-total-lokasi").textContent = locations.length;
    document.getElementById("stat-total-kwt").textContent = locations.filter(
      (l) => l.kategori_objek === "KWT/Komunitas"
    ).length;
    document.getElementById("stat-total-hidro").textContent = locations.filter(
      (l) => l.kategori_objek === "Instalasi Hidroponik"
    ).length;
    document.getElementById("stat-total-katalog").textContent = catalog.length;

    // 4 Agricultural Categories
    const categoryDescriptions = {
      "Kebun Warga": "Pekarangan rumah tangga yang menanam sayur, bumbu dapur, atau tanaman toga.",
      "KWT/Komunitas": "Kebun kelompok wanita tani atau komunitas berkebun lingkungan RT/kelurahan.",
      "Instalasi Hidroponik": "Budidaya sayur daun dengan pipa NFT, rakit apung, atau sistem sumbu.",
      "Kios Sarana Tani": "Penyedia benih, bibit, polybag, kompos, dan nutrisi hidroponik lokal."
    };

    const categoryStyles = {
      "Kebun Warga": "background:#E7F2EA; color:#1B4B2A;",
      "KWT/Komunitas": "background:#ECF4E3; color:#2E561D;",
      "Instalasi Hidroponik": "background:#E6F3F6; color:#164F5C;",
      "Kios Sarana Tani": "background:#FBF1E1; color:#774709;"
    };

    const catGrid = document.getElementById("beranda-category-grid");
    if (catGrid) {
      catGrid.innerHTML = Store.KATEGORI_OBJEK.map((kat) => {
        const count = locations.filter((l) => l.kategori_objek === kat).length;
        const ic = Icons.icon(Icons.categoryIconName(kat), 22);
        return `
          <div class="col-sm-6 col-lg-3">
            <a href="peta.html?kategori=${encodeURIComponent(kat)}" class="gm-cat-tile">
              <div>
                <div class="gm-cat-icon-box" style="${categoryStyles[kat]}">${ic}</div>
                <h3 class="h5 fw-semibold mb-2">${UI.escapeHtml(kat)}</h3>
                <p class="small mb-3" style="color: var(--gm-muted);">${UI.escapeHtml(categoryDescriptions[kat])}</p>
              </div>
              <div class="d-flex justify-content-between align-items-center pt-2 border-top" style="border-color: var(--gm-border) !important;">
                <span class="small fw-semibold" style="color: var(--gm-primary);">${count} titik contoh</span>
                <span class="small fw-semibold" style="color: var(--gm-deep-forest);">Filter peta</span>
              </div>
            </a>
          </div>
        `;
      }).join("");
    }

    // Catalog Snippet (3 items)
    const catList = document.getElementById("beranda-catalog-list");
    if (catList) {
      const topCatalog = catalog.slice(0, 4);
      if (!topCatalog.length) {
        catList.innerHTML = `<div class="col-12"><div class="gm-state-box">Belum ada item katalog yang disetujui.</div></div>`;
      } else {
        catList.innerHTML = topCatalog
          .map(
            (item) => `
          <div class="col-sm-6">
            <article class="gm-card gm-card-hover h-100 overflow-hidden d-flex flex-column">
              <img src="${UI.escapeHtml(item.url_foto)}" alt="${UI.escapeHtml(item.nama_item)}" width="640" height="480" class="gm-thumb-4x3" loading="lazy">
              <div class="p-3 d-flex flex-column flex-grow-1">
                <div class="d-flex flex-wrap gap-1 mb-2">
                  <span class="gm-badge gm-badge-kebun">${UI.escapeHtml(item.kategori_katalog)}</span>
                  ${UI.renderStatusBadge(item.ketersediaan)}
                </div>
                <h3 class="h6 fw-semibold mb-1">${UI.escapeHtml(item.nama_item)}</h3>
                <p class="small mb-2" style="color: var(--gm-muted);">
                  ${UI.escapeHtml(item.nama_penyedia)} (${UI.escapeHtml(item.kecamatan)})
                </p>
                <div class="mt-auto pt-2">
                  <a href="katalog.html?q=${encodeURIComponent(item.nama_item)}" class="btn-gm-ghost btn-gm-sm w-100">Lihat di Katalog</a>
                </div>
              </div>
            </article>
          </div>
        `
          )
          .join("");
        catList.querySelectorAll("img").forEach(UI.attachImgFallback);
      }
    }

    // Cultivation Guides Snippet (3 items)
    const guideList = document.getElementById("beranda-guide-list");
    if (guideList) {
      guideList.innerHTML = guides
        .slice(0, 3)
        .map(
          (g) => `
          <article class="gm-card gm-card-hover p-3 d-flex gap-3 align-items-start">
            <img src="${UI.escapeHtml(g.url_foto)}" alt="${UI.escapeHtml(g.judul)}" width="120" height="90" style="width:96px; height:76px; object-fit:cover; border-radius:8px; flex-shrink:0;" loading="lazy">
            <div class="flex-grow-1">
              <span class="gm-badge gm-badge-kwt mb-1">${UI.escapeHtml(g.kategori)}</span>
              <h3 class="h6 fw-semibold mb-1">
                <a href="panduan.html?id=${encodeURIComponent(g.id_panduan)}" class="text-decoration-none" style="color: var(--gm-deep-forest);">
                  ${UI.escapeHtml(g.judul)}
                </a>
              </h3>
              <p class="small mb-0" style="color: var(--gm-muted);">${UI.escapeHtml(g.waktu_baca)}</p>
            </div>
          </article>
        `
        )
        .join("");
      guideList.querySelectorAll("img").forEach(UI.attachImgFallback);
    }

    // Preview Leaflet Map
    const mapContainer = document.getElementById("beranda-preview-map");
    const fallbackEl = document.getElementById("beranda-map-fallback");
    if (mapContainer && typeof window.L !== "undefined") {
      try {
        const previewMap = L.map("beranda-preview-map", {
          scrollWheelZoom: false
        }).setView([Store.PALOPO_CENTER.lat, Store.PALOPO_CENTER.lng], 12);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(previewMap);

        locations.forEach((loc) => {
          const iconHtml = `<div class="gm-pin ${UI.pinClass(loc.kategori_objek)}">${Icons.icon(
            Icons.categoryIconName(loc.kategori_objek),
            16
          )}</div>`;
          const markerIcon = L.divIcon({
            html: iconHtml,
            className: "gm-pin-wrap",
            iconSize: [34, 34],
            iconAnchor: [17, 34],
            popupAnchor: [0, -30]
          });
          L.marker([loc.latitude, loc.longitude], { icon: markerIcon })
            .addTo(previewMap)
            .bindPopup(
              `<div class="gm-popup-body">
                <div class="mb-1">${UI.renderCategoryBadge(loc.kategori_objek)}</div>
                <strong class="d-block mb-1">${UI.escapeHtml(loc.nama_lokasi_pengelola)}</strong>
                <div class="small mb-2" style="color:var(--gm-muted);">Kec. ${UI.escapeHtml(loc.kecamatan)}</div>
                <a href="detail-kebun.html?id=${encodeURIComponent(loc.id_kebun)}" class="btn-gm-primary btn-gm-sm w-100">Lihat Detail</a>
              </div>`
            );
        });
      } catch (err) {
        if (fallbackEl) fallbackEl.classList.remove("d-none");
      }
    } else if (fallbackEl) {
      fallbackEl.classList.remove("d-none");
    }
  });
})();
