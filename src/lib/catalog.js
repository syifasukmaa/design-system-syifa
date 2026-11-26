import ActionNavigationDemos from "../components/demos/ActionNavigationDemos.svelte";
import FormInputDemos from "../components/demos/FormInputDemos.svelte";
import SelectDateDemos from "../components/demos/SelectDateDemos.svelte";
import OverlayDemos from "../components/demos/OverlayDemos.svelte";
import FeedbackDataDemos from "../components/demos/FeedbackDataDemos.svelte";
import LayoutDisclosureDemos from "../components/demos/LayoutDisclosureDemos.svelte";
import ContentMediaDemos from "../components/demos/ContentMediaDemos.svelte";
import ConversationDemos from "../components/demos/ConversationDemos.svelte";
import { getPreset } from "./variants.js";

import qoriCssRaw from "../themes/qori-tilawah.css?raw";
import portofolioCssRaw from "../themes/portofolio.css?raw";
import kantorCssRaw from "../themes/kantor.css?raw";

export const qoriCss = qoriCssRaw.trim();
export const portofolioCss = portofolioCssRaw.trim();
export const kantorCss = kantorCssRaw.trim();

export const projectLinks = [
  { slug: "portofolio", label: "Portofolio (Astro)" },
  { slug: "kantor", label: "Kantor (Super Backoffice)" },
  { slug: "qori-tilawah", label: "Qori Tilawah" },
];

const RAW_COMPONENTS = [
  { slug: "accordion", label: "Accordion", group: LayoutDisclosureDemos, summary: "Daftar lipat interaktif berbasis elemen details dan summary." },
  { slug: "alert", label: "Alert", group: FeedbackDataDemos, summary: "Pesan status berhasil, peringatan, dan bahaya dengan ikon dan teks jelas." },
  { slug: "alert-dialog", label: "Alert Dialog", group: OverlayDemos, summary: "Dialog konfirmasi untuk aksi berisiko tinggi yang tidak bisa dibatalkan." },
  { slug: "aspect-ratio", label: "Aspect Ratio", group: LayoutDisclosureDemos, summary: "Pembungkus media dengan rasio lebar-tinggi konsisten." },
  { slug: "attachment", label: "Attachment", group: ContentMediaDemos, summary: "Daftar berkas lampiran dengan ukuran dan tombol hapus." },
  { slug: "avatar", label: "Avatar", group: ContentMediaDemos, summary: "Identitas visual pengguna dengan inisial atau ikon fallback." },
  { slug: "badge", label: "Badge", group: FeedbackDataDemos, summary: "Label status singkat dengan warna semantik dan kontras tinggi." },
  { slug: "breadcrumb", label: "Breadcrumb", group: ActionNavigationDemos, summary: "Jejak navigasi hierarki halaman saat ini." },
  { slug: "bubble", label: "Bubble", group: ConversationDemos, summary: "Gelembung percakapan untuk balasan sistem dan pengguna." },
  { slug: "button", label: "Button", group: ActionNavigationDemos, summary: "Tombol aksi utama, sekunder, outline, ghost, dan tombol berikon." },
  { slug: "button-group", label: "Button Group", group: ActionNavigationDemos, summary: "Kelompok tombol bersebelahan untuk pilihan saling berkaitan." },
  { slug: "calendar", label: "Calendar", group: SelectDateDemos, summary: "Pemilih tanggal bulanan dengan angka tabular yang rapi." },
  { slug: "card", label: "Card", group: LayoutDisclosureDemos, summary: "Wadah informasi dasar dan kartu metrik lintas proyek." },
  { slug: "carousel", label: "Carousel", group: LayoutDisclosureDemos, summary: "Penampil slide bergantian dengan kontrol navigasi jelas." },
  { slug: "chart", label: "Chart", group: FeedbackDataDemos, summary: "Visualisasi data sederhana berbasis token warna tema aktif." },
  { slug: "checkbox", label: "Checkbox", group: FormInputDemos, summary: "Pilihan ganda dengan target sentuh nyaman dan label jelas." },
  { slug: "code-block", label: "Code Block", group: ContentMediaDemos, summary: "Blok kode monospace dengan tombol salin cepat." },
  { slug: "collapsible", label: "Collapsible", group: LayoutDisclosureDemos, summary: "Panel tunggal yang dapat diperluas atau disembunyikan." },
  { slug: "combobox", label: "Combobox", group: SelectDateDemos, summary: "Input pencarian sekaligus pemilih opsi dari daftar." },
  { slug: "command", label: "Command", group: SelectDateDemos, summary: "Palet perintah cepat dengan pencarian dan pintasan keyboard." },
  { slug: "context-menu", label: "Context Menu", group: OverlayDemos, summary: "Menu aksi kontekstual yang muncul lewat klik kanan atau tombol." },
  { slug: "data-table", label: "Data Table", group: FeedbackDataDemos, summary: "Tabel data interaktif dengan pencarian dan pengurutan kolom." },
  { slug: "date-picker", label: "Date Picker", group: SelectDateDemos, summary: "Tombol pemicu kalender untuk memilih tanggal secara ringkas." },
  { slug: "dialog", label: "Dialog", group: OverlayDemos, summary: "Modal berbasis elemen dialog bawaan browser dengan fokus terjaga." },
  { slug: "direction", label: "Direction", group: LayoutDisclosureDemos, summary: "Pengatur arah teks LTR dan RTL untuk konten multibahasa." },
  { slug: "drawer", label: "Drawer", group: OverlayDemos, summary: "Panel geser dari bawah yang nyaman di layar ponsel." },
  { slug: "dropdown-menu", label: "Dropdown Menu", group: OverlayDemos, summary: "Menu daftar aksi yang terbuka dari tombol pemicu." },
  { slug: "empty", label: "Empty", group: FeedbackDataDemos, summary: "Tampilan keadaan kosong dengan penjelasan dan aksi utama." },
  { slug: "field", label: "Field", group: FormInputDemos, summary: "Kombinasi label, input, petunjuk, dan validasi dalam satu kesatuan." },
  { slug: "hover-card", label: "Hover Card", group: OverlayDemos, summary: "Kartu pratinjau ringkas saat pengguna menyorot tautan atau nama." },
  { slug: "input", label: "Input", group: FormInputDemos, summary: "Kolom teks standar dengan fokus keyboard yang jelas." },
  { slug: "input-group", label: "Input Group", group: FormInputDemos, summary: "Input yang digabung dengan awalan atau akhiran teks." },
  { slug: "input-otp", label: "Input OTP", group: FormInputDemos, summary: "Kotak masukan kode verifikasi angka per digit." },
  { slug: "item", label: "Item", group: ContentMediaDemos, summary: "Baris daftar serbaguna dengan ikon, judul, dan keterangan." },
  { slug: "kbd", label: "Kbd", group: ContentMediaDemos, summary: "Penanda tombol pintasan keyboard yang mudah dikenali." },
  { slug: "label", label: "Label", group: FormInputDemos, summary: "Label teks semantik yang terhubung ke kontrol formulir." },
  { slug: "marker", label: "Marker", group: ContentMediaDemos, summary: "Titik indikator status yang selalu disertai label teks." },
  { slug: "menubar", label: "Menubar", group: ActionNavigationDemos, summary: "Bilah menu aplikasi desktop dengan sub-menu perintah." },
  { slug: "message", label: "Message", group: ConversationDemos, summary: "Blok pesan lengkap dengan identitas pengirim dan stempel waktu." },
  { slug: "message-scroller", label: "Message Scroller", group: ConversationDemos, summary: "Area daftar pesan yang otomatis menggulir ke pesan terbaru." },
  { slug: "native-select", label: "Native Select", group: SelectDateDemos, summary: "Elemen select bawaan browser dengan gaya token Syifa." },
  { slug: "navigation-menu", label: "Navigation Menu", group: ActionNavigationDemos, summary: "Navigasi antar bagian utama dengan panel ringkasan." },
  { slug: "pagination", label: "Pagination", group: ActionNavigationDemos, summary: "Navigasi perpindahan halaman daftar atau tabel." },
  { slug: "popover", label: "Popover", group: OverlayDemos, summary: "Panel mengambang ringan untuk pengaturan atau info tambahan." },
  { slug: "progress", label: "Progress", group: FeedbackDataDemos, summary: "Indikator kemajuan proses dengan angka persentase." },
  { slug: "questionnaire", label: "Questionnaire", group: SelectDateDemos, summary: "Alur pertanyaan bertahap untuk mengumpulkan pilihan pengguna." },
  { slug: "radio-group", label: "Radio Group", group: FormInputDemos, summary: "Pilihan tunggal berbentuk kartu atau daftar yang mudah dipilih." },
  { slug: "resizable", label: "Resizable", group: LayoutDisclosureDemos, summary: "Dua panel berdampingan dengan rasio lebar yang dapat diatur." },
  { slug: "scroll-area", label: "Scroll Area", group: LayoutDisclosureDemos, summary: "Wadah konten panjang dengan tinggi terbatas dan gulir internal." },
  { slug: "select", label: "Select", group: SelectDateDemos, summary: "Pemilih opsi kustom dengan daftar dropdown interaktif." },
  { slug: "separator", label: "Separator", group: LayoutDisclosureDemos, summary: "Garis pemisah horizontal atau vertikal antar kelompok konten." },
  { slug: "sheet", label: "Sheet", group: OverlayDemos, summary: "Panel samping untuk formulir cepat atau detail item." },
  { slug: "sidebar", label: "Sidebar", group: ActionNavigationDemos, summary: "Navigasi samping yang dapat diciutkan dan diperluas." },
  { slug: "skeleton", label: "Skeleton", group: FeedbackDataDemos, summary: "Placeholder pemuatan konten agar tata letak tidak meloncat." },
  { slug: "slider", label: "Slider", group: FormInputDemos, summary: "Penggeser nilai numerik dengan umpan balik langsung." },
  { slug: "spinner", label: "Spinner", group: FeedbackDataDemos, summary: "Indikator proses berjalan untuk tombol maupun halaman." },
  { slug: "switch", label: "Switch", group: FormInputDemos, summary: "Sakelar hidup/mati yang langsung menerapkan perubahan." },
  { slug: "table", label: "Table", group: FeedbackDataDemos, summary: "Tabel dasar dengan pembungkus gulir horizontal untuk ponsel." },
  { slug: "tabs", label: "Tabs", group: ActionNavigationDemos, summary: "Perpindahan panel konten dalam satu ruang yang sama." },
  { slug: "textarea", label: "Textarea", group: FormInputDemos, summary: "Kolom teks multibaris dengan penghitung karakter." },
  { slug: "toast", label: "Toast", group: FeedbackDataDemos, summary: "Notifikasi singkat mengambang setelah aksi selesai." },
  { slug: "toggle", label: "Toggle", group: ActionNavigationDemos, summary: "Tombol dua keadaan (aktif/nonaktif) dengan aria-pressed." },
  { slug: "toggle-group", label: "Toggle Group", group: ActionNavigationDemos, summary: "Sekumpulan tombol toggle untuk opsi format atau filter." },
  { slug: "tooltip", label: "Tooltip", group: OverlayDemos, summary: "Keterangan singkat saat elemen disorot atau difokuskan." },
  { slug: "trace", label: "Trace", group: ConversationDemos, summary: "Jejak langkah eksekusi proses beserta durasi dan statusnya." },
  { slug: "typography", label: "Typography", group: ContentMediaDemos, summary: "Hierarki judul, paragraf, dan teks monospace dari tema aktif." },
];

export const componentLinks = RAW_COMPONENTS.map(({ slug, label }) => ({ slug, label }));

export const componentPages = Object.fromEntries(
  RAW_COMPONENTS.map((item) => [
    item.slug,
    {
      slug: item.slug,
      title: item.label,
      summary: item.summary,
      DemoGroup: item.group,
    },
  ])
);

export function getComponentSnippet(slug, presetId) {
  const p = getPreset(presetId);
  const title = componentPages[slug]?.title ?? slug;
  return `<script>
  // ${title} — Preset: ${p.label} (Syifa Design System · Svelte 5)
  // Pastikan @import "./syifa.css" dan file tema proyek sudah dimuat.
  let active = $state(false);
</script>

<!-- Kelas dasar preset ${p.label} -->
<div class="${p.card} p-5 text-foreground">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-brand">${title}</p>
      <p class="mt-1 text-sm text-muted-foreground">
        Gaya ${p.label} (${p.recommendedFor}).
      </p>
    </div>
    <button
      type="button"
      class="${p.btnPrimary}"
      onclick={() => (active = !active)}
    >
      {active ? "Aktif" : "Coba ${title}"}
    </button>
  </div>
</div>`;
}
