/* ==========================================================================
   Palopo GreenMap: Auth (Login & Registration) Logic
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const Store = window.GreenMapStore;
    const UI = window.GreenMapUI;

    UI.renderShell("auth");

    const params = new URLSearchParams(window.location.search);
    const nextUrl = params.get("next");
    const existing = Store.getCurrentUser();
    if (existing) {
      window.location.href =
        nextUrl || (existing.role === "admin" ? "dashboard-admin.html" : "dashboard-kontributor.html");
      return;
    }

    const tabLogin = document.getElementById("tab-login-btn");
    const tabReg = document.getElementById("tab-register-btn");
    const loginForm = document.getElementById("login-form");
    const regForm = document.getElementById("register-form");
    const alertBox = document.getElementById("auth-alert");
    const regKec = document.getElementById("reg-kecamatan");

    Store.KECAMATAN_LIST.forEach((k) => {
      regKec.insertAdjacentHTML("beforeend", `<option value="${UI.escapeHtml(k)}">${UI.escapeHtml(k)}</option>`);
    });

    function showAlert(msg, isError) {
      alertBox.className = isError ? "gm-state-error mb-3 small" : "gm-panel-pale p-3 mb-3 small";
      alertBox.textContent = msg;
      alertBox.classList.remove("d-none");
    }

    function switchTab(mode) {
      alertBox.classList.add("d-none");
      if (mode === "register") {
        loginForm.classList.add("d-none");
        regForm.classList.remove("d-none");
        tabReg.className = "btn-gm-primary btn-gm-sm flex-grow-1";
        tabLogin.className = "btn-gm-ghost btn-gm-sm flex-grow-1";
        tabReg.setAttribute("aria-selected", "true");
        tabLogin.setAttribute("aria-selected", "false");
      } else {
        regForm.classList.add("d-none");
        loginForm.classList.remove("d-none");
        tabLogin.className = "btn-gm-primary btn-gm-sm flex-grow-1";
        tabReg.className = "btn-gm-ghost btn-gm-sm flex-grow-1";
        tabLogin.setAttribute("aria-selected", "true");
        tabReg.setAttribute("aria-selected", "false");
      }
    }

    tabLogin.addEventListener("click", () => switchTab("login"));
    tabReg.addEventListener("click", () => switchTab("register"));
    if (params.get("tab") === "register") switchTab("register");

    // Password toggle
    const pwInput = document.getElementById("login-password");
    const togglePwBtn = document.getElementById("toggle-login-pw");
    togglePwBtn.addEventListener("click", function () {
      const isHidden = pwInput.type === "password";
      pwInput.type = isHidden ? "text" : "password";
      togglePwBtn.textContent = isHidden ? "Sembunyi" : "Lihat";
    });

    // Demo quick-fill buttons
    document.getElementById("demo-fill-kontributor").addEventListener("click", function () {
      document.getElementById("login-email").value = "kontributor@palopogreenmap.id";
      document.getElementById("login-password").value = "demo123";
    });

    document.getElementById("demo-fill-admin").addEventListener("click", function () {
      document.getElementById("login-email").value = "admin@palopogreenmap.id";
      document.getElementById("login-password").value = "admin123";
    });

    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      if (!email || !password) {
        showAlert("Email dan kata sandi wajib diisi.", true);
        return;
      }
      const res = Store.login(email, password);
      if (!res.ok) {
        showAlert(res.error, true);
        return;
      }
      UI.showToast(`Selamat datang, ${res.user.nama}`, "success");
      setTimeout(function () {
        window.location.href =
          nextUrl || (res.user.role === "admin" ? "dashboard-admin.html" : "dashboard-kontributor.html");
      }, 400);
    });

    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const res = Store.register({
        nama: document.getElementById("reg-nama").value,
        email: document.getElementById("reg-email").value,
        kecamatan: regKec.value,
        nomor_wa: document.getElementById("reg-wa").value,
        password: document.getElementById("reg-password").value
      });
      if (!res.ok) {
        showAlert(res.error, true);
        return;
      }
      UI.showToast("Registrasi berhasil! Mengarahkan ke Dashboard Kontributor...", "success");
      setTimeout(function () {
        window.location.href = "dashboard-kontributor.html";
      }, 500);
    });
  });
})();
