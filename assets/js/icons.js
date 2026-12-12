/* ==========================================================================
   Palopo GreenMap: Domain SVG Icon Library
   Consistent 1.75px stroke agricultural & WebGIS icon primitives.
   ========================================================================== */
(function (global) {
  "use strict";

  const SVG_ATTRS = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  const PATHS = {
    "brand-leaf-pin":
      '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><path d="M9.5 11.5c0-2.2 1.8-3.5 4.5-3.5 0 2.7-1.3 4.5-3.5 4.5-.4 0-.7-.1-1-.2Z"/>',
    "cat-kebun":
      '<path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12c-3.2 0-5.5-2-5.5-5.5 3.3 0 5.5 2 5.5 5.5Z"/><path d="M12 14c3.2 0 5.5-2 5.5-5.5-3.3 0-5.5 2-5.5 5.5Z"/>',
    "cat-kwt":
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a3.5 3.5 0 0 1 0 6.74"/>',
    "cat-hidro":
      '<path d="M12 2.5C12 2.5 6 9.3 6 14a6 6 0 0 0 12 0c0-4.7-6-11.5-6-11.5Z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
    "cat-kios":
      '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/>',
    "map-pin":
      '<path d="M12 21s6-5.3 6-10.5a6 6 0 1 0-12 0C6 15.7 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2"/>',
    "locate":
      '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',
    "route":
      '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H13a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3"/>',
    "search":
      '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
    "filter":
      '<path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z"/>',
    "whatsapp":
      '<path d="M20 11.5A8.5 8.5 0 0 1 7.6 19.1L3 20.5l1.4-4.4A8.5 8.5 0 1 1 20 11.5Z"/><path d="M9.5 9.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.5.9 1.3 1.7 2.2 2.2l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.6.3-1.9.4-3.7-.5-1.8-.9-3.3-2.5-4.1-4.3-.8-1.6-.6-2.8-.3-3.2Z"/>',
    "arrow-left":
      '<path d="m15 18-6-6 6-6"/>',
    "plus":
      '<path d="M12 5v14"/><path d="M5 12h14"/>',
    "download":
      '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>',
    "check":
      '<path d="m5 12 4.5 4.5L19 7"/>',
    "clock":
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    "alert":
      '<path d="M10.3 4.3 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    "edit":
      '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    "trash":
      '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6v14h12V6"/>',
    "user":
      '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
    "book":
      '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    "chart":
      '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
    "close":
      '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "refresh":
      '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
    "eye":
      '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>'
  };

  function icon(name, size, extraClass) {
    const px = size || 18;
    const path = PATHS[name] || PATHS["map-pin"];
    const cls = extraClass ? ` class="${extraClass}"` : "";
    return `<svg width="${px}" height="${px}" ${SVG_ATTRS}${cls}>${path}</svg>`;
  }

  function categoryIconName(kategori) {
    switch (kategori) {
      case "Kebun Warga":
        return "cat-kebun";
      case "KWT/Komunitas":
        return "cat-kwt";
      case "Instalasi Hidroponik":
        return "cat-hidro";
      case "Kios Sarana Tani":
        return "cat-kios";
      default:
        return "map-pin";
    }
  }

  global.GreenMapIcons = {
    icon: icon,
    categoryIconName: categoryIconName
  };
})(window);
