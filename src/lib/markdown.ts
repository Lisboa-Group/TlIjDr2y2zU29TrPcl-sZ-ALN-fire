/*
 * Leitor do markdown exportado do GitBook (o mesmo do site original, js/regras.js).
 * Entende: avisos {% hint %}, abas {% tabs %}, <details>, tabelas (com colunas de caixa de seleção),
 * listas, citações, código, títulos com âncora, links para regras.lisboarp.com (viram #/slug),
 * imagens/emojis do Discord e códigos de emoji (:clipboard:).
 */
import { ICONS, SHORTCODES, svgString } from './icons'
import { escAll, slugify } from '@/utils/texto'

let ids = new Map<string, number>()
let tabSeq = 0;

/* ----- inline ----- */
function unescUrl(u: string) { return u.replace(/\\(.)/g, '$1'); }

function imgTag(alt: string, url: string) {
  url = unescUrl(url);
  // emojis do Discord exportados como imagem: usa o próprio emoji quando houver
  if (/discord\.com\/assets\//.test(url) && alt && !/^:.*:$/.test(alt)) return escAll(alt);
  const emoji = /discordapp|emojis|\/assets\//.test(url);
  return `<img class="${emoji ? 'md-emoji' : 'md-img'}" src="${escAll(url)}" alt="${/^:.*:$/.test(alt) ? '' : escAll(alt)}" loading="lazy">`;
}

function linkTags(url: string): [string, string] {
  url = unescUrl(url);
  if (/^#user-content-fn/.test(url)) return ['', ''];
  const m = url.match(/^https?:\/\/regras\.lisboarp\.com\/(?:[^#?]*\/)?([^/#?]+?)(?:\.md)?\/?(?:[#?].*)?$/);
  if (m) return [`<a href="#/${escAll(m[1])}">`, '</a>'];
  if (/^https?:\/\/regras\.lisboarp\.com\/?$/.test(url)) return ['<a href="#/inicio">', '</a>'];
  if (url.startsWith('#')) return [`<a href="${escAll(url)}">`, '</a>'];
  return [`<a href="${escAll(url)}" target="_blank" rel="noopener">`, '</a>'];
}

export function inline(src: string): string {
  const store: string[] = []
  const keep = (html: string) => '\u0000' + (store.push(html) - 1) + '\u0000';
  let s = String(src);

  s = s.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (_: string, _t: string, c: string) => keep('<code>' + escAll(c.trim()) + '</code>'));
  s = s.replace(/\\\n/g, () => keep('<br>'));
  s = s.replace(/ {2,}\n/g, () => keep('<br>'));
  s = s.replace(/\\$/, '');
  s = s.replace(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, (_: string, alt: string, url: string) => keep(imgTag(alt, url)));
  s = s.replace(/\[((?:[^\[\]]|\[[^\]]*\])*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, (_: string, txt: string, url: string) => {
    const [a, b] = linkTags(url);
    return keep(a) + txt + keep(b);
  });
  // códigos de emoji estilo Discord (:clipboard:) viram o emoji, como no GitBook
  s = s.replace(/:((?:[a-z0-9+-]|\\?_){2,40}):/g, (m: string, code: string) => {
    const e = SHORTCODES[code.replace(/\\_/g, '_')];
    return e ? keep(e) : m;
  });
  s = s.replace(/\\([\\`*_{}\[\]()#+\-.!|>~&<"'])/g, (_: string, c: string) => keep(escAll(c)));
  s = s.replace(/<\/?[a-zA-Z][\w-]*(?:\s[^<>]*)?\/?>/g, (m: string) => keep(m));
  s = s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  s = s.replace(/\*\*\*(?=\S)([\s\S]*?\S)\*\*\*/g, '<strong><em>$1</em></strong>');
  s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__(?=\S)([\s\S]*?\S)__/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*(?=[^\s*])([^*\n]*?[^\s*])\*(?![*\w])/g, '$1<em>$2</em>');
  s = s.replace(/(^|[^_\w])_(?=[^\s_])([^_\n]*?[^\s_])_(?![_\w])/g, '$1<em>$2</em>');
  s = s.replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<del>$1</del>');

  let guard = 0;
  while (/\u0000\d+\u0000/.test(s) && guard++ < 5) s = s.replace(/\u0000(\d+)\u0000/g, (_: string, n: string) => store[+n]);
  return s;
}

/* ----- blocos ----- */
const LIST_RE = /^(\s*)([*+-]|\d{1,9}[.)])(\s+|$)/;
const TAG_RE = /^\{%.*%\}$/;

function startsBlock(line: string) {
  return TAG_RE.test(line.trim()) ||
    /^\s{0,3}#{1,6}(\s|$)/.test(line) ||
    /^\s*(```|~~~)/.test(line) ||
    /^\s{0,3}([*\-_])(\s*\1){2,}\s*$/.test(line) ||
    /^\s{0,3}>/.test(line) ||
    /^\s*\|/.test(line) ||
    /^\s*<(details|table|div|figure)[\s>]/i.test(line) ||
    LIST_RE.test(line);
}

function findEnd(L: string[], i: number, name: string) {
  const open = new RegExp('^\\{%\\s*' + name + '(\\s[^%]*)?%\\}$');
  const close = new RegExp('^\\{%\\s*end' + name + '\\s*%\\}$');
  let depth = 0;
  for (let j = i; j < L.length; j++) {
    const t = L[j].trim();
    if (open.test(t)) depth++;
    else if (close.test(t) && --depth === 0) return j;
  }
  return L.length;
}

function splitRow(row: string) {
  let s = row.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells: string[] = []; let cur = '';
  for (let k = 0; k < s.length; k++) {
    if (s[k] === '\\' && s[k + 1] === '|') { cur += '\\|'; k++; continue; }
    if (s[k] === '|') { cells.push(cur.trim()); cur = ''; continue; }
    cur += s[k];
  }
  cells.push(cur.trim());
  return cells;
}

function heading(level: number, text: string) {
  const plain = inline(text).replace(/<[^>]*>/g, '');
  let id = slugify(plain);
  const n = ids.get(id) || 0;
  ids.set(id, n + 1);
  if (n) id += '-' + n;
  return `<h${level} id="${id}" class="md-h">${inline(text)}</h${level}>`;
}

function tabs(L: string[]) {
  const list: { title: string; lines: string[] }[] = []; let cur: { title: string; lines: string[] } | null = null;
  for (const raw of L) {
    const line = raw.trim();
    const m = line.match(/^\{%\s*tab\s+title="([^"]*)"\s*%\}$/);
    if (m) { cur = { title: m[1], lines: [] }; list.push(cur); continue; }
    if (/^\{%\s*endtab\s*%\}$/.test(line)) { cur = null; continue; }
    if (cur) cur.lines.push(raw);
  }
  const id = 'tb' + (++tabSeq);
  return `<div class="md-tabs" data-tabs>
    <div class="md-tabs-bar" role="tablist">${list.map((t, k) =>
      `<button type="button" role="tab" id="${id}-t${k}" aria-controls="${id}-p${k}" aria-selected="${k === 0}" data-tab="${k}">${inline(t.title)}</button>`).join('')}</div>
    ${list.map((t, k) => `<div class="md-tab" role="tabpanel" id="${id}-p${k}" aria-labelledby="${id}-t${k}" data-panel="${k}"${k ? ' hidden' : ''}>${parse(t.lines)}</div>`).join('')}
  </div>`;
}

function list(L: string[], start: number) {
  const m0 = L[start].match(LIST_RE)!;
  const base = m0[1].length;
  const ordered = /\d/.test(m0[2]);
  const startNum = ordered ? parseInt(m0[2], 10) : 1;
  const items: { offset: number; lines: string[] }[] = [];
  let cur: { offset: number; lines: string[] } = { offset: 0, lines: [] }, loose = false, i = start;

  while (i < L.length) {
    const line = L[i];
    const m = line.match(LIST_RE);
    if (m && m[1].length <= base + 1 && m[1].length >= base) {
      if (/\d/.test(m[2]) !== ordered) break;
      const sp = m[3].length > 4 ? 1 : Math.max(m[3].length, 1);
      cur = { offset: m[1].length + m[2].length + sp, lines: [line.slice(m[1].length + m[2].length + m[3].length)] };
      items.push(cur); i++; continue;
    }
    if (!line.trim()) {
      let j = i + 1;
      while (j < L.length && !L[j].trim()) j++;
      if (j >= L.length) break;
      const nx = L[j];
      const ind = nx.match(/^\s*/)![0].length;
      const nm = nx.match(LIST_RE);
      if (ind > base && !TAG_RE.test(nx.trim())) { for (let k = i; k < j; k++) cur.lines.push(''); i = j; loose = true; continue; }
      if (nm && nm[1].length >= base && nm[1].length <= base + 1 && /\d/.test(nm[2]) === ordered) { i = j; loose = true; continue; }
      break;
    }
    const ind = line.match(/^\s*/)![0].length;
    if (ind > base && !TAG_RE.test(line.trim())) { cur.lines.push(line.slice(Math.min(ind, cur.offset))); i++; continue; }
    if (startsBlock(line)) break;
    cur.lines.push(line.trim()); i++;   // continuação "preguiçosa" do parágrafo
  }

  const tag = ordered ? 'ol' : 'ul';
  const attr = ordered && startNum !== 1 ? ` start="${startNum}"` : '';
  const body = items.map(it => {
    let h = parse(it.lines);
    if (!loose) h = h.replace(/^<p>([\s\S]*?)<\/p>/, '$1');
    return `<li>${h}</li>`;
  }).join('');
  return { html: `<${tag}${attr}>${body}</${tag}>`, next: i };
}

function parse(L: string[]): string {
  let out = '', i = 0;
  while (i < L.length) {
    const line = L[i];
    const t = line.trim();
    let m: RegExpMatchArray | null;
    if (!t) { i++; continue; }

    if ((m = t.match(/^\{%\s*hint\s+style="(\w+)"\s*%\}$/))) {
      const end = findEnd(L, i, 'hint');
      const st = ICONS[m[1]] ? m[1] : 'info';
      out += `<div class="hint hint-${st}">${svgString(st, 'hint-ic')}<div class="hint-body">${parse(L.slice(i + 1, end))}</div></div>`;
      i = end + 1; continue;
    }
    if (/^\{%\s*tabs\s*%\}$/.test(t)) {
      const end = findEnd(L, i, 'tabs');
      out += tabs(L.slice(i + 1, end));
      i = end + 1; continue;
    }
    if (TAG_RE.test(t)) { i++; continue; }

    if (/^<details[\s>]/i.test(t)) {
      let j = i + 1, depth = 1;
      for (; j < L.length; j++) {
        if (/<details[\s>]/i.test(L[j])) depth++;
        if (/<\/details>/i.test(L[j]) && --depth === 0) break;
      }
      const inner = L.slice(i + 1, j);
      let summary = 'Detalhes';
      const k = inner.findIndex(l => /<summary>/i.test(l));
      if (k >= 0) { summary = inner[k].replace(/<\/?summary>/gi, '').trim(); inner.splice(k, 1); }
      out += `<details class="md-details"><summary>${inline(summary)}</summary><div class="md-details-body">${parse(inner)}</div></details>`;
      i = j + 1; continue;
    }

    if ((m = line.match(/^\s*(`{3,}|~{3,})/))) {
      const fence = m[1];
      let j = i + 1;
      while (j < L.length && !L[j].trim().startsWith(fence)) j++;
      out += `<pre class="md-code"><code>${escAll(L.slice(i + 1, j).join('\n'))}</code></pre>`;
      i = j + 1; continue;
    }

    if ((m = line.match(/^\s{0,3}(#{1,6})(?:\s+(.*?))?\s*#*\s*$/))) {
      if (m[2] && m[2].trim()) out += heading(Math.max(2, m[1].length), m[2]);   // "##" sozinho não gera nada
      i++; continue;
    }
    if (/^\s{0,3}([*\-_])(\s*\1){2,}\s*$/.test(line)) { out += '<hr>'; i++; continue; }

    if (/^\s*\|/.test(line) && i + 1 < L.length && /^\s*\|?\s*:?-{2,}/.test(L[i + 1])) {
      const rows: string[] = [];
      let j = i;
      while (j < L.length && /^\s*\|/.test(L[j])) { rows.push(L[j]); j++; }
      const head = splitRow(rows[0]);
      const al = splitRow(rows[1]).map(c => /^:-+:$/.test(c) ? 'center' : /-+:$/.test(c) ? 'right' : '');
      const cell = (tg: string, c: string, k: number) => `<${tg}${al[k] ? ` style="text-align:${al[k]}"` : ''}>${inline(c)}</${tg}>`;
      const hasHead = head.some(c => c.length);
      out += `<div class="md-table"><table${hasHead ? '' : ' class="no-head"'}><thead><tr>${head.map((c, k) => cell('th', c, k)).join('')}</tr></thead><tbody>` +
        rows.slice(2).map(r => `<tr>${splitRow(r).map((c, k) => cell('td', c, k)).join('')}</tr>`).join('') + '</tbody></table></div>';
      i = j; continue;
    }

    if (/^\s*<(table|div|figure)[\s>]/i.test(line)) {
      const buf: string[] = [];
      while (i < L.length && L[i].trim()) { buf.push(L[i]); i++; }
      const raw = buf.join('\n');
      out += /^\s*<table/i.test(raw) ? `<div class="md-table">${raw}</div>` : raw;
      continue;
    }

    if (/^\s{0,3}>/.test(line)) {
      const buf: string[] = [];
      while (i < L.length && /^\s{0,3}>/.test(L[i])) { buf.push(L[i].replace(/^\s{0,3}>\s?/, '')); i++; }
      out += `<blockquote>${parse(buf)}</blockquote>`;
      continue;
    }

    if (LIST_RE.test(line) && line.match(LIST_RE)![3].length) { const r = list(L, i); out += r.html; i = r.next; continue; }

    const buf = [line.trim()];
    i++;
    while (i < L.length && L[i].trim() && !startsBlock(L[i])) { buf.push(L[i].trim()); i++; }
    out += `<p>${inline(buf.join('\n'))}</p>`;
  }
  return out;
}

export function renderMarkdown(md: string) {
  ids = new Map();
  const L: string[] = [];
  String(md).replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n').forEach(l => {
    if (!/\{%.*?%\}/.test(l)) { L.push(l); return; }
    // tags do GitBook ({% hint %}, {% endhint %}...) sempre em linha própria,
    // mesmo quando vêm indentadas, dentro de citação ou grudadas no texto
    const semCitacao = l.replace(/^\s*>\s?(?=\s*\{%)/, '');
    semCitacao.split(/(\{%.*?%\})/).forEach(parte => {
      if (/^\{%.*%\}$/.test(parte)) L.push(parte);
      else if (parte.trim()) L.push(parte.replace(/\s+$/, ''));
    });
  });
  return parse(L);
}
