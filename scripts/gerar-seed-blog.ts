// Gera supabase/seed-blog.sql a partir de src/data/seed-blog.ts (mesmo conteúdo do modo local).
// Uso: node scripts/gerar-seed-blog.ts   (Node 23+ executa TypeScript direto)
import { writeFileSync } from 'node:fs'
import { seedPosts } from '../src/data/seed-blog.ts'

const txt = (s: string) => `$txt$${s}$txt$`
const linhas = seedPosts.map((p) =>
  `  (${[
    txt(p.slug), txt(p.titulo), txt(p.resumo), txt(p.conteudo), p.capa_url ? txt(p.capa_url) : 'null',
    `'${p.editoria}'`, `'${p.formato}'`, `array[${p.tags.map(txt).join(', ')}]::text[]`, txt(p.autor),
    String(p.destaque), `'${p.status}'`, `'${p.publicado_em}'`,
  ].join(', ')})`,
)

writeFileSync(
  new URL('../supabase/seed-blog.sql', import.meta.url),
  `-- Matérias de TESTE do blog (geradas por scripts/gerar-seed-blog.ts). Rodar depois do blog.sql.
-- Pode apagar depois pelo /admin > Blog. Rodar de novo não duplica (ignora slugs existentes).
insert into public.posts (slug, titulo, resumo, conteudo, capa_url, editoria, formato, tags, autor, destaque, status, publicado_em)
values
${linhas.join(',\n')}
on conflict (slug) do nothing;
`,
)
console.log(`supabase/seed-blog.sql gerado com ${seedPosts.length} matérias.`)
