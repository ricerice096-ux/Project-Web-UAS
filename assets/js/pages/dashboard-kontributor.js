/* ==========================================================================
   Palopo GreenMap: Dashboard Kontributor Logic
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;

    UI.renderShell("kontributor");

    const user = Store.getCurrentUser();
    const authGate = document.getElementById("kontributor-auth-gate");
    const appWrap = document.getElementById("kontributor-app");

    if (!user) {
      authGate.classList.remove("d-none");
      return;
    }

    appWrap.classList.remove("d-none");
    document.getElementById("kont-welcome-sub").textContent = `Masuk sebagai ${user.nama} (${user.email})`;

    // Populate dropdowns
    const fillSelect = (el, arr) => {
      el.innerHTML = arr.map((v) => `<option value="${UI.escapeHtml(v)}">${UI.escapeHtml(v)}</option>`).join("");
    };
    fillSelect(document.getElementById("kebun-kategori"), Store.KATEGORI_OBJEK);
    fillSelect(document.getElementById("kebun-kecamatan"), Store.KECAMATAN_LIST);
    fillSelect(document.getElementById("kebun-metode"), Store.METODE_BUDIDAYA);
    fillSelect(document.getElementById("kebun-panen"), Store.STATUS_PANEN);
    fillSelect(document.getElementById("bibit-kategori"), Store.KATALOG_KATEGORI);
    fillSelect(document.getElementById("bibit-status"), Store.KETERSEDIAAN_LIST);
    fillSelect(document.getElementById("bibit-kecamatan"), Store.KECAMATAN_LIST);
    fillSelect(document.getElementById("prof-kecamatan"), Store.KECAMATAN_LIST);

    // Tab navigation
    let pickerMap = null;
    let pickerMarker = null;

    function activateTab(tabName) {
      document.querySelectorAll("#kont-tabs button").forEach((btn) => {
        const isTarget = btn.getAttribute("data-tab") === tabName;
        btn.className = isTarget ? "btn-gm-primary btn-gm-sm" : "btn-gm-ghost btn-gm-sm";
        btn.setAttribute("aria-selected", isTarget ? "true" : "false");
      });
      document.querySelectorAll(".kont-panel").forEach((panel) => {
        panel.classList.toggle("d-none", panel.id !== `panel-${tabName}`);
      });

      if (tabName === "kebun") {
        initPickerMap();
        setTimeout(() => {
          if (pickerMap) pickerMap.invalidateSize();
        }, 120);
      }
      if (tabName === "bibit") {
        refreshLinkedKebunOptions();
      }
      if (tabName === "riwayat") {
        renderHistory();
      }
      if (tabName === "ringkasan") {
        renderSummary();
      }
    }

    document.querySelectorAll("#kont-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.getAttribute("data-tab")));
    });
    document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.getAttribute("data-jump-tab")));
    });

    // Picker Map for Coordinates
    function initPickerMap() {
      if (pickerMap || typeof window.L === "undefined") return;
      const latInput = document.getElementById("kebun-lat");
      const lngInput = document.getElementById("kebun-lng");
      const initLat = parseFloat(latInput.value) || Store.PALOPO_CENTER.lat;
      const initLng = parseFloat(lngInput.value) || Store.PALOPO_CENTER.lng;

      pickerMap = L.map("kebun-picker-map").setView([initLat, initLng], 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
      }).addTo(pickerMap);

      pickerMarker = L.marker([initLat, initLng], { draggable: true }).addTo(pickerMap);
      pickerMarker.on("dragend", function () {
        const pos = pickerMarker.getLatLng();
        latInput.value = pos.lat.toFixed(6);
        lngInput.value = pos.lng.toFixed(6);
      });

      pickerMap.on("click", function (e) {
        latInput.value = e.latlng.lat.toFixed(6);
        lngInput.value = e.latlng.lng.toFixed(6);
        pickerMarker.setLatLng(e.latlng);
      });
    }

    function updatePickerMarker(lat, lng) {
      if (pickerMap && pickerMarker) {
        pickerMarker.setLatLng([lat, lng]);
        pickerMap.setView([lat, lng], 15);
      }
    }

    document.getElementById("btn-kebun-gps").addEventListener("click", function () {
      if (!("geolocation" in navigator)) {
        UI.showToast("Browser tidak mendukung Geolocation API.", "error");
        return;
      }
      UI.showToast("Mengambil koordinat GPS...");
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          const lat = pos.coords.latitude.toFixed(6);
          const lng = pos.coords.longitude.toFixed(6);
          document.getElementById("kebun-lat").value = lat;
          document.getElementById("kebun-lng").value = lng;
          updatePickerMarker(parseFloat(lat), parseFloat(lng));
          UI.showToast("Koordinat GPS berhasil diambil.", "success");
        },
        function () {
          UI.showToast("Izin GPS ditolak atau tidak tersedia. Klik titik langsung pada peta mini.", "error");
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });

    // WA Consent Toggles
    const bindWaToggle = (chkId, wrapId) => {
      const chk = document.getElementById(chkId);
      const wrap = document.getElementById(wrapId);
      chk.addEventListener("change", () => wrap.classList.toggle("d-none", !chk.checked));
    };
    bindWaToggle("kebun-izin-wa", "kebun-wa-wrap");
    bindWaToggle("bibit-izin-wa", "bibit-wa-wrap");

    // Image Upload Reader (validates <= 2MB)
    let uploadedKebunDataUrl = "";
    let uploadedBibitDataUrl = "";

    function handleImageFile(inputEl, setter) {
      inputEl.addEventListener("change", function () {
        const file = inputEl.files && inputEl.files[0];
        if (!file) {
          setter("");
          return;
        }
        if (!file.type.startsWith("image/")) {
          UI.showToast("File harus berupa gambar JPG, PNG, atau WebP.", "error");
          inputEl.value = "";
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          UI.showToast("Ukuran foto maksimal 2 MB.", "error");
          inputEl.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = function (ev) {
          setter(ev.target.result);
          UI.showToast("Foto berhasil dipilih untuk pratinjau.", "success");
        };
        reader.readAsDataURL(file);
      });
    }
    handleImageFile(document.getElementById("kebun-foto-file"), (v) => (uploadedKebunDataUrl = v));
    handleImageFile(document.getElementById("bibit-foto-file"), (v) => (uploadedBibitDataUrl = v));

    // Submit / Resubmit Kebun
    const formKebun = document.getElementById("form-kebun");
    function resetKebunForm() {
      formKebun.reset();
      uploadedKebunDataUrl = "";
      document.getElementById("kebun-edit-id").value = "";
      document.getElementById("form-kebun-title").textContent = "Formulir Kontribusi Lokasi Kebun";
      document.getElementById("btn-submit-kebun").textContent = "Kirim Kontribusi Kebun";
      document.getElementById("btn-cancel-edit-kebun").classList.add("d-none");
      document.getElementById("form-kebun-revisi-note").classList.add("d-none");
      document.getElementById("kebun-wa-wrap").classList.add("d-none");
    }

    document.getElementById("btn-cancel-edit-kebun").addEventListener("click", resetKebunForm);

    formKebun.addEventListener("submit", function (e) {
      e.preventDefault();
      const nama = document.getElementById("kebun-nama").value.trim();
      const lat = parseFloat(document.getElementById("kebun-lat").value);
      const lng = parseFloat(document.getElementById("kebun-lng").value);
      const komoditas = document.getElementById("kebun-komoditas").value.trim();
      const izinWa = document.getElementById("kebun-izin-wa").checked;
      const nomorWa = document.getElementById("kebun-wa").value.trim();

      if (!nama || !komoditas || !Number.isFinite(lat) || !Number.isFinite(lng)) {
        UI.showToast("Lengkapi nama lokasi, komoditas, serta latitude dan longitude yang valid.", "error");
        return;
      }
      if (izinWa && !nomorWa) {
        UI.showToast("Masukkan nomor WhatsApp jika mengizinkan publikasi kontak.", "error");
        return;
      }

      const payload = {
        nama_lokasi_pengelola: nama,
        kategori_objek: document.getElementById("kebun-kategori").value,
        kecamatan: document.getElementById("kebun-kecamatan").value,
        latitude: lat,
        longitude: lng,
        metode_budidaya: document.getElementById("kebun-metode").value,
        komoditas_utama: komoditas,
        estimasi_luas_m2: document.getElementById("kebun-luas").value,
        status_panen: document.getElementById("kebun-panen").value,
        deskripsi: document.getElementById("kebun-deskripsi").value,
        url_foto_lokasi: uploadedKebunDataUrl || document.getElementById("kebun-foto-preset").value,
        izin_publikasi_wa: izinWa,
        nomor_wa: nomorWa
      };

      const editId = document.getElementById("kebun-edit-id").value;
      if (editId) {
        Store.updateLocation(editId, payload, true);
        UI.showToast("Perbaikan data kebun dikirim ulang dengan status Menunggu.", "success");
      } else {
        Store.addLocation(payload, user);
        UI.showToast("Data kebun dikirim ke Admin (status: Menunggu verifikasi).", "success");
      }

      resetKebunForm();
      activateTab("riwayat");
    });

    // Submit / Resubmit Bibit & Panen
    function refreshLinkedKebunOptions() {
      const select = document.getElementById("bibit-kebun");
      const mine = Store.getAllLocations().filter((l) => l.submitted_by === user.id_user);
      select.innerHTML =
        '<option value="">Tidak ditautkan ke kebun tertentu</option>' +
        mine
          .map((l) => `<option value="${UI.escapeHtml(l.id_kebun)}">${UI.escapeHtml(l.nama_lokasi_pengelola)}</option>`)
          .join("");
    }

    const formBibit = document.getElementById("form-bibit");
    function resetBibitForm() {
      formBibit.reset();
      uploadedBibitDataUrl = "";
      document.getElementById("bibit-edit-id").value = "";
      document.getElementById("form-bibit-title").textContent = "Formulir Bibit Tanaman & Hasil Panen";
      document.getElementById("btn-cancel-edit-bibit").classList.add("d-none");
      document.getElementById("bibit-wa-wrap").classList.add("d-none");
    }
    document.getElementById("btn-cancel-edit-bibit").addEventListener("click", resetBibitForm);

    formBibit.addEventListener("submit", function (e) {
      e.preventDefault();
      const namaItem = document.getElementById("bibit-nama").value.trim();
      const izinWa = document.getElementById("bibit-izin-wa").checked;
      const nomorWa = document.getElementById("bibit-wa").value.trim();

      if (!namaItem) {
        UI.showToast("Nama bibit atau hasil panen wajib diisi.", "error");
        return;
      }
      if (izinWa && !nomorWa) {
        UI.showToast("Masukkan nomor WhatsApp jika mengizinkan publikasi kontak.", "error");
        return;
      }

      const payload = {
        nama_item: namaItem,
        kategori_katalog: document.getElementById("bibit-kategori").value,
        ketersediaan: document.getElementById("bibit-status").value,
        id_kebun: document.getElementById("bibit-kebun").value,
        kecamatan: document.getElementById("bibit-kecamatan").value,
        satuan_catatan: document.getElementById("bibit-catatan").value,
        url_foto: uploadedBibitDataUrl || document.getElementById("bibit-foto-preset").value,
        izin_publikasi_wa: izinWa,
        nomor_wa: nomorWa
      };

      const editId = document.getElementById("bibit-edit-id").value;
      if (editId) {
        Store.updateCatalogItem(editId, payload, true);
        UI.showToast("Perbaikan item katalog dikirim ulang ke Admin.", "success");
      } else {
        Store.addCatalogItem(payload, user);
        UI.showToast("Data bibit/panen berhasil dikirim (status: Menunggu).", "success");
      }

      resetBibitForm();
      activateTab("riwayat");
    });

    // Summary & History Rendering
    function getMySubmissions() {
      const locs = Store.getAllLocations().filter((l) => l.submitted_by === user.id_user);
      const cats = Store.getAllCatalog().filter((c) => c.submitted_by === user.id_user);
      return { locs, cats };
    }

    function renderSummary() {
      const { locs, cats } = getMySubmissions();
      const combined = locs.concat(cats);
      document.getElementById("kont-stat-total").textContent = combined.length;
      document.getElementById("kont-stat-approved").textContent = combined.filter(
        (x) => x.status_verifikasi === "Disetujui"
      ).length;
      document.getElementById("kont-stat-pending").textContent = combined.filter(
        (x) => x.status_verifikasi === "Menunggu"
      ).length;
      const revList = combined.filter((x) => x.status_verifikasi === "Perlu Revisi");
      document.getElementById("kont-stat-revision").textContent = revList.length;

      const revAlert = document.getElementById("kont-revision-alert");
      if (revList.length) {
        revAlert.className = "gm-panel-pale p-3 border mb-4";
        revAlert.innerHTML = `
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div>
              <strong>Ada ${revList.length} kontribusi berstatus Perlu Revisi.</strong>
              <span class="small d-block" style="color: var(--gm-muted);">Periksa catatan Admin pada tab Riwayat & Revisi untuk memperbarui data.</span>
            </div>
            <button type="button" class="btn-gm-secondary btn-gm-sm" id="jump-revisi-btn">Buka Riwayat</button>
          </div>
        `;
        revAlert.classList.remove("d-none");
        document.getElementById("jump-revisi-btn").addEventListener("click", () => activateTab("riwayat"));
      } else {
        revAlert.classList.add("d-none");
      }
    }

    function renderHistory() {
      const { locs, cats } = getMySubmissions();
      const kebunWrap = document.getElementById("riwayat-kebun-list");
      const bibitWrap = document.getElementById("riwayat-bibit-list");

      if (!locs.length) {
        kebunWrap.innerHTML = `<div class="gm-state-box">Anda belum mengirim data lokasi kebun.</div>`;
      } else {
        kebunWrap.innerHTML = locs
          .map(
            (l) => `
          <div class="p-3 border rounded-3 mb-2 d-flex flex-wrap justify-content-between align-items-start gap-3" style="border-color: var(--gm-border) !important;">
            <div>
              <div class="d-flex flex-wrap gap-2 mb-1">
                ${UI.renderStatusBadge(l.status_verifikasi)}
                ${UI.renderCategoryBadge(l.kategori_objek)}
                <span class="small" style="color: var(--gm-muted);">Kec. ${UI.escapeHtml(l.kecamatan)}</span>
              </div>
              <strong class="d-block">${UI.escapeHtml(l.nama_lokasi_pengelola)}</strong>
              <div class="small" style="color: var(--gm-muted);">${UI.escapeHtml(l.komoditas_utama)}</div>
              ${
                l.catatan_revisi
                  ? `<div class="small mt-2 p-2 rounded" style="background: var(--gm-warning-bg); color: var(--gm-warning-ink);"><strong>Catatan Admin:</strong> ${UI.escapeHtml(l.catatan_revisi)}</div>`
                  : ""
              }
            </div>
            <div class="d-flex gap-2">
              ${
                l.status_verifikasi === "Disetujui"
                  ? `<a href="detail-kebun.html?id=${encodeURIComponent(l.id_kebun)}" class="btn-gm-ghost btn-gm-sm">Lihat</a>`
                  : ""
              }
              ${
                l.status_verifikasi === "Perlu Revisi"
                  ? `<button type="button" class="btn-gm-secondary btn-gm-sm edit-revisi-kebun" data-id="${UI.escapeHtml(l.id_kebun)}">Perbaiki Data</button>`
                  : ""
              }
            </div>
          </div>
        `
          )
          .join("");

        kebunWrap.querySelectorAll(".edit-revisi-kebun").forEach((btn) => {
          btn.addEventListener("click", function () {
            const loc = Store.getLocationById(btn.getAttribute("data-id"));
            if (!loc) return;
            activateTab("kebun");
            document.getElementById("kebun-edit-id").value = loc.id_kebun;
            document.getElementById("kebun-nama").value = loc.nama_lokasi_pengelola;
            document.getElementById("kebun-kategori").value = loc.kategori_objek;
            document.getElementById("kebun-kecamatan").value = loc.kecamatan;
            document.getElementById("kebun-metode").value = loc.metode_budidaya;
            document.getElementById("kebun-panen").value = loc.status_panen;
            document.getElementById("kebun-luas").value = loc.estimasi_luas_m2 || "";
            document.getElementById("kebun-komoditas").value = loc.komoditas_utama;
            document.getElementById("kebun-deskripsi").value = loc.deskripsi || "";
            document.getElementById("kebun-lat").value = loc.latitude;
            document.getElementById("kebun-lng").value = loc.longitude;
            document.getElementById("kebun-izin-wa").checked = Boolean(loc.izin_publikasi_wa);
            document.getElementById("kebun-wa-wrap").classList.toggle("d-none", !loc.izin_publikasi_wa);
            document.getElementById("kebun-wa").value = loc.nomor_wa || "";
            document.getElementById("form-kebun-title").textContent = `Perbaiki Data Revisi (${loc.id_kebun})`;
            document.getElementById("btn-submit-kebun").textContent = "Kirim Ulang Perbaikan";
            document.getElementById("btn-cancel-edit-kebun").classList.remove("d-none");
            const noteEl = document.getElementById("form-kebun-revisi-note");
            noteEl.className = "p-3 rounded mb-3 small";
            noteEl.style.background = "var(--gm-warning-bg)";
            noteEl.style.color = "var(--gm-warning-ink)";
            noteEl.innerHTML = `<strong>Catatan Revisi Admin:</strong> ${UI.escapeHtml(loc.catatan_revisi || "Mohon periksa kelengkapan data.")}`;
            noteEl.classList.remove("d-none");
            updatePickerMarker(loc.latitude, loc.longitude);
          });
        });
      }

      if (!cats.length) {
        bibitWrap.innerHTML = `<div class="gm-state-box">Anda belum mengirim data bibit atau hasil panen.</div>`;
      } else {
        bibitWrap.innerHTML = cats
          .map(
            (c) => `
          <div class="p-3 border rounded-3 mb-2 d-flex flex-wrap justify-content-between align-items-start gap-3" style="border-color: var(--gm-border) !important;">
            <div>
              <div class="d-flex flex-wrap gap-2 mb-1">
                ${UI.renderStatusBadge(c.status_verifikasi)}
                <span class="gm-badge gm-badge-kebun">${UI.escapeHtml(c.kategori_katalog)}</span>
              </div>
              <strong class="d-block">${UI.escapeHtml(c.nama_item)}</strong>
              <div class="small" style="color: var(--gm-muted);">Kec. ${UI.escapeHtml(c.kecamatan)} | ${UI.escapeHtml(c.ketersediaan)}</div>
              ${
                c.catatan_revisi
                  ? `<div class="small mt-2 p-2 rounded" style="background: var(--gm-warning-bg); color: var(--gm-warning-ink);"><strong>Catatan Admin:</strong> ${UI.escapeHtml(c.catatan_revisi)}</div>`
                  : ""
              }
            </div>
            ${
              c.status_verifikasi === "Perlu Revisi"
                ? `<button type="button" class="btn-gm-secondary btn-gm-sm edit-revisi-bibit" data-id="${UI.escapeHtml(c.id_katalog)}">Perbaiki Item</button>`
                : ""
            }
          </div>
        `
          )
          .join("");

        bibitWrap.querySelectorAll(".edit-revisi-bibit").forEach((btn) => {
          btn.addEventListener("click", function () {
            const item = Store.getAllCatalog().find((x) => x.id_katalog === btn.getAttribute("data-id"));
            if (!item) return;
            activateTab("bibit");
            document.getElementById("bibit-edit-id").value = item.id_katalog;
            document.getElementById("bibit-nama").value = item.nama_item;
            document.getElementById("bibit-kategori").value = item.kategori_katalog;
            document.getElementById("bibit-status").value = item.ketersediaan;
            document.getElementById("bibit-kebun").value = item.id_kebun || "";
            document.getElementById("bibit-kecamatan").value = item.kecamatan;
            document.getElementById("bibit-catatan").value = item.satuan_catatan || "";
            document.getElementById("bibit-izin-wa").checked = Boolean(item.izin_publikasi_wa);
            document.getElementById("bibit-wa-wrap").classList.toggle("d-none", !item.izin_publikasi_wa);
            document.getElementById("bibit-wa").value = item.nomor_wa || "";
            document.getElementById("form-bibit-title").textContent = `Perbaiki Item Katalog (${item.id_katalog})`;
            document.getElementById("btn-cancel-edit-bibit").classList.remove("d-none");
          });
        });
      }
    }

    // Profile Form
    document.getElementById("prof-nama").value = user.nama;
    document.getElementById("prof-email").value = user.email;
    document.getElementById("prof-kecamatan").value = user.kecamatan || "Wara";
    document.getElementById("prof-wa").value = user.nomor_wa || "";

    document.getElementById("form-profil").addEventListener("submit", function (e) {
      e.preventDefault();
      const res = Store.updateProfile(user.id_user, {
        nama: document.getElementById("prof-nama").value,
        kecamatan: document.getElementById("prof-kecamatan").value,
        nomor_wa: document.getElementById("prof-wa").value
      });
      if (res.ok) {
        document.getElementById("kont-welcome-sub").textContent = `Masuk sebagai ${res.user.nama} (${res.user.email})`;
        UI.showToast("Profil kontributor berhasil diperbarui.", "success");
      }
    });

    // Hash deep link (e.g. #tab-bibit)
    if (window.location.hash === "#tab-bibit") {
      activateTab("bibit");
    } else {
      renderSummary();
    }
  });
})();
