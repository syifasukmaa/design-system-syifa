<script>
  import Icon from "../ui/Icon.svelte";
  import { getPreset } from "../../lib/variants.js";

  let { slug, preset = "minimal" } = $props();
  let p = $derived(getPreset(preset));

  let inputVal = $state("");
  let searchVal = $state("");
  let passwordVal = $state("rahasia123");
  let showPassword = $state(false);
  let amountVal = $state("150000");
  let domainVal = $state("syifa-ui");
  let otp = $state(["4", "2", "", ""]);
  let note = $state("");
  let checkedItems = $state({ email: true, push: false });
  let plan = $state("proyek");
  let autoSave = $state(true);
  let volume = $state(65);
  let fieldEmail = $state("");
  let fieldSubmitted = $state(false);

  function handleOtpInput(index, event) {
    const val = event.currentTarget.value.replace(/\D/g, "").slice(-1);
    otp[index] = val;
    if (val && index < 3) {
      document.getElementById(`otp-box-${index + 1}`)?.focus();
    }
  }
</script>

{#if slug === "input"}
  <div class="grid gap-5 md:grid-cols-2">
    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-basic">Input Biasa</label>
      <input
        id="demo-input-basic"
        class={p.input}
        placeholder="Contoh: Super Backoffice"
        bind:value={inputVal}
      />
      <p class="text-xs text-muted-foreground">
        {inputVal ? `Isi: ${inputVal}` : "Input standar mengikuti gaya aktif."}
      </p>
    </div>

    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-icon">Input dengan Ikon Kiri</label>
      <div class="relative flex items-center">
        <span class="pointer-events-none absolute left-3.5 text-muted-foreground">
          <Icon name="search" size={16} />
        </span>
        <input
          id="demo-input-icon"
          class="{p.input} pl-10"
          placeholder="Cari nama komponen..."
          bind:value={searchVal}
        />
      </div>
      <p class="text-xs text-muted-foreground">Cocok untuk pencarian, email, atau nomor telepon.</p>
    </div>

    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-password">Input Password</label>
      <div class="relative flex items-center">
        <span class="pointer-events-none absolute left-3.5 text-muted-foreground">
          <Icon name="lock" size={16} />
        </span>
        <input
          id="demo-input-password"
          type={showPassword ? "text" : "password"}
          class="{p.input} pl-10 pr-12"
          placeholder="Masukkan kata sandi"
          bind:value={passwordVal}
        />
        <button
          type="button"
          class="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          onclick={() => (showPassword = !showPassword)}
        >
          <Icon name="eye" size={16} />
        </button>
      </div>
      <p class="text-xs text-muted-foreground">Klik ikon mata untuk menampilkan atau menyembunyikan sandi.</p>
    </div>

    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-shadow">Input Drop Shadow (Tanpa Border)</label>
      <input
        id="demo-input-shadow"
        class="min-h-11 w-full rounded-lg bg-card px-4 text-sm text-foreground shadow-md placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
        placeholder="Input lembut dengan bayangan"
      />
      <p class="text-xs text-muted-foreground">Cocok untuk hero search atau landing page.</p>
    </div>

    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-error">Input Status Error</label>
      <input
        id="demo-input-error"
        aria-invalid="true"
        class="min-h-11 w-full rounded-md border-2 border-danger-foreground bg-card px-3.5 text-sm text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
        value="email-tidak-valid"
      />
      <p class="text-xs font-medium text-danger-foreground">Format email belum valid. Periksa tanda @ dan domain.</p>
    </div>

    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-amount">Input Nominal / Angka</label>
      <div class="relative flex items-center">
        <span class="pointer-events-none absolute left-3.5 text-xs font-bold text-muted-foreground">Rp</span>
        <input
          id="demo-input-amount"
          type="number"
          class="{p.input} pl-10 tabular-nums"
          bind:value={amountVal}
        />
      </div>
      <p class="text-xs text-muted-foreground">Menggunakan angka tabular agar rata di formulir keuangan.</p>
    </div>

    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-disabled">Input Disabled</label>
      <input
        id="demo-input-disabled"
        disabled
        class="{p.input} cursor-not-allowed bg-muted opacity-70"
        value="ID-PROYEK-2026 (Terkunci)"
      />
    </div>

    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="demo-input-file">Input Upload Berkas</label>
      <input
        id="demo-input-file"
        type="file"
        class="min-h-11 w-full rounded-md border border-border bg-card px-3 py-2 text-xs text-foreground file:mr-3 file:rounded file:border-0 file:bg-accent file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-accent-foreground"
      />
    </div>
  </div>

{:else if slug === "input-group"}
  <div class="grid max-w-md gap-4">
    <div class="flex overflow-hidden {p.control} bg-card focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-ring">
      <span class="flex items-center border-r border-border bg-muted px-3 text-sm text-muted-foreground">https://</span>
      <input
        class="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground focus:outline-none"
        aria-label="Subdomain proyek"
        bind:value={domainVal}
      />
      <span class="flex items-center border-l border-border bg-muted px-3 text-sm text-muted-foreground">.id</span>
    </div>
    <p class="text-xs text-muted-foreground">Alamat: https://{domainVal || "proyek"}.id</p>
  </div>

{:else if slug === "input-otp"}
  <div class="grid gap-3">
    <p class="text-sm font-semibold text-foreground">Masukkan 4 digit kode verifikasi</p>
    <div class="flex gap-2.5">
      {#each otp as digit, i}
        <input
          id="otp-box-{i}"
          type="text"
          inputmode="numeric"
          maxlength="1"
          aria-label="Digit {i + 1}"
          class="h-12 w-12 text-center font-mono text-lg font-bold text-foreground {p.control} bg-card focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
          value={digit}
          oninput={(e) => handleOtpInput(i, e)}
        />
      {/each}
    </div>
    <p class="text-xs text-muted-foreground" role="status" aria-live="polite">
      Kode terisi: {otp.join("") || "Belum diisi"}
    </p>
  </div>

{:else if slug === "textarea"}
  <div class="grid max-w-lg gap-2">
    <label class="text-sm font-semibold text-foreground" for="demo-textarea">Ringkasan perubahan</label>
    <textarea
      id="demo-textarea"
      rows="4"
      class="{p.input} min-h-28 py-3"
      placeholder="Tuliskan catatan rilis atau tujuan komponen..."
      bind:value={note}
    ></textarea>
    <p class="text-xs text-muted-foreground">{note.length} karakter</p>
  </div>

{:else if slug === "label"}
  <div class="grid max-w-sm gap-2">
    <label class="inline-flex items-center gap-2 text-sm font-semibold text-foreground" for="demo-label-input">
      <span>Kode token</span>
      <span class="text-xs font-medium text-brand">(Wajib)</span>
    </label>
    <input id="demo-label-input" class={p.input} placeholder="--ds-primary" />
  </div>

{:else if slug === "field"}
  <form
    class="grid max-w-md gap-4"
    onsubmit={(e) => {
      e.preventDefault();
      fieldSubmitted = true;
    }}
  >
    <div class="grid gap-1.5">
      <label class="text-sm font-semibold text-foreground" for="field-email">Email pengelola</label>
      <input
        id="field-email"
        type="email"
        required
        class={p.input}
        placeholder="nama@contoh.id"
        aria-describedby="field-email-desc"
        bind:value={fieldEmail}
      />
      <p id="field-email-desc" class="text-xs text-muted-foreground">
        Dipakai untuk notifikasi pembaruan paket design system.
      </p>
    </div>
    <button type="submit" class="{p.btnPrimary} w-fit">Simpan field</button>
    {#if fieldSubmitted}
      <p class="text-sm text-success-foreground" role="status" aria-live="polite">
        Email {fieldEmail} berhasil divalidasi.
      </p>
    {/if}
  </form>

{:else if slug === "checkbox"}
  <div class="grid gap-3">
    <label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground">
      <input type="checkbox" class="h-5 w-5 accent-primary" bind:checked={checkedItems.email} />
      <span>Kirim ringkasan pembaruan lewat email</span>
    </label>
    <label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground">
      <input type="checkbox" class="h-5 w-5 accent-primary" bind:checked={checkedItems.push} />
      <span>Tampilkan pengingat saat tema berubah</span>
    </label>
    <p class="text-xs text-muted-foreground" role="status" aria-live="polite">
      Aktif: {[checkedItems.email && "Email", checkedItems.push && "Pengingat"].filter(Boolean).join(", ") || "Tidak ada"}
    </p>
  </div>

{:else if slug === "radio-group"}
  <fieldset class="grid gap-2.5">
    <legend class="mb-2 text-sm font-semibold text-foreground">Cakupan tema</legend>
    {#each [
      { id: "proyek", label: "Satu proyek", desc: "Token hanya berlaku di aplikasi ini." },
      { id: "global", label: "Semua proyek", desc: "Token dibagikan lintas repositori." },
    ] as option}
      <label class="flex cursor-pointer items-start gap-3 {p.card} p-3.5 {plan === option.id ? 'bg-accent text-accent-foreground' : ''}">
        <input type="radio" name="scope" value={option.id} class="mt-1 h-4 w-4 accent-primary" bind:group={plan} />
        <span class="grid gap-0.5">
          <span class="text-sm font-semibold">{option.label}</span>
          <span class="text-xs opacity-80">{option.desc}</span>
        </span>
      </label>
    {/each}
  </fieldset>

{:else if slug === "switch"}
  <div class="flex flex-wrap items-center justify-between gap-4 max-w-md {p.card} p-4">
    <div>
      <p class="text-sm font-semibold text-foreground">Simpan otomatis</p>
      <p class="text-xs text-muted-foreground">Perubahan token langsung tersimpan di perangkat.</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={autoSave}
      aria-label="Aktifkan simpan otomatis"
      class="relative inline-flex h-7 w-12 shrink-0 items-center rounded-md border border-border transition-colors {autoSave
        ? 'bg-primary'
        : 'bg-muted'}"
      onclick={() => (autoSave = !autoSave)}
    >
      <span
        class="inline-block h-5 w-5 rounded bg-card shadow-xs transition-transform {autoSave
          ? 'translate-x-6'
          : 'translate-x-1'}"
      ></span>
    </button>
  </div>

{:else if slug === "slider"}
  <div class="grid max-w-md gap-3">
    <div class="flex items-center justify-between text-sm">
      <label class="font-semibold text-foreground" for="demo-slider">Skala jarak</label>
      <span class="font-mono text-xs text-muted-foreground">{volume}%</span>
    </div>
    <input
      id="demo-slider"
      type="range"
      min="0"
      max="100"
      class="h-3 w-full cursor-pointer accent-primary"
      bind:value={volume}
    />
  </div>
{/if}
