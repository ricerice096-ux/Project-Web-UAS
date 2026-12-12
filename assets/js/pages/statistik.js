/* ==========================================================================
   Palopo GreenMap: Statistik Dashboard Page Logic (Chart.js + Exports)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;
    const Icons = window.GreenMapIcons;

    UI.renderShell("statistik");

    const btnCsv = document.getElementById("btn-export-csv");
    const btnJson = document.getElementById("btn-export-json");
    const btnGeo = document.getElementById("btn-export-geojson");

    btnCsv.innerHTML = `${Icons.icon("download", 15)}<span>Ekspor CSV</span>`;
    btnJson.innerHTML = `${Icons.icon("download", 15)}<span>Ekspor JSON</span>`;
    btnGeo.innerHTML = `${Icons.icon("download", 15)}<span>Ekspor GeoJSON</span>`;

    const locations = Store.getPublicLocations();
    const catalog = Store.getPublicCatalog();

    // KPI computations
    const totalArea = locations.reduce((acc, l) => acc + (Number(l.estimasi_luas_m2) || 0), 0);
    const activeKecamatan = new Set(locations.map((l) => l.kecamatan)).size;

    document.getElementById("kpi-lokasi").textContent = locations.length;
    document.getElementById("kpi-luas").textContent = `${totalArea.toLocaleString("id-ID")} m²`;
    document.getElementById("kpi-kecamatan").textContent = `${activeKecamatan} / ${Store.KECAMATAN_LIST.length}`;
    document.getElementById("kpi-katalog").textContent = catalog.length;

    // Export Buttons
    btnCsv.addEventListener("click", function () {
      UI.exportFileDownload("palopo-greenmap-lokasi.csv", Store.toCSV(locations), "text/csv;charset=utf-8;");
      UI.showToast("File CSV berhasil diunduh.", "success");
    });

    btnJson.addEventListener("click", function () {
      UI.exportFileDownload(
        "palopo-greenmap-lokasi.json",
        JSON.stringify(locations, null, 2),
        "application/json;charset=utf-8;"
      );
      UI.showToast("File JSON berhasil diunduh.", "success");
    });

    btnGeo.addEventListener("click", function () {
      UI.exportFileDownload(
        "palopo-greenmap-lokasi.geojson",
        JSON.stringify(Store.toGeoJSON(locations), null, 2),
        "application/geo+json;charset=utf-8;"
      );
      UI.showToast("File GeoJSON berhasil diunduh.", "success");
    });

    if (!locations.length) {
      document.getElementById("statistik-empty").classList.remove("d-none");
      document.getElementById("statistik-charts-area").classList.add("d-none");
      return;
    }

    // Table Summary
    const tbody = document.getElementById("statistik-table-body");
    tbody.innerHTML = locations
      .map(
        (loc) => `
      <tr>
        <td><code>${UI.escapeHtml(loc.id_kebun)}</code></td>
        <td>
          <a href="detail-kebun.html?id=${encodeURIComponent(loc.id_kebun)}" class="fw-semibold text-decoration-none">
            ${UI.escapeHtml(loc.nama_lokasi_pengelola)}
          </a>
        </td>
        <td>${UI.renderCategoryBadge(loc.kategori_objek)}</td>
        <td>${UI.escapeHtml(loc.kecamatan)}</td>
        <td>${UI.escapeHtml(loc.metode_budidaya)}</td>
        <td>${Number(loc.estimasi_luas_m2 || 0).toLocaleString("id-ID")}</td>
        <td>${UI.escapeHtml(loc.status_panen)}</td>
      </tr>
    `
      )
      .join("");

    // Chart.js Visualizations
    if (typeof window.Chart === "undefined") {
      UI.showToast("Library grafik Chart.js gagal dimuat.", "error");
      return;
    }

    Chart.defaults.font.family = '"Inter", system-ui, sans-serif';
    Chart.defaults.color = "#252B25";

    // 1. Kategori Objek
    const catCounts = Store.KATEGORI_OBJEK.map(
      (k) => locations.filter((l) => l.kategori_objek === k).length
    );
    new Chart(document.getElementById("chart-kategori"), {
      type: "doughnut",
      data: {
        labels: Store.KATEGORI_OBJEK,
        datasets: [
          {
            data: catCounts,
            backgroundColor: ["#245C36", "#4F853B", "#1E6B7B", "#B97819"],
            borderColor: "#FFFFFF",
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom" }
        }
      }
    });

    // 2. Metode Budidaya
    const methodCounts = Store.METODE_BUDIDAYA.map(
      (m) => locations.filter((l) => l.metode_budidaya === m).length
    );
    new Chart(document.getElementById("chart-metode"), {
      type: "bar",
      data: {
        labels: Store.METODE_BUDIDAYA,
        datasets: [
          {
            label: "Jumlah Lokasi",
            data: methodCounts,
            backgroundColor: "#245C36",
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 1 } }
        }
      }
    });

    // 3. Persebaran Kecamatan (9 Kecamatan)
    const kecCounts = Store.KECAMATAN_LIST.map(
      (kec) => locations.filter((l) => l.kecamatan === kec).length
    );
    new Chart(document.getElementById("chart-kecamatan"), {
      type: "bar",
      data: {
        labels: Store.KECAMATAN_LIST,
        datasets: [
          {
            label: "Lokasi Disetujui",
            data: kecCounts,
            backgroundColor: "#4F853B",
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 1 } }
        }
      }
    });

    // 4. Komoditas Utama (Top 6 tokens split by comma)
    const commMap = {};
    locations.forEach((loc) => {
      String(loc.komoditas_utama || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((c) => {
          commMap[c] = (commMap[c] || 0) + 1;
        });
    });
    const sortedComm = Object.entries(commMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    new Chart(document.getElementById("chart-komoditas"), {
      type: "bar",
      data: {
        labels: sortedComm.map((x) => x[0]),
        datasets: [
          {
            label: "Frekuensi Lokasi",
            data: sortedComm.map((x) => x[1]),
            backgroundColor: "#78A942",
            borderRadius: 6
          }
        ]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { beginAtZero: true, ticks: { stepSize: 1 } }
        }
      }
    });
  });
})();
