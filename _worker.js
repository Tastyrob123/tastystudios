export default {
  async fetch(request, env) {
    const antwort = await env.ASSETS.fetch(request);
    const bereich = request.headers.get('Range');
    if (!bereich || antwort.status !== 200) return antwort;
    const m = /^bytes=(\d*)-(\d*)$/.exec(bereich.trim());
    if (!m || (m[1] === '' && m[2] === '')) return antwort;
    const daten = await antwort.arrayBuffer();
    const groesse = daten.byteLength;
    let von, bis;
    if (m[1] === '') { von = Math.max(0, groesse - Number(m[2])); bis = groesse - 1; }
    else { von = Number(m[1]); bis = m[2] === '' ? groesse - 1 : Math.min(Number(m[2]), groesse - 1); }
    if (von >= groesse || von > bis) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${groesse}` } });
    const kopf = new Headers(antwort.headers);
    kopf.set('Content-Range', `bytes ${von}-${bis}/${groesse}`);
    kopf.set('Content-Length', String(bis - von + 1));
    kopf.set('Accept-Ranges', 'bytes');
    return new Response(daten.slice(von, bis + 1), { status: 206, headers: kopf });
  }
};
