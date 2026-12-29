import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { compile } from 'svelte/compiler';

// Kompilasi kode yang benar-benar disediakan katalog beserta dependensinya.
const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, logLevel: 'error' });
try {
  const { componentLinks, getComponentSnippet, getComponentDependencies } = await server.ssrLoadModule('/src/lib/catalog.js');
  const { STYLE_PRESETS, getPreset } = await server.ssrLoadModule('/src/lib/variants.js');
  let count = 0;
  for (const preset of STYLE_PRESETS) {
    const p = getPreset(preset.id);
    for (const key of ['btnPrimary', 'btnSecondary', 'btnOutline', 'btnGhost', 'input', 'control']) {
      assert.match(p[key], /\brounded-md\b/, `${preset.id}: radius ${key} tidak konsisten`);
      assert.ok(!p[key].includes('rounded-md-'), `${preset.id}: kelas radius tidak valid`);
    }
    for (const component of componentLinks) {
      const source = getComponentSnippet(component.slug, preset.id);
      assert.ok(!source.includes('Coba ${title}'), `${component.slug}: kode generik masih digunakan`);
      assert.ok(!source.includes('../../lib/'), `${component.slug}: kode bergantung pada repo dokumentasi`);
      compile(source, { filename: `${component.slug}.svelte`, generate: 'client' });
      for (const dependency of getComponentDependencies(component.slug, preset.id)) {
        compile(dependency.code, { filename: dependency.name, generate: 'client' });
      }
      count++;
    }
  }
  for (const [slug, marker] of [['checkbox', 'type="checkbox"'], ['switch', 'role="switch"'], ['navigation-menu', 'Navigasi landing portofolio']]) {
    assert.ok(getComponentSnippet(slug, 'minimal').includes(marker), `${slug}: kode kontrol tidak sesuai`);
  }
  console.log(`OK: ${count} kombinasi kode salin + berkas pendamping berhasil dikompilasi dengan Svelte 5; radius kontrol konsisten.`);
} finally {
  await server.close();
}
