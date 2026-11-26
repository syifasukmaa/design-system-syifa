export const ICONS = [
  // Navigasi
  { name: "home", category: "Navigasi", paths: ['<path d="M3 10.5 12 3l9 7.5"/>', '<path d="M5 9.5V20h14V9.5"/>'] },
  { name: "menu", category: "Navigasi", paths: ['<path d="M4 6h16M4 12h16M4 18h16"/>'] },
  { name: "chevron-down", category: "Navigasi", paths: ['<path d="m6 9 6 6 6-6"/>'] },
  { name: "chevron-up", category: "Navigasi", paths: ['<path d="m18 15-6-6-6 6"/>'] },
  { name: "chevron-left", category: "Navigasi", paths: ['<path d="m15 18-6-6 6-6"/>'] },
  { name: "chevron-right", category: "Navigasi", paths: ['<path d="m9 18 6-6-6-6"/>'] },
  { name: "arrow-left", category: "Navigasi", paths: ['<path d="M19 12H5m7-7-7 7 7 7"/>'] },
  { name: "arrow-right", category: "Navigasi", paths: ['<path d="M5 12h14m-7-7 7 7-7 7"/>'] },
  { name: "external-link", category: "Navigasi", paths: ['<path d="M15 3h6v6M10 14 21 3"/>', '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'] },
  { name: "compass", category: "Navigasi", paths: ['<circle cx="12" cy="12" r="9"/>', '<polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/>'] },
  { name: "sidebar", category: "Navigasi", paths: ['<rect x="3" y="4" width="18" height="16" rx="2"/>', '<path d="M9 4v16"/>'] },
  { name: "layers", category: "Navigasi", paths: ['<polygon points="12 2 2 7 12 12 22 7 12 2"/>', '<polyline points="2 12 12 17 22 12"/>', '<polyline points="2 17 12 22 22 17"/>'] },

  // Aksi
  { name: "search", category: "Aksi", paths: ['<circle cx="11" cy="11" r="7"/>', '<path d="m20 20-3.5-3.5"/>'] },
  { name: "plus", category: "Aksi", paths: ['<path d="M12 5v14M5 12h14"/>'] },
  { name: "minus", category: "Aksi", paths: ['<path d="M5 12h14"/>'] },
  { name: "x", category: "Aksi", paths: ['<path d="M18 6 6 18M6 6l12 12"/>'] },
  { name: "check", category: "Aksi", paths: ['<path d="M20 6 9 17l-5-5"/>'] },
  { name: "copy", category: "Aksi", paths: ['<rect x="9" y="9" width="12" height="12" rx="2"/>', '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'] },
  { name: "edit", category: "Aksi", paths: ['<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>', '<path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z"/>'] },
  { name: "trash", category: "Aksi", paths: ['<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>', '<path d="M10 11v6M14 11v6"/>'] },
  { name: "download", category: "Aksi", paths: ['<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>'] },
  { name: "upload", category: "Aksi", paths: ['<path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>'] },
  { name: "filter", category: "Aksi", paths: ['<polygon points="22 3 2 3 10 12.5 10 19 14 21 14 12.5 22 3"/>'] },
  { name: "refresh", category: "Aksi", paths: ['<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/>', '<path d="M21 3v5h-5"/>'] },
  { name: "settings", category: "Aksi", paths: ['<circle cx="12" cy="12" r="3"/>', '<path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9c0 .7.4 1.3 1 1.5H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/>'] },
  { name: "sliders", category: "Aksi", paths: ['<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'] },

  // Status
  { name: "info", category: "Status", paths: ['<circle cx="12" cy="12" r="9"/>', '<path d="M12 16v-4M12 8h.01"/>'] },
  { name: "check-circle", category: "Status", paths: ['<circle cx="12" cy="12" r="9"/>', '<path d="m9 12 2 2 4-4"/>'] },
  { name: "alert-triangle", category: "Status", paths: ['<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>', '<path d="M12 9v4M12 17h.01"/>'] },
  { name: "alert-circle", category: "Status", paths: ['<circle cx="12" cy="12" r="9"/>', '<path d="M12 8v4M12 16h.01"/>'] },
  { name: "bell", category: "Status", paths: ['<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>', '<path d="M13.7 21a2 2 0 0 1-3.4 0"/>'] },
  { name: "shield", category: "Status", paths: ['<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>'] },
  { name: "lock", category: "Status", paths: ['<rect x="4" y="11" width="16" height="10" rx="2"/>', '<path d="M8 11V7a4 4 0 0 1 8 0v4"/>'] },
  { name: "sparkles", category: "Status", paths: ['<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/>', '<path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>'] },

  // Media & File
  { name: "file", category: "Media & File", paths: ['<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/>', '<path d="M14 2v6h6"/>'] },
  { name: "folder", category: "Media & File", paths: ['<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"/>'] },
  { name: "paperclip", category: "Media & File", paths: ['<path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'] },
  { name: "image", category: "Media & File", paths: ['<rect x="3" y="4" width="18" height="16" rx="2"/>', '<circle cx="8.5" cy="9.5" r="1.5"/>', '<path d="m21 15-5-5L5 20"/>'] },
  { name: "code", category: "Media & File", paths: ['<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'] },
  { name: "terminal", category: "Media & File", paths: ['<path d="m4 17 6-6-6-6M12 19h8"/>'] },
  { name: "calendar", category: "Media & File", paths: ['<rect x="3" y="5" width="18" height="16" rx="2"/>', '<path d="M16 3v4M8 3v4M3 10h18"/>'] },
  { name: "clock", category: "Media & File", paths: ['<circle cx="12" cy="12" r="9"/>', '<path d="M12 7v5l3 2"/>'] },

  // Komunikasi
  { name: "mail", category: "Komunikasi", paths: ['<rect x="3" y="5" width="18" height="14" rx="2"/>', '<path d="m3 7 9 6 9-6"/>'] },
  { name: "message", category: "Komunikasi", paths: ['<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>'] },
  { name: "send", category: "Komunikasi", paths: ['<path d="m22 2-7 20-4-9-9-4Z"/>', '<path d="M22 2 11 13"/>'] },
  { name: "user", category: "Komunikasi", paths: ['<circle cx="12" cy="8" r="4"/>', '<path d="M4 20a8 8 0 0 1 16 0"/>'] },
  { name: "users", category: "Komunikasi", paths: ['<circle cx="9" cy="8" r="3.5"/>', '<path d="M2 20a7 7 0 0 1 14 0"/>', '<circle cx="17" cy="9" r="2.5"/>', '<path d="M17 14a5 5 0 0 1 5 6"/>'] },
  { name: "share", category: "Komunikasi", paths: ['<circle cx="18" cy="5" r="3"/>', '<circle cx="6" cy="12" r="3"/>', '<circle cx="18" cy="19" r="3"/>', '<path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'] },

  // Antarmuka
  { name: "sun", category: "Antarmuka", paths: ['<circle cx="12" cy="12" r="4"/>', '<path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'] },
  { name: "moon", category: "Antarmuka", paths: ['<path d="M20.7 13A8.5 8.5 0 0 1 11 3.3 8.5 8.5 0 1 0 20.7 13Z"/>'] },
  { name: "palette", category: "Antarmuka", paths: ['<path d="M12 2a10 10 0 1 0 0 20 2.5 2.5 0 0 0 2.5-2.5c0-.6-.2-1.2-.6-1.6a1.5 1.5 0 0 1 1.1-2.4H17a5 5 0 0 0 5-5c0-4.7-4.5-8.5-10-8.5Z"/>', '<circle cx="7.5" cy="10.5" r="1"/>', '<circle cx="10.5" cy="7.5" r="1"/>', '<circle cx="15" cy="8" r="1"/>'] },
  { name: "eye", category: "Antarmuka", paths: ['<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>', '<circle cx="12" cy="12" r="3"/>'] },
  { name: "star", category: "Antarmuka", paths: ['<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>'] },
  { name: "bookmark", category: "Antarmuka", paths: ['<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/>'] },
  { name: "bar-chart", category: "Antarmuka", paths: ['<path d="M4 20h16M7 20v-7M12 20V6M17 20v-11"/>'] },
  { name: "table", category: "Antarmuka", paths: ['<rect x="3" y="4" width="18" height="16" rx="2"/>', '<path d="M3 10h18M9 4v16M15 4v16"/>'] },
  { name: "more-horizontal", category: "Antarmuka", paths: ['<circle cx="5" cy="12" r="1.5"/>', '<circle cx="12" cy="12" r="1.5"/>', '<circle cx="19" cy="12" r="1.5"/>'] },
  { name: "map-pin", category: "Antarmuka", paths: ['<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/>', '<circle cx="12" cy="10" r="2.5"/>'] },
  { name: "bold", category: "Antarmuka", paths: ['<path d="M6 4h8a4 4 0 0 1 0 8H6zM6 12h9a4 4 0 0 1 0 8H6z"/>'] },
  { name: "italic", category: "Antarmuka", paths: ['<path d="M19 4h-9M14 20H5M15 4 9 20"/>'] },
  { name: "underline", category: "Antarmuka", paths: ['<path d="M6 4v7a6 6 0 0 0 12 0V4M4 20h16"/>'] },
  { name: "command", category: "Antarmuka", paths: ['<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/>'] },
];

export const ICON_MAP = Object.fromEntries(ICONS.map((icon) => [icon.name, icon]));
export const ICON_CATEGORIES = ["Semua", ...new Set(ICONS.map((icon) => icon.category))];

export function getIconSvg(name, size = 20, strokeWidth = 1.8) {
  const icon = ICON_MAP[name];
  if (!icon) return "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon.paths.join("")}</svg>`;
}
