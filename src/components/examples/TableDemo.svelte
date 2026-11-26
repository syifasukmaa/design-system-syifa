<script>
  const rows = [
    { project: "Situs utama", status: "Aktif", pages: 12 },
    { project: "Portofolio", status: "Draf", pages: 4 },
  ];
</script>

<div class="overflow-x-auto rounded-lg border border-border bg-card">
  <table class="w-full min-w-lg border-collapse text-left text-sm">
    <thead class="bg-muted text-foreground">
      <tr>
        <th class="p-4 font-semibold">Proyek</th>
        <th class="p-4 font-semibold">Status</th>
        <th class="p-4 text-right font-semibold">Halaman</th>
      </tr>
    </thead>
    <tbody class="text-foreground">
      {#each rows as row}
        <tr class="border-t border-border">
          <td class="p-4">{row.project}</td>
          <td class="p-4">{row.status}</td>
          <td class="p-4 text-right tabular-nums">{row.pages}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
