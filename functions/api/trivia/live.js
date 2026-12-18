function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

const CATEGORY_MAP = {
  dev: 18,       // Science: Computers
  gaming: 15,    // Entertainment: Video Games
  sports: 21,    // Sports
  music: 12,     // Entertainment: Music
  movies: 11,    // Entertainment: Film
  tv: 14,        // Entertainment: Television
  anime: 31,     // Entertainment: Japanese Anime & Manga
  engineering: 17, // Science & Nature
  all: 0,
};

const HTML_ENTITIES = Object.assign(Object.create(null), {
  '&quot;': '"',
  '&#039;': "'",
  '&apos;': "'",
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&rsquo;': '’',
  '&lsquo;': '‘',
  '&ldquo;': '“',
  '&rdquo;': '”',
  '&ndash;': '–',
  '&mdash;': '—',
  '&eacute;': 'é',
  '&uuml;': 'ü',
  '&pi;': 'π',
});

function decodeHtml(str) {
  return String(str || '').replace(/&(?:#039|[a-z]+);/g, (match) =>
    Object.prototype.hasOwnProperty.call(HTML_ENTITIES, match) ? HTML_ENTITIES[match] : match
  );
}

export async function onRequestGet(context) {
  try {
    const reqUrl = new URL(context.request.url);
    const rawCat = reqUrl.searchParams.get('cat') || 'all';
    const catKey = Object.prototype.hasOwnProperty.call(CATEGORY_MAP, rawCat) ? rawCat : 'all';
    const amount = Math.min(25, Math.max(5, Number(reqUrl.searchParams.get('amount')) || 15));
    const catId = CATEGORY_MAP[catKey] ?? 0;

    const params = new URLSearchParams({ amount: String(amount), type: 'multiple' });
    if (catId > 0) params.set('category', String(catId));

    const res = await fetch(`https://opentdb.com/api.php?${params.toString()}`);
    if (!res.ok) throw new Error(`OpenTDB HTTP ${res.status}`);
    const json = await res.json();

    const questions = (json.results || []).map((q) => {
      const answer = decodeHtml(q.correct_answer);
      const incorrect = (q.incorrect_answers || []).map(decodeHtml);
      return {
        group: catKey,
        cat: decodeHtml(q.category).replace(/^Entertainment:\s*|^Science:\s*/i, ''),
        difficulty: q.difficulty || 'medium',
        q: decodeHtml(q.question),
        answer,
        options: [answer, ...incorrect],
      };
    });

    return jsonResponse({ questions });
  } catch (_err) {
    return jsonResponse({ error: 'Live trivia temporarily unavailable.' }, 502);
  }
}
