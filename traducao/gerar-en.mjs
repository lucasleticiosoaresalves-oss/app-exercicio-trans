/* Gera o en.js a partir de traducao/en.csv.
   Uso, na pasta do projeto:   node traducao/gerar-en.mjs
   Só entram no en.js as linhas com a coluna "traducao" preenchida. Cada uma
   é conferida: a tradução precisa ter as mesmas marcações <0>…</0> e os
   mesmos {0}, {1} da chave (a ordem pode mudar). Se alguma falhar, o
   en.js NÃO é gerado e o erro diz qual linha corrigir.

   Texto de saúde: as linhas marcadas com "saude" na coluna "revisar" só
   entram no en.js depois que alguém da área conferir e escrever "ok" na
   coluna "revisado". Enquanto isso, ficam em português na tela.
   Para testar com tudo, use:   node traducao/gerar-en.mjs --incluir-saude */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const aqui = path.dirname(fileURLToPath(import.meta.url));
const csv = fs.readFileSync(path.join(aqui, 'en.csv'), 'utf8').replace(/^\uFEFF/, '');

/* leitor de CSV (aspas, vírgulas e quebras de linha dentro de campo) */
function le(t) {
  const linhas = []; let l = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
    else if (x === '"') q = true;
    else if (x === ',') { l.push(c); c = ''; }
    else if (x === '\n' || x === '\r') { if (x === '\r' && t[i + 1] === '\n') i++; l.push(c); c = ''; linhas.push(l); l = []; }
    else c += x;
  }
  if (c || l.length) { l.push(c); linhas.push(l); }
  return linhas;
}
const marcas = s => (s.match(/<\/?\d+\/?>/g) || []).map(m => m.replace(/\//g, '')).sort().join('');
const nums = s => (s.match(/\{\d+\}/g) || []).sort().join('');
const [cab, ...rows] = le(csv);
const iK = cab.indexOf('chave'), iT = cab.indexOf('traducao');
const iR = cab.indexOf('revisar'), iV = cab.indexOf('revisado');
const todos = process.argv.includes('--incluir-saude');
let seguradas = 0;
const out = {}, erros = [];
rows.forEach((r, n) => {
  const k = r[iK], t = (r[iT] || '').trim();
  if (!k || !t) return;
  if (!todos && iR >= 0 && (r[iR] || '').trim() && !(iV >= 0 && (r[iV] || '').trim())) { seguradas++; return; }
  if (marcas(k) !== marcas(t)) erros.push(`linha ${n + 2}: marcações <n> diferentes\n   PT: ${k}\n   EN: ${t}`);
  else if (nums(k) !== nums(t)) erros.push(`linha ${n + 2}: números {n} diferentes\n   PT: ${k}\n   EN: ${t}`);
  else out[k] = t;
});
if (erros.length) { console.error(erros.slice(0, 30).join('\n') + (erros.length > 30 ? `\n… e mais ${erros.length - 30}` : '')); console.error(`\n${erros.length} linha(s) com problema. en.js NÃO foi gerado.`); process.exit(1); }

const topo = `/* =====================================================================
   NORTE — English text table (GERADO por traducao/gerar-en.mjs, a partir
   de traducao/en.csv. Edite o CSV, não este arquivo.)

   Carregado só por quem escolhe inglês (Perfil > Idioma · Language).
   Cada chave é uma unidade de texto da tela, em português; cada valor é o
   inglês mostrado no lugar. Sem entrada aqui, o texto fica em português:
   o app nunca fica quebrado pela metade.

     {0}, {1}   números (ou valores) do texto, em qualquer ordem
     <0>…</0>   marcação de dentro do texto (negrito, link), em qualquer ordem
   ===================================================================== */
`;
const corpo = Object.entries(out).map(([k, v]) => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n');
fs.writeFileSync(path.join(aqui, '..', 'en.js'), topo + 'window.NORTE_EN = {\n' + corpo + '\n};\n');
console.log(`en.js gerado: ${Object.keys(out).length} traduções de ${rows.length} textos (${Math.round(100 * Object.keys(out).length / rows.length)}%).`);
if (seguradas) console.log(`${seguradas} tradução(ões) de saúde aguardam revisão e ficaram de fora (coluna "revisado").`);
