/* Plugin search: no view of its own. Provides 'search' → FTN.use('search')(query, container):
 * searches SoundCloud and lists the results in container, to pre-listen, open or queue them.
 * Descargas calls it when what you type is not a link. */
(function () {
  const { h, GET, q, iconBtn, art, openUrl, fmtTime, loadingBars, use } = FTN;

  let last = 0;

  async function search(query, list) {
    query = (query || '').trim();
    if (!query) return;
    const n = ++last;
    list.textContent = '';
    list.append(loadingBars('Excavando…'));
    const results = await GET('/api/search?q=' + q(query)).catch(() => []);
    if (n !== last) return; // a newer search replaced this one
    list.textContent = '';
    list.append(h('div', { class: 'toolbar' },
      h('div', { class: 'counts mono' }, `«${query}» · ${results.length} resultados`),
      h('div', { class: 'spacer' }),
      h('button', { class: 'btn ghost small', onclick: () => { last++; list.textContent = ''; } }, 'Cerrar')));
    if (!results.length) list.append(h('div', { class: 'empty' }, h('p', {}, 'Nada por aquí.')));
    const preview = use('preview');
    const add = use('downloads.add');
    for (const r of results) {
      list.append(h('div', { class: 'row-item' },
        art(r.thumbnail),
        h('div', { class: 'meta' },
          h('div', { class: 'title' }, r.title),
          h('div', { class: 'sub' }, [r.uploader, r.duration && fmtTime(r.duration)].filter(Boolean).join(' · '))),
        h('div', { class: 'actions' },
          preview ? iconBtn('play', 'Pre-escuchar', (ev) => preview(r.url, ev.currentTarget)) : null,
          iconBtn('link', 'Abrir en SoundCloud', () => openUrl(r.url)),
          add ? h('button', { class: 'btn small primary', onclick: async (ev) => {
            if (await add(r.url)) { ev.target.textContent = 'En cola'; ev.target.disabled = true; }
          } }, 'Descargar') : null)));
    }
  }

  FTN.provide('search', search);
})();
