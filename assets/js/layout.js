/* ==========================================================================
   Palopo GreenMap: Shared Layout, Navigation, Badges & UI Utilities
   ========================================================================== */
(function (global) {
  "use strict";

  function escapeHtml(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function categoryBadgeClass(kategori) {
    switch (kategori) {
      case "Kebun Warga":
        return "gm-badge gm-badge-kebun";
      case "KWT/Komunitas":
        return "gm-badge gm-badge-kwt";
      case "Instalasi Hidroponik":
        return "gm-badge gm-badge-hidro";
      case "Kios Sarana Tani":
        return "gm-badge gm-badge-kios";
      default:
        return "gm-badge";
    }
  }

  function pinClass(kategori) {
    switch (kategori) {
      case "Kebun Warga":
        return "gm-pin-kebun";
      case "KWT/Komunitas":
        return "gm-pin-kwt";
      case "Instalasi Hidroponik":
        return "gm-pin-hidro";
      case "Kios Sarana Tani":
        return "gm-pin-kios";
      default:
        return "gm-pin-kebun";
    }
  }

  function statusBadgeClass(status) {
    switch (status) {
      case "Disetujui":
      case "Tersedia":
        return "gm-badge gm-status-disetujui";
      case "Menunggu":
      case "Terbatas":
        return "gm-badge gm-status-menunggu";
      case "Perlu Revisi":
        return "gm-badge gm-status-revisi";
      case "Ditolak":
      case "Habis":
        return "gm-badge gm-status-ditolak";
      default:
        return "gm-badge";
    }
  }

  function renderCategoryBadge(kategori) {
    const ic = global.GreenMapIcons
      ? global.GreenMapIcons.icon(global.GreenMapIcons.categoryIconName(kategori), 13)
      : "";
    return `<span class="${categoryBadgeClass(kategori)}">${ic}<span>${escapeHtml(kategori)}</span></span>`;
  }

  function renderStatusBadge(status) {
    return `<span class="${statusBadgeClass(status)}">${escapeHtml(status)}</span>`;
  }

  function buildWhatsAppUrl(nomor, pesan) {
    const clean = String(nomor || "").replace(/\D/g, "");
    if (!clean) return "";
    const text = encodeURIComponent(pesan || "Halo, saya melihat informasi kebun di Palopo GreenMap.");
    return `https://wa.me/${clean}?text=${text}`;
  }

  function showToast(message, variant) {
    let container = document.getElementById("gm-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "gm-toast-container";
      container.className = "gm-toast-container";
      container.setAttribute("aria-live", "polite");
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    const cls = variant === "error" ? "gm-toast gm-toast-error" : variant === "success" ? "gm-toast gm-toast-success" : "gm-toast";
    toast.className = cls;
    toast.setAttribute("role", "status");
    toast.innerHTML = `<span>${escapeHtml(message)}</span><button type="button" class="btn-close btn-close-white btn-sm" aria-label="Tutup notifikasi"></button>`;
    const closeBtn = toast.querySelector("button");
    closeBtn.addEventListener("click", function () {
      toast.remove();
    });
    container.appendChild(toast);
    setTimeout(function () {
      if (toast.parentNode) toast.remove();
    }, 4200);
  }

  function attachImgFallback(img) {
    if (!img) return;
    img.addEventListener("error", function () {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      img.src = "assets/img/hero-kebun.jpg";
      img.alt = "Foto ilustrasi alternatif Palopo GreenMap";
    });
  }

  function renderShell(activePage) {
    const Icons = global.GreenMapIcons;
    const Store = global.GreenMapStore;
    const user = Store ? Store.getCurrentUser() : null;

    const navItems = [
      { id: "beranda", label: "Beranda", href: "index.html" },
      { id: "peta", label: "Peta Persebaran", href: "peta.html" },
      { id: "katalog", label: "Katalog Pertanian", href: "katalog.html" },
      { id: "panduan", label: "Panduan Budidaya", href: "panduan.html" },
      { id: "statistik", label: "Statistik", href: "statistik.html" },
      { id: "tentang", label: "Tentang Kami", href: "tentang.html" }
    ];

    const navLinksHtml = navItems
      .map(
        (item) =>
          `<li class="nav-item"><a class="nav-link gm-nav-link ${
            activePage === item.id ? "active" : ""
          }" href="${item.href}" ${activePage === item.id ? 'aria-current="page"' : ""}>${item.label}</a></li>`
      )
      .join("");

    let authAreaHtml = "";
    if (user) {
      const dashHref = user.role === "admin" ? "dashboard-admin.html" : "dashboard-kontributor.html";
      const roleLabel = user.role === "admin" ? "Dashboard Admin" : "Dashboard Saya";
      authAreaHtml = `
        <div class="d-flex flex-wrap align-items-center gap-2 mt-2 mt-lg-0">
          <a href="${dashHref}" class="btn-gm-primary btn-gm-sm">${Icons.icon("user", 16)}<span>${escapeHtml(roleLabel)}</span></a>
          <button type="button" id="gm-logout-btn" class="btn-gm-ghost btn-gm-sm">Keluar</button>
        </div>
      `;
    } else {
      authAreaHtml = `
        <div class="d-flex align-items-center gap-2 mt-2 mt-lg-0">
          <a href="auth.html" class="btn-gm-primary btn-gm-sm">${Icons.icon("user", 16)}<span>Login / Daftar</span></a>
        </div>
      `;
    }

    const headerMount = document.getElementById("gm-header-mount");
    if (headerMount) {
      headerMount.innerHTML = `
        <a href="#main-content" class="gm-skip-link">Lewati ke konten utama</a>
        <div class="gm-proto-strip">
          <div class="container-xxl d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span><strong>Mode Prototipe:</strong> Seluruh titik, foto, dan angka saat ini berlabel <em>Data Contoh (Dummy Data)</em> yang tersimpan di browser Anda.</span>
            <a href="tentang.html#status-prototipe" class="text-decoration-underline" style="color: var(--gm-deep-forest); font-weight: 600;">Pelajari sumber data</a>
          </div>
        </div>
        <header>
          <nav class="navbar navbar-expand-lg gm-navbar" aria-label="Navigasi utama">
            <div class="container-xxl">
              <a class="gm-brand" href="index.html">
                <span class="gm-brand-mark">${Icons.icon("brand-leaf-pin", 20)}</span>
                <span>
                  Palopo GreenMap
                  <span class="gm-brand-sub">Petakan Potensi, Tumbuhkan Ketahanan Pangan</span>
                </span>
              </a>
              <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#gmNavbarNav" aria-controls="gmNavbarNav" aria-expanded="false" aria-label="Buka menu navigasi">
                <span class="navbar-toggler-icon"></span>
              </button>
              <div class="collapse navbar-collapse" id="gmNavbarNav">
                <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
                  ${navLinksHtml}
                </ul>
                ${authAreaHtml}
              </div>
            </div>
          </nav>
        </header>
      `;

      const logoutBtn = document.getElementById("gm-logout-btn");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
          Store.logout();
          showToast("Anda telah keluar dari akun.", "success");
          setTimeout(function () {
            window.location.href = "index.html";
          }, 500);
        });
      }
    }

    const footerMount = document.getElementById("gm-footer-mount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="gm-footer">
          <div class="container-xxl">
            <div class="row g-4">
              <div class="col-lg-5">
                <div class="d-flex align-items-center gap-2 mb-3">
                  <span class="gm-brand-mark" style="background: var(--gm-fresh); color: var(--gm-deep-forest);">${Icons.icon("brand-leaf-pin", 20)}</span>
                  <div>
                    <strong class="text-white fs-5 d-block">Palopo GreenMap</strong>
                    <span class="small" style="color:#C3D6C6;">Kota Palopo, Sulawesi Selatan</span>
                  </div>
                </div>
                <p class="small mb-2" style="color:#D2E3D4; max-width: 44ch;">
                  Platform WebGIS berbasis komunitas untuk memetakan kebun pekarangan produktif, Kelompok Wanita Tani (KWT), instalasi hidroponik, dan kios sarana tani di Kota Palopo.
                </p>
                <p class="small mb-0" style="color:#B4CCB7;">
                  Tagline: "Petakan Potensi, Tumbuhkan Ketahanan Pangan."
                </p>
              </div>
              <div class="col-6 col-md-4 col-lg-2">
                <h3>Jelajah</h3>
                <ul class="list-unstyled mb-0">
                  <li><a href="index.html">Beranda</a></li>
                  <li><a href="peta.html">Peta Persebaran</a></li>
                  <li><a href="katalog.html">Katalog Pertanian</a></li>
                  <li><a href="panduan.html">Panduan Budidaya</a></li>
                </ul>
              </div>
              <div class="col-6 col-md-4 col-lg-2">
                <h3>Partisipasi</h3>
                <ul class="list-unstyled mb-0">
                  <li><a href="statistik.html">Statistik Data</a></li>
                  <li><a href="tentang.html">Tentang Kami</a></li>
                  <li><a href="auth.html">Login / Daftar</a></li>
                  <li><a href="dashboard-kontributor.html">Kirim Kontribusi</a></li>
                </ul>
              </div>
              <div class="col-md-4 col-lg-3">
                <h3>Layanan Teknis Peta</h3>
                <p class="small mb-2" style="color:#D2E3D4;">
                  Peta dasar oleh OpenStreetMap melalui Leaflet.js. Perhitungan rute perjalanan menggunakan OSRM. Grafik data menggunakan Chart.js.
                </p>
                <p class="small mb-0" style="color:#B4CCB7;">
                  Kontak redaksi prototipe: admin@palopogreenmap.id
                </p>
              </div>
            </div>
            <div class="gm-footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
              <span>Palopo GreenMap, Proyek WebGIS Ketahanan Pangan Rumah Tangga.</span>
              <span>Seluruh data awal pada prototipe ini berstatus Data Contoh (Dummy Data).</span>
            </div>
          </div>
        </footer>
      `;
    }
  }

  function exportFileDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  global.GreenMapUI = {
    escapeHtml,
    categoryBadgeClass,
    pinClass,
    statusBadgeClass,
    renderCategoryBadge,
    renderStatusBadge,
    buildWhatsAppUrl,
    showToast,
    attachImgFallback,
    renderShell,
    exportFileDownload
  };
})(window);
