/* ==========================================================================
   Palopo GreenMap: Dashboard Admin & Verification Logic
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;

    UI.renderShell("admin");

    const user = Store.getCurrentUser();
    const gate = document.getElementById("admin-auth-gate");
    const app = document.getElementById("admin-app");

    if (!user || user.role !== "admin") {
      gate.classList.remove("d-none");
      return;
    }

    app.classList.remove("d-none");
    document.getElementById("admin-welcome-sub").textContent = `Masuk sebagai Admin: ${user.nama} (${user.email})`;

    const verifyModalEl = document.getElementById("verifyModal");
    const verifyModal = new bootstrap.Modal(verifyModalEl);
    let inspectingItem = null; // { kind: 'kebun'|'katalog', data }
    let modalMiniMap = null;

    function activateTab(tabName) {
      document.querySelectorAll("#admin-tabs button").forEach((btn) => {
        const isTarget = btn.getAttribute("data-tab") === tabName;
        btn.className = isTarget ? "btn-gm-primary btn-gm-sm" : "btn-gm-ghost btn-gm-sm";
        btn.setAttribute("aria-selected", isTarget ? "true" : "false");
      });
      document.querySelectorAll(".admin-panel").forEach((panel) => {
        panel.classList.toggle("d-none", panel.id !== `admin-panel-${tabName}`);
      });
      renderAll();
    }

    document.querySelectorAll("#admin-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.getAttribute("data-tab")));
    });

    document.getElementById("btn-reset-demo-data").addEventListener("click", function () {
      Store.resetDemoStore();
      UI.showToast("Data contoh prototipe telah dikembalikan ke kondisi awal.", "success");
      renderAll();
    });

    function openInspectModal(kind, id) {
      const store = Store.loadStore();
      const item =
        kind === "kebun"
          ? store.locations.find((l) => l.id_kebun === id)
          : store.catalog.find((c) => c.id_katalog === id);
      if (!item) return;

      inspectingItem = { kind, data: item };
      document.getElementById("verify-note-input").value = item.catatan_revisi || "";
      const body = document.getElementById("verifyModalBody");

      if (kind === "kebun") {
        body.innerHTML = `
          <div class="row g-3">
            <div class="col-md-5">
              <img src="${UI.escapeHtml(item.url_foto_lokasi)}" alt="${UI.escapeHtml(item.nama_lokasi_pengelola)}" width="400" height="300" class="gm-thumb-4x3 rounded">
            </div>
            <div class="col-md-7">
              <div class="d-flex flex-wrap gap-2 mb-2">
                ${UI.renderCategoryBadge(item.kategori_objek)}
                ${UI.renderStatusBadge(item.status_verifikasi)}
              </div>
              <h3 class="h5 fw-bold mb-1">${UI.escapeHtml(item.nama_lokasi_pengelola)}</h3>
              <p class="small mb-2" style="color: var(--gm-muted);">Kec. ${UI.escapeHtml(item.kecamatan)} | ${UI.escapeHtml(item.metode_budidaya)}</p>
              <p class="small mb-1"><strong>Komoditas:</strong> ${UI.escapeHtml(item.komoditas_utama)}</p>
              <p class="small mb-1"><strong>Estimasi Luas:</strong> ${item.estimasi_luas_m2 || 0} m²</p>
              <p class="small mb-1"><strong>Koordinat:</strong> <code>${item.latitude}, ${item.longitude}</code></p>
              <p class="small mb-0"><strong>Publikasi WA:</strong> ${item.izin_publikasi_wa ? "Diizinkan (" + UI.escapeHtml(item.nomor_wa) + ")" : "Tidak dipublikasikan"}</p>
            </div>
            <div class="col-12">
              <div id="verify-modal-map" class="gm-mini-map" style="height:200px;"></div>
            </div>
          </div>
        `;
        UI.attachImgFallback(body.querySelector("img"));
        verifyModal.show();

        verifyModalEl.addEventListener(
          "shown.bs.modal",
          function () {
            if (modalMiniMap) {
              modalMiniMap.remove();
              modalMiniMap = null;
            }
            if (typeof window.L !== "undefined") {
              modalMiniMap = L.map("verify-modal-map").setView([item.latitude, item.longitude], 15);
              L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(modalMiniMap);
              L.marker([item.latitude, item.longitude]).addTo(modalMiniMap);
            }
          },
          { once: true }
        );
      } else {
        body.innerHTML = `
          <div class="row g-3">
            <div class="col-md-5">
              <img src="${UI.escapeHtml(item.url_foto)}" alt="${UI.escapeHtml(item.nama_item)}" width="400" height="300" class="gm-thumb-4x3 rounded">
            </div>
            <div class="col-md-7">
              <div class="d-flex flex-wrap gap-2 mb-2">
                <span class="gm-badge gm-badge-kebun">${UI.escapeHtml(item.kategori_katalog)}</span>
                ${UI.renderStatusBadge(item.status_verifikasi)}
              </div>
              <h3 class="h5 fw-bold mb-1">${UI.escapeHtml(item.nama_item)}</h3>
              <p class="small mb-1"><strong>Penyedia:</strong> ${UI.escapeHtml(item.nama_penyedia)}</p>
              <p class="small mb-1"><strong>Kecamatan:</strong> ${UI.escapeHtml(item.kecamatan)}</p>
              <p class="small mb-1"><strong>Ketersediaan:</strong> ${UI.escapeHtml(item.ketersediaan)}</p>
              <p class="small mb-0"><strong>Catatan:</strong> ${UI.escapeHtml(item.satuan_catatan || "-")}</p>
            </div>
          </div>
        `;
        UI.attachImgFallback(body.querySelector("img"));
        verifyModal.show();
      }
    }

    function applyVerification(newStatus) {
      if (!inspectingItem) return;
      const note = document.getElementById("verify-note-input").value.trim();
      if ((newStatus === "Perlu Revisi" || newStatus === "Ditolak") && !note) {
        UI.showToast("Tuliskan alasan pada kolom catatan pemeriksaan terlebih dahulu.", "error");
        return;
      }
      if (inspectingItem.kind === "kebun") {
        Store.verifyLocation(inspectingItem.data.id_kebun, newStatus, note);
      } else {
        Store.verifyCatalogItem(inspectingItem.data.id_katalog, newStatus, note);
      }
      verifyModal.hide();
      UI.showToast(`Status pengajuan diubah menjadi ${newStatus}.`, "success");
      renderAll();
    }

    document.getElementById("modal-btn-approve").addEventListener("click", () => applyVerification("Disetujui"));
    document.getElementById("modal-btn-revisi").addEventListener("click", () => applyVerification("Perlu Revisi"));
    document.getElementById("modal-btn-reject").addEventListener("click", () => applyVerification("Ditolak"));

    function renderVerificationList(targetEl, filterStatus) {
      const store = Store.loadStore();
      const combined = [
        ...store.locations.map((l) => ({
          kind: "kebun",
          id: l.id_kebun,
          title: l.nama_lokasi_pengelola,
          sub: `${l.kategori_objek} | Kec. ${l.kecamatan}`,
          status: l.status_verifikasi
        })),
        ...store.catalog.map((c) => ({
          kind: "katalog",
          id: c.id_katalog,
          title: c.nama_item,
          sub: `${c.kategori_katalog} | ${c.nama_penyedia}`,
          status: c.status_verifikasi
        }))
      ].filter((x) => !filterStatus || x.status === filterStatus);

      if (!combined.length) {
        targetEl.innerHTML = `<div class="gm-state-box">Tidak ada data pada filter status ini.</div>`;
        return;
      }

      targetEl.innerHTML = combined
        .map(
          (row) => `
        <div class="p-3 border rounded-3 mb-2 d-flex flex-wrap justify-content-between align-items-center gap-2" style="border-color: var(--gm-border) !important;">
          <div>
            <div class="d-flex flex-wrap gap-2 mb-1">
              ${UI.renderStatusBadge(row.status)}
              <span class="gm-badge gm-badge-dummy">${row.kind === "kebun" ? "Lokasi Kebun" : "Item Katalog"}</span>
            </div>
            <strong class="d-block">${UI.escapeHtml(row.title)}</strong>
            <span class="small" style="color: var(--gm-muted);">${UI.escapeHtml(row.sub)}</span>
          </div>
          <button type="button" class="btn-gm-primary btn-gm-sm btn-inspect-item" data-kind="${row.kind}" data-id="${UI.escapeHtml(row.id)}">Periksa</button>
        </div>
      `
        )
        .join("");

      targetEl.querySelectorAll(".btn-inspect-item").forEach((btn) => {
        btn.addEventListener("click", () => openInspectModal(btn.getAttribute("data-kind"), btn.getAttribute("data-id")));
      });
    }

    document.getElementById("adm-verif-filter").addEventListener("change", function () {
      renderVerificationList(document.getElementById("adm-verifikasi-list"), this.value);
    });

    // Guide CRUD
    const formGuide = document.getElementById("adm-panduan-form");
    document.getElementById("adm-pnd-cancel").addEventListener("click", function () {
      formGuide.reset();
      document.getElementById("adm-pnd-id").value = "";
      document.getElementById("adm-panduan-form-title").textContent = "Tambah Panduan Budidaya";
      this.classList.add("d-none");
    });

    formGuide.addEventListener("submit", function (e) {
      e.preventDefault();
      const judul = document.getElementById("adm-pnd-judul").value.trim();
      const kategori = document.getElementById("adm-pnd-kategori").value.trim();
      const ringkasan = document.getElementById("adm-pnd-ringkasan").value.trim();
      const isiRaw = document.getElementById("adm-pnd-isi").value.trim();
      if (!judul || !kategori || !ringkasan) {
        UI.showToast("Judul, kategori, dan ringkasan panduan wajib diisi.", "error");
        return;
      }
      const paragraphs = isiRaw ? isiRaw.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean) : [ringkasan];
      Store.saveGuide({
        id_panduan: document.getElementById("adm-pnd-id").value || undefined,
        judul,
        kategori,
        ringkasan,
        konten_paragraf: paragraphs
      });
      formGuide.reset();
      document.getElementById("adm-pnd-id").value = "";
      document.getElementById("adm-panduan-form-title").textContent = "Tambah Panduan Budidaya";
      document.getElementById("adm-pnd-cancel").classList.add("d-none");
      UI.showToast("Panduan budidaya berhasil disimpan.", "success");
      renderAll();
    });

    function renderAll() {
      const store = Store.loadStore();
      const pendingCount =
        store.locations.filter((l) => l.status_verifikasi === "Menunggu").length +
        store.catalog.filter((c) => c.status_verifikasi === "Menunggu").length;

      document.getElementById("badge-antrean-count").textContent = pendingCount;
      document.getElementById("adm-stat-approved").textContent = store.locations.filter(
        (l) => l.status_verifikasi === "Disetujui"
      ).length;
      document.getElementById("adm-stat-pending").textContent = pendingCount;
      document.getElementById("adm-stat-katalog").textContent = store.catalog.length;
      document.getElementById("adm-stat-users").textContent = store.users.length;

      renderVerificationList(document.getElementById("adm-quick-queue"), "Menunggu");
      renderVerificationList(
        document.getElementById("adm-verifikasi-list"),
        document.getElementById("adm-verif-filter").value
      );

      // Kebun Table
      document.getElementById("adm-kebun-tbody").innerHTML = store.locations
        .map(
          (l) => `
        <tr>
          <td><code>${UI.escapeHtml(l.id_kebun)}</code></td>
          <td><strong>${UI.escapeHtml(l.nama_lokasi_pengelola)}</strong></td>
          <td>${UI.renderCategoryBadge(l.kategori_objek)}</td>
          <td>${UI.escapeHtml(l.kecamatan)}</td>
          <td>${UI.renderStatusBadge(l.status_verifikasi)}</td>
          <td class="d-flex flex-wrap gap-1">
            <button type="button" class="btn-gm-ghost btn-gm-sm adm-check-kebun" data-id="${UI.escapeHtml(l.id_kebun)}">Periksa</button>
            <button type="button" class="btn-gm-ghost btn-gm-sm adm-del-kebun" style="color:var(--gm-danger);" data-id="${UI.escapeHtml(l.id_kebun)}">Hapus</button>
          </td>
        </tr>
      `
        )
        .join("");

      document.querySelectorAll(".adm-check-kebun").forEach((b) =>
        b.addEventListener("click", () => openInspectModal("kebun", b.getAttribute("data-id")))
      );
      document.querySelectorAll(".adm-del-kebun").forEach((b) =>
        b.addEventListener("click", () => {
          Store.deleteLocation(b.getAttribute("data-id"));
          UI.showToast("Data lokasi kebun dihapus.", "success");
          renderAll();
        })
      );

      // Katalog Table
      document.getElementById("adm-katalog-tbody").innerHTML = store.catalog
        .map(
          (c) => `
        <tr>
          <td><code>${UI.escapeHtml(c.id_katalog)}</code></td>
          <td><strong>${UI.escapeHtml(c.nama_item)}</strong></td>
          <td>${UI.escapeHtml(c.kategori_katalog)}</td>
          <td>${UI.escapeHtml(c.nama_penyedia)}</td>
          <td>${UI.renderStatusBadge(c.ketersediaan)}</td>
          <td>${UI.renderStatusBadge(c.status_verifikasi)}</td>
          <td class="d-flex flex-wrap gap-1">
            <button type="button" class="btn-gm-ghost btn-gm-sm adm-check-kat" data-id="${UI.escapeHtml(c.id_katalog)}">Periksa</button>
            <button type="button" class="btn-gm-ghost btn-gm-sm adm-del-kat" style="color:var(--gm-danger);" data-id="${UI.escapeHtml(c.id_katalog)}">Hapus</button>
          </td>
        </tr>
      `
        )
        .join("");

      document.querySelectorAll(".adm-check-kat").forEach((b) =>
        b.addEventListener("click", () => openInspectModal("katalog", b.getAttribute("data-id")))
      );
      document.querySelectorAll(".adm-del-kat").forEach((b) =>
        b.addEventListener("click", () => {
          Store.deleteCatalogItem(b.getAttribute("data-id"));
          UI.showToast("Item katalog dihapus.", "success");
          renderAll();
        })
      );

      // Panduan List
      document.getElementById("adm-panduan-list").innerHTML = store.guides
        .map(
          (g) => `
        <div class="p-3 border rounded-3 mb-2 d-flex flex-wrap justify-content-between align-items-start gap-2" style="border-color: var(--gm-border) !important;">
          <div>
            <span class="gm-badge gm-badge-kwt mb-1">${UI.escapeHtml(g.kategori)}</span>
            <strong class="d-block">${UI.escapeHtml(g.judul)}</strong>
            <span class="small" style="color: var(--gm-muted);">${UI.escapeHtml(g.ringkasan)}</span>
          </div>
          <div class="d-flex gap-1">
            <button type="button" class="btn-gm-ghost btn-gm-sm adm-edit-pnd" data-id="${UI.escapeHtml(g.id_panduan)}">Ubah</button>
            <button type="button" class="btn-gm-ghost btn-gm-sm adm-del-pnd" style="color:var(--gm-danger);" data-id="${UI.escapeHtml(g.id_panduan)}">Hapus</button>
          </div>
        </div>
      `
        )
        .join("");

      document.querySelectorAll(".adm-edit-pnd").forEach((b) => {
        b.addEventListener("click", () => {
          const g = Store.getGuideById(b.getAttribute("data-id"));
          if (!g) return;
          document.getElementById("adm-pnd-id").value = g.id_panduan;
          document.getElementById("adm-pnd-judul").value = g.judul;
          document.getElementById("adm-pnd-kategori").value = g.kategori;
          document.getElementById("adm-pnd-ringkasan").value = g.ringkasan;
          document.getElementById("adm-pnd-isi").value = (g.konten_paragraf || []).join("\n\n");
          document.getElementById("adm-panduan-form-title").textContent = `Ubah Panduan (${g.id_panduan})`;
          document.getElementById("adm-pnd-cancel").classList.remove("d-none");
        });
      });

      document.querySelectorAll(".adm-del-pnd").forEach((b) => {
        b.addEventListener("click", () => {
          Store.deleteGuide(b.getAttribute("data-id"));
          UI.showToast("Panduan dihapus.", "success");
          renderAll();
        });
      });

      // Akun Table
      document.getElementById("adm-akun-tbody").innerHTML = store.users
        .map(
          (u) => `
        <tr>
          <td><code>${UI.escapeHtml(u.id_user)}</code></td>
          <td><strong>${UI.escapeHtml(u.nama)}</strong></td>
          <td>${UI.escapeHtml(u.email)}</td>
          <td><span class="gm-badge gm-badge-kebun">${UI.escapeHtml(u.role)}</span></td>
          <td>${UI.escapeHtml(u.kecamatan || "-")}</td>
          <td>${UI.renderStatusBadge(u.status === "Aktif" ? "Disetujui" : "Ditolak")}</td>
          <td>
            ${
              u.id_user === user.id_user
                ? `<span class="small" style="color:var(--gm-muted);">Akun Anda</span>`
                : `<button type="button" class="btn-gm-ghost btn-gm-sm adm-toggle-user" data-id="${UI.escapeHtml(u.id_user)}">${
                    u.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"
                  }</button>`
            }
          </td>
        </tr>
      `
        )
        .join("");

      document.querySelectorAll(".adm-toggle-user").forEach((b) => {
        b.addEventListener("click", () => {
          Store.toggleUserStatus(b.getAttribute("data-id"));
          UI.showToast("Status akun pengguna diperbarui.", "success");
          renderAll();
        });
      });
    }

    renderAll();
  });
})();
