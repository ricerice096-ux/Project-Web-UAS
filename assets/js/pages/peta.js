/* ==========================================================================
   Palopo GreenMap: Peta WebGIS Page Logic
   OpenStreetMap (base tiles) + Leaflet.js (interactive map) +
   Browser Geolocation API + OSRM (route geometry, distance & duration)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;
    const Icons = window.GreenMapIcons;

    UI.renderShell("peta");

    document.getElementById("icon-locate").innerHTML = Icons.icon("locate", 17);
    document.getElementById("icon-reset-view").innerHTML = Icons.icon("refresh", 16);

    const sidebarEl = document.getElementById("gis-sidebar-panel");
    const openDrawerBtn = document.getElementById("gis-mobile-open-drawer");
    const closeDrawerBtn = document.getElementById("gis-mobile-close-drawer");
    const searchInput = document.getElementById("gis-search-input");
    const mobileSearchInput = document.getElementById("gis-mobile-search");
    const kecSelect = document.getElementById("gis-kecamatan-select");
    const catChecksEl = document.getElementById("gis-category-checks");
    const resetBtn = document.getElementById("gis-reset-filters");
    const resultCountEl = document.getElementById("gis-result-count");
    const listEl = document.getElementById("gis-location-list");
    const selectedCardEl = document.getElementById("gis-selected-card");
    const mapErrorEl = document.getElementById("gis-map-error");
    const locateBtn = document.getElementById("btn-locate-me");

    // Populate Kecamatan Select (9 Kecamatan)
    Store.KECAMATAN_LIST.forEach((kec) => {
      kecSelect.insertAdjacentHTML("beforeend", `<option value="${UI.escapeHtml(kec)}">${UI.escapeHtml(kec)}</option>`);
    });

    // Populate Category Filter Checkboxes
    const params = new URLSearchParams(window.location.search);
    const initialKatParam = params.get("kategori") || "";

    catChecksEl.innerHTML = Store.KATEGORI_OBJEK.map((kat, idx) => {
      const checked = !initialKatParam || initialKatParam === kat ? "checked" : "";
      const id = `cat-chk-${idx}`;
      return `
        <label class="gm-chip-check" for="${id}">
          <input type="checkbox" id="${id}" value="${UI.escapeHtml(kat)}" ${checked}>
          <span>${UI.escapeHtml(kat)}</span>
        </label>
      `;
    }).join("");

    // Render Legend
    const legendColors = {
      "Kebun Warga": "var(--gm-cat-kebun)",
      "KWT/Komunitas": "var(--gm-cat-kwt)",
      "Instalasi Hidroponik": "var(--gm-cat-hidro)",
      "Kios Sarana Tani": "var(--gm-cat-kios)"
    };
    document.getElementById("gis-legend-items").innerHTML = Store.KATEGORI_OBJEK.map(
      (kat) => `
      <div class="d-flex align-items-center gap-2">
        <span style="width:18px; height:18px; border-radius:4px; background:${legendColors[kat]}; color:#fff; display:inline-flex; align-items:center; justify-content:center;">
          ${Icons.icon(Icons.categoryIconName(kat), 12)}
        </span>
        <span>${UI.escapeHtml(kat)}</span>
      </div>
    `
    ).join("");

    // Mobile Drawer Toggle
    function toggleDrawer(open) {
      if (open) {
        sidebarEl.classList.add("is-open");
        openDrawerBtn.setAttribute("aria-expanded", "true");
      } else {
        sidebarEl.classList.remove("is-open");
        openDrawerBtn.setAttribute("aria-expanded", "false");
      }
    }

    openDrawerBtn.addEventListener("click", function () {
      toggleDrawer(true);
    });
    closeDrawerBtn.addEventListener("click", function () {
      toggleDrawer(false);
    });

    // Map Initialization
    if (typeof window.L === "undefined") {
      mapErrorEl.textContent = "Peta gagal dimuat karena library Leaflet tidak tersedia. Periksa koneksi internet Anda.";
      mapErrorEl.classList.remove("d-none");
      return;
    }

    const map = L.map("gis-map", {
      zoomControl: false
    }).setView([Store.PALOPO_CENTER.lat, Store.PALOPO_CENTER.lng], 12);

    const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    let tileErrorShown = false;
    osmLayer.on("tileerror", function () {
      if (!tileErrorShown) {
        tileErrorShown = true;
        mapErrorEl.textContent = "Sebagian tile peta dasar OpenStreetMap gagal dimuat. Marker lokasi tetap dapat diakses dari daftar.";
        mapErrorEl.classList.remove("d-none");
      }
    });
    osmLayer.addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    let userPos = null; // { lat, lng, isSimulated }
    let userMarker = null;
    let userAccuracyCircle = null;
    let routeLayer = null;
    let selectedLocation = null;
    let routeInfo = null; // { status: 'idle'|'loading'|'ready'|'error', distanceKm, durationMin, message }
    const markerIndex = {};

    document.getElementById("btn-zoom-in").addEventListener("click", function () {
      map.zoomIn();
    });
    document.getElementById("btn-zoom-out").addEventListener("click", function () {
      map.zoomOut();
    });
    document.getElementById("btn-reset-view").addEventListener("click", function () {
      map.setView([Store.PALOPO_CENTER.lat, Store.PALOPO_CENTER.lng], 12);
    });

    function getActiveCategories() {
      return Array.from(catChecksEl.querySelectorAll("input:checked")).map((el) => el.value);
    }

    function filterLocations() {
      const allApproved = Store.getPublicLocations();
      const q = searchInput.value.trim().toLowerCase();
      const kec = kecSelect.value;
      const cats = getActiveCategories();

      return allApproved.filter((loc) => {
        const matchQ =
          !q ||
          loc.nama_lokasi_pengelola.toLowerCase().includes(q) ||
          loc.komoditas_utama.toLowerCase().includes(q) ||
          loc.kecamatan.toLowerCase().includes(q);
        const matchKec = !kec || loc.kecamatan === kec;
        const matchCat = cats.includes(loc.kategori_objek);
        return matchQ && matchKec && matchCat;
      });
    }

    function createCategoryIcon(kategori) {
      const html = `<div class="gm-pin ${UI.pinClass(kategori)}">${Icons.icon(
        Icons.categoryIconName(kategori),
        16
      )}</div>`;
      return L.divIcon({
        html: html,
        className: "gm-pin-wrap",
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -30]
      });
    }

    function renderSelectedCard() {
      if (!selectedLocation) {
        selectedCardEl.classList.add("d-none");
        selectedCardEl.innerHTML = "";
        return;
      }

      const loc = selectedLocation;
      let routeSectionHtml = "";
      if (routeInfo && routeInfo.status === "loading") {
        routeSectionHtml = `<div class="gm-route-banner">Menghitung rute perjalanan melalui OSRM...</div>`;
      } else if (routeInfo && routeInfo.status === "ready") {
        routeSectionHtml = `
          <div class="gm-route-banner">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <strong style="color: var(--gm-deep-forest);">Rute Ditemukan (OSRM)</strong>
              <button type="button" id="btn-clear-route" class="btn-link p-0 border-0 bg-transparent small fw-semibold" style="color: var(--gm-danger);">Hapus Rute</button>
            </div>
            <div class="d-flex gap-3 small">
              <span><strong>Jarak:</strong> ${routeInfo.distanceLabel}</span>
              <span><strong>Estimasi:</strong> ${routeInfo.durationLabel}</span>
            </div>
            ${userPos && userPos.isSimulated ? `<div class="small mt-1" style="color: var(--gm-muted);">Titik asal menggunakan posisi simulasi pusat Palopo.</div>` : ""}
          </div>
        `;
      } else if (routeInfo && routeInfo.status === "error") {
        routeSectionHtml = `
          <div class="gm-state-error mt-2 small">
            <div class="fw-semibold mb-1">Rute belum dapat ditampilkan</div>
            <div>${UI.escapeHtml(routeInfo.message)}</div>
            ${
              !userPos
                ? `<button type="button" id="btn-sim-origin" class="btn-gm-ghost btn-gm-sm mt-2 w-100">Gunakan Titik Simulasi Pusat Palopo</button>`
                : ""
            }
          </div>
        `;
      }

      selectedCardEl.classList.remove("d-none");
      selectedCardEl.innerHTML = `
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
          <div class="d-flex flex-wrap gap-1 align-items-center">
            ${UI.renderCategoryBadge(loc.kategori_objek)}
            <span class="gm-badge gm-badge-dummy">Contoh</span>
          </div>
          <button type="button" id="btn-close-selected" class="btn-gm-ghost btn-gm-sm" style="min-height:34px; padding:4px 10px;" aria-label="Tutup kartu lokasi">Tutup</button>
        </div>
        <h2 class="h6 fw-bold mb-1">${UI.escapeHtml(loc.nama_lokasi_pengelola)}</h2>
        <p class="small mb-2" style="color: var(--gm-muted);">
          Kec. ${UI.escapeHtml(loc.kecamatan)} | ${UI.escapeHtml(loc.metode_budidaya)}
        </p>
        <p class="small mb-3" style="color: var(--gm-charcoal);">
          <strong>Komoditas:</strong> ${UI.escapeHtml(loc.komoditas_utama)}
        </p>
        <div class="d-flex flex-wrap gap-2">
          <a href="detail-kebun.html?id=${encodeURIComponent(loc.id_kebun)}" class="btn-gm-primary btn-gm-sm flex-grow-1">Lihat Detail</a>
          <button type="button" id="btn-route-to-selected" class="btn-gm-secondary btn-gm-sm flex-grow-1">
            ${Icons.icon("route", 15)}<span>Petunjuk Rute</span>
          </button>
        </div>
        ${routeSectionHtml}
      `;

      document.getElementById("btn-close-selected").addEventListener("click", function () {
        selectedLocation = null;
        clearRouteLayer();
        renderSelectedCard();
        highlightListSelection();
      });

      document.getElementById("btn-route-to-selected").addEventListener("click", function () {
        calculateRouteTo(loc);
      });

      const clearBtn = document.getElementById("btn-clear-route");
      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          clearRouteLayer();
          renderSelectedCard();
        });
      }

      const simBtn = document.getElementById("btn-sim-origin");
      if (simBtn) {
        simBtn.addEventListener("click", function () {
          setUserPosition(Store.PALOPO_CENTER.lat, Store.PALOPO_CENTER.lng, null, true);
          calculateRouteTo(loc);
        });
      }
    }

    function highlightListSelection() {
      listEl.querySelectorAll(".gm-loc-item").forEach((btn) => {
        const isMatch = selectedLocation && btn.getAttribute("data-id") === selectedLocation.id_kebun;
        btn.classList.toggle("is-selected", Boolean(isMatch));
      });
    }

    function selectLocation(loc, openPopup) {
      selectedLocation = loc;
      routeInfo = null;
      clearRouteLayer();
      highlightListSelection();
      renderSelectedCard();

      if (loc && Number.isFinite(loc.latitude) && Number.isFinite(loc.longitude)) {
        map.setView([loc.latitude, loc.longitude], Math.max(map.getZoom(), 15));
        if (openPopup && markerIndex[loc.id_kebun]) {
          markerIndex[loc.id_kebun].openPopup();
        }
      }
    }

    function renderMapAndList() {
      const filtered = filterLocations();
      markersLayer.clearLayers();
      Object.keys(markerIndex).forEach((k) => delete markerIndex[k]);

      resultCountEl.textContent = `${filtered.length} lokasi tampil`;

      if (!filtered.length) {
        listEl.innerHTML = `
          <div class="gm-state-box my-2">
            <p class="fw-semibold mb-1">Tidak ada lokasi yang cocok</p>
            <p class="small mb-3" style="color: var(--gm-muted);">Ubah kata kunci, pilih kecamatan lain, atau centang kategori objek.</p>
            <button type="button" id="list-empty-reset" class="btn-gm-secondary btn-gm-sm">Reset Filter</button>
          </div>
        `;
        document.getElementById("list-empty-reset").addEventListener("click", resetFilters);
        return;
      }

      listEl.innerHTML = filtered
        .map(
          (loc) => `
        <button type="button" class="gm-loc-item ${selectedLocation && selectedLocation.id_kebun === loc.id_kebun ? "is-selected" : ""}" data-id="${UI.escapeHtml(loc.id_kebun)}">
          <img src="${UI.escapeHtml(loc.url_foto_lokasi)}" alt="${UI.escapeHtml(loc.nama_lokasi_pengelola)}" width="68" height="56" class="gm-loc-thumb" loading="lazy">
          <div class="flex-grow-1 min-w-0">
            <div class="mb-1">${UI.renderCategoryBadge(loc.kategori_objek)}</div>
            <div class="fw-semibold small text-truncate" style="color: var(--gm-deep-forest);">${UI.escapeHtml(loc.nama_lokasi_pengelola)}</div>
            <div class="small" style="color: var(--gm-muted);">Kec. ${UI.escapeHtml(loc.kecamatan)}</div>
            <div class="small text-truncate" style="color: var(--gm-charcoal);">${UI.escapeHtml(loc.komoditas_utama)}</div>
          </div>
        </button>
      `
        )
        .join("");

      listEl.querySelectorAll("img").forEach(UI.attachImgFallback);

      filtered.forEach((loc) => {
        if (!Number.isFinite(loc.latitude) || !Number.isFinite(loc.longitude)) return;
        const marker = L.marker([loc.latitude, loc.longitude], {
          icon: createCategoryIcon(loc.kategori_objek)
        });

        const popupHtml = `
          <div>
            <img src="${UI.escapeHtml(loc.url_foto_lokasi)}" alt="${UI.escapeHtml(loc.nama_lokasi_pengelola)}" width="260" height="140" style="width:100%; height:130px; object-fit:cover; display:block;">
            <div class="gm-popup-body">
              <div class="d-flex flex-wrap gap-1 mb-1">
                ${UI.renderCategoryBadge(loc.kategori_objek)}
              </div>
              <strong class="d-block mb-1" style="color: var(--gm-deep-forest);">${UI.escapeHtml(loc.nama_lokasi_pengelola)}</strong>
              <div class="small mb-1" style="color: var(--gm-muted);">Kec. ${UI.escapeHtml(loc.kecamatan)}</div>
              <div class="small mb-2" style="color: var(--gm-charcoal);">${UI.escapeHtml(loc.komoditas_utama)}</div>
              <div class="d-flex gap-2">
                <a href="detail-kebun.html?id=${encodeURIComponent(loc.id_kebun)}" class="btn-gm-primary btn-gm-sm flex-grow-1">Lihat Detail</a>
                <button type="button" class="btn-gm-secondary btn-gm-sm popup-route-btn" data-route-id="${UI.escapeHtml(loc.id_kebun)}">Rute</button>
              </div>
            </div>
          </div>
        `;

        marker.bindPopup(popupHtml);
        marker.on("click", function () {
          selectLocation(loc, false);
        });
        marker.on("popupopen", function () {
          const popupEl = marker.getPopup().getElement();
          if (!popupEl) return;
          const img = popupEl.querySelector("img");
          if (img) UI.attachImgFallback(img);
          const rBtn = popupEl.querySelector(".popup-route-btn");
          if (rBtn) {
            rBtn.addEventListener("click", function () {
              selectLocation(loc, false);
              calculateRouteTo(loc);
            });
          }
        });

        marker.addTo(markersLayer);
        markerIndex[loc.id_kebun] = marker;
      });

      listEl.querySelectorAll(".gm-loc-item").forEach((btn) => {
        btn.addEventListener("click", function () {
          const id = btn.getAttribute("data-id");
          const target = filtered.find((l) => l.id_kebun === id);
          if (target) {
            selectLocation(target, true);
            toggleDrawer(false);
          }
        });
      });
    }

    function setUserPosition(lat, lng, accuracy, isSimulated) {
      userPos = { lat: lat, lng: lng, isSimulated: Boolean(isSimulated) };
      if (userMarker) map.removeLayer(userMarker);
      if (userAccuracyCircle) map.removeLayer(userAccuracyCircle);

      const userIcon = L.divIcon({
        html: '<div class="gm-user-dot"></div>',
        className: "gm-pin-wrap",
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });

      userMarker = L.marker([lat, lng], { icon: userIcon })
        .addTo(map)
        .bindPopup(isSimulated ? "Posisi Simulasi (Pusat Kota Palopo)" : "Lokasi Anda Saat Ini");

      if (accuracy && accuracy < 3000) {
        userAccuracyCircle = L.circle([lat, lng], {
          radius: accuracy,
          color: "#1D6FA5",
          fillColor: "#1D6FA5",
          fillOpacity: 0.1,
          weight: 1
        }).addTo(map);
      }

      locateBtn.classList.add("is-active");
      map.setView([lat, lng], 14);
    }

    function requestUserLocation(onSuccessCallback) {
      if (!("geolocation" in navigator)) {
        const msg = "Perangkat atau browser Anda tidak mendukung Geolocation API.";
        UI.showToast(msg, "error");
        if (selectedLocation) {
          routeInfo = { status: "error", message: msg };
          renderSelectedCard();
        }
        return;
      }

      locateBtn.disabled = true;
      UI.showToast("Meminta izin lokasi perangkat Anda...");

      navigator.geolocation.getCurrentPosition(
        function (pos) {
          locateBtn.disabled = false;
          setUserPosition(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, false);
          UI.showToast("Koordinat lokasi Anda berhasil diperoleh.", "success");
          if (typeof onSuccessCallback === "function") onSuccessCallback();
        },
        function (err) {
          locateBtn.disabled = false;
          let msg = "Gagal memperoleh lokasi Anda.";
          if (err.code === err.PERMISSION_DENIED) {
            msg = "Izin lokasi ditolak oleh pengguna atau browser. Aktifkan izin lokasi pada pengaturan browser untuk menggunakan posisi asli.";
          } else if (err.code === err.POSITION_UNAVAILABLE) {
            msg = "Informasi lokasi perangkat tidak tersedia saat ini.";
          } else if (err.code === err.TIMEOUT) {
            msg = "Waktu permintaan lokasi habis. Silakan coba lagi.";
          }
          UI.showToast(msg, "error");
          if (selectedLocation) {
            routeInfo = { status: "error", message: msg };
            renderSelectedCard();
          } else {
            // Offer simulation option cleanly in toast/card
            selectedLocation = Store.getPublicLocations()[0] || null;
            if (selectedLocation) {
              routeInfo = { status: "error", message: msg };
              renderSelectedCard();
            }
          }
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    }

    function clearRouteLayer() {
      if (routeLayer) {
        map.removeLayer(routeLayer);
        routeLayer = null;
      }
      routeInfo = null;
    }

    async function calculateRouteTo(dest) {
      if (!dest) return;
      if (!userPos) {
        routeInfo = {
          status: "error",
          message: "Koordinat asal belum tersedia. Tekan 'Lokasi Saya' atau gunakan titik simulasi untuk menghitung rute."
        };
        renderSelectedCard();
        requestUserLocation(function () {
          calculateRouteTo(dest);
        });
        return;
      }

      clearRouteLayer();
      routeInfo = { status: "loading" };
      renderSelectedCard();

      const url = `https://router.project-osrm.org/route/v1/driving/${userPos.lng},${userPos.lat};${dest.longitude},${dest.latitude}?overview=full&geometries=geojson`;

      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 12000);
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);

        if (!res.ok) {
          throw new Error(`Layanan OSRM mengembalikan status ${res.status}`);
        }
        const data = await res.json();
        if (!data || data.code !== "Ok" || !data.routes || !data.routes.length) {
          throw new Error("Rute menuju lokasi tidak ditemukan oleh OSRM.");
        }

        const route = data.routes[0];
        routeLayer = L.geoJSON(route.geometry, {
          style: {
            color: "#245C36",
            weight: 5,
            opacity: 0.9
          }
        }).addTo(map);

        const group = L.featureGroup([
          routeLayer,
          L.marker([userPos.lat, userPos.lng]),
          L.marker([dest.latitude, dest.longitude])
        ]);
        map.fitBounds(group.getBounds(), { padding: [45, 45] });

        const distKm = route.distance >= 1000
          ? `${(route.distance / 1000).toFixed(2)} km`
          : `${Math.round(route.distance)} m`;
        const durMin = Math.max(1, Math.round(route.duration / 60));

        routeInfo = {
          status: "ready",
          distanceLabel: distKm,
          durationLabel: `± ${durMin} menit`
        };
        renderSelectedCard();
      } catch (err) {
        routeInfo = {
          status: "error",
          message: "Layanan routing OSRM sedang tidak terjangkau atau gagal memproses rute."
        };
        renderSelectedCard();
      }
    }

    function resetFilters() {
      searchInput.value = "";
      mobileSearchInput.value = "";
      kecSelect.value = "";
      catChecksEl.querySelectorAll("input").forEach((c) => {
        c.checked = true;
      });
      renderMapAndList();
    }

    // Event bindings
    searchInput.addEventListener("input", function () {
      mobileSearchInput.value = searchInput.value;
      renderMapAndList();
    });
    mobileSearchInput.addEventListener("input", function () {
      searchInput.value = mobileSearchInput.value;
      renderMapAndList();
    });
    kecSelect.addEventListener("change", renderMapAndList);
    catChecksEl.addEventListener("change", renderMapAndList);
    resetBtn.addEventListener("click", resetFilters);
    locateBtn.addEventListener("click", function () {
      requestUserLocation();
    });

    // Initial Render
    renderMapAndList();

    // Handle deep link ?focus=ID or ?routeTo=ID
    const focusId = params.get("focus") || params.get("routeTo");
    if (focusId) {
      const target = Store.getPublicLocations().find((l) => l.id_kebun === focusId);
      if (target) {
        selectLocation(target, true);
        if (params.get("routeTo")) {
          calculateRouteTo(target);
        }
      }
    }
  });
})();
