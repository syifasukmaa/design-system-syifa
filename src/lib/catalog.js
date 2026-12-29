import ActionNavigationDemos from "../components/demos/ActionNavigationDemos.svelte";
import FormInputDemos from "../components/demos/FormInputDemos.svelte";
import SelectDateDemos from "../components/demos/SelectDateDemos.svelte";
import OverlayDemos from "../components/demos/OverlayDemos.svelte";
import FeedbackDataDemos from "../components/demos/FeedbackDataDemos.svelte";
import LayoutDisclosureDemos from "../components/demos/LayoutDisclosureDemos.svelte";
import ContentMediaDemos from "../components/demos/ContentMediaDemos.svelte";
import ConversationDemos from "../components/demos/ConversationDemos.svelte";
import { getPreset } from "./variants.js";
import CheckboxDemo from "../components/examples/CheckboxDemo.svelte";
import checkboxSource from "../components/examples/CheckboxDemo.svelte?raw";
import SwitchDemo from "../components/examples/SwitchDemo.svelte";
import switchSource from "../components/examples/SwitchDemo.svelte?raw";
import NavbarDemo from "../components/examples/NavbarDemo.svelte";
import navbarSource from "../components/examples/NavbarDemo.svelte?raw";
import FooterDemo from "../components/examples/FooterDemo.svelte";
import footerSource from "../components/examples/FooterDemo.svelte?raw";
import actionSource from "../components/demos/ActionNavigationDemos.svelte?raw";
import formSource from "../components/demos/FormInputDemos.svelte?raw";
import selectSource from "../components/demos/SelectDateDemos.svelte?raw";
import overlaySource from "../components/demos/OverlayDemos.svelte?raw";
import feedbackSource from "../components/demos/FeedbackDataDemos.svelte?raw";
import layoutSource from "../components/demos/LayoutDisclosureDemos.svelte?raw";
import contentSource from "../components/demos/ContentMediaDemos.svelte?raw";
import conversationSource from "../components/demos/ConversationDemos.svelte?raw";
import iconSource from "../components/ui/Icon.svelte?raw";
import { ICON_MAP } from "./icons.js";

import qoriCssRaw from "../themes/qori-tilawah.css?raw";
import portofolioCssRaw from "../themes/portofolio.css?raw";
import readingBookCssRaw from "../themes/reading-book-tracker.css?raw";

export const qoriCss = qoriCssRaw.trim();
export const portofolioCss = portofolioCssRaw.trim();
export const readingBookCss = readingBookCssRaw.trim();

export const projectLinks = [
  { slug: "portofolio", label: "Portofolio (Astro)" },
  { slug: "reading-book-tracker", label: "Reading Book Tracker" },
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
  { slug: "checkbox", label: "Checkbox", group: CheckboxDemo, summary: "Kotak lembut dengan tanda centang yang jelas, label, dan target sentuh nyaman." },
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
  { slug: "footer", label: "Footer", group: FooterDemo, summary: "Penutup halaman khas Syifa: identitas, navigasi ringkas, kembali ke atas, dan hak cipta. Susunannya menyesuaikan desktop, tablet, dan ponsel." },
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
  { slug: "navigation-menu", label: "Navbar landing", group: NavbarDemo, summary: "Lima tujuan berikon dengan proyek di tengah yang terangkat, mengikuti struktur portofolio Syifa." },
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
  { slug: "switch", label: "Switch", group: SwitchDemo, summary: "Sakelar dengan lintasan membulat, thumb bulat, dan transisi singkat yang mengikuti preferensi gerak." },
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
  const standalone = { checkbox: checkboxSource, switch: switchSource, "navigation-menu": navbarSource, footer: footerSource };
  if (standalone[slug]) return standalone[slug].trim();
  const sources = new Map([
    [ActionNavigationDemos, actionSource], [FormInputDemos, formSource],
    [SelectDateDemos, selectSource], [OverlayDemos, overlaySource],
    [FeedbackDataDemos, feedbackSource], [LayoutDisclosureDemos, layoutSource],
    [ContentMediaDemos, contentSource], [ConversationDemos, conversationSource],
  ]);
  const source = sources.get(componentPages[slug].DemoGroup);
  const scriptEnd = source.indexOf('</script>') + '</script>'.length;
  const branches = [...source.matchAll(/^\{(?:#if|:else if) slug === "([^"]+)"\}/gm)];
  const index = branches.findIndex((branch) => branch[1] === slug);
  const branch = branches[index];
  const markup = source.slice(branch.index + branch[0].length, branches[index + 1]?.index ?? source.lastIndexOf('{/if}'));
  return `${source.slice(0, scriptEnd)}\n${markup}`
    .replace('"../ui/Icon.svelte"', '"./Icon.svelte"')
    .replace('import { getPreset } from "../../lib/variants.js";', `const getPreset = () => (${JSON.stringify(p, null, 2)});`)
    .replace('let { slug, preset = "minimal" } = $props();', `let { slug = "${slug}", preset = "${presetId}" } = $props();`)
    .trim();
}

export function getComponentDependencies(slug, presetId) {
  if (!getComponentSnippet(slug, presetId).includes('import Icon')) return [];
  return [{
    name: "Icon.svelte",
    code: iconSource.replace('import { ICON_MAP } from "../../lib/icons.js";', `const ICON_MAP = ${JSON.stringify(ICON_MAP, null, 2)};`).trim(),
  }];
}
