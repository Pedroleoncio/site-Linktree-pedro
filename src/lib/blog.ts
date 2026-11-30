import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { seedPosts } from '../data/seed-blog'
import { JORNAL } from '../data/jornal'
import type { Post } from './types'

const publicado = (p: Post, agora = Date.now()) => p.status === 'publicado' && new Date(p.publicado_em).getTime() <= agora
const maisRecentes = (a: Post, b: Post) => b.publicado_em.localeCompare(a.publicado_em)

/** Posts publicados (visão pública) ou todos, inclusive rascunhos e agendados (admin). Mais recentes primeiro. */
export async function listarPosts(todos = false): Promise<Post[]> {
  if (!supabase) return seedPosts.filter((p) => todos || publicado(p)).sort(maisRecentes)
  let q = supabase.from('posts').select('*').order('publicado_em', { ascending: false })
  if (!todos) q = q.eq('status', 'publicado').lte('publicado_em', new Date().toISOString())
  const { data, error } = await q
  if (error) throw error
  return data as Post[]
}

export function usePosts(todos = false) {
  const [dados, setDados] = useState<Post[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(null)
    listarPosts(todos)
      .then((d) => ativo && setDados(d))
      .catch((e: unknown) => ativo && setErro(e instanceof Error ? e.message : 'Erro ao carregar matérias.'))
      .finally(() => ativo && setCarregando(false))
    return () => {
      ativo = false
    }
  }, [todos, versao])

  return { dados, carregando, erro, recarregar: () => setVersao((v) => v + 1) }
}

export async function salvarPost(post: Omit<Post, 'id'> & { id?: string }) {
  if (!supabase) throw new Error('Supabase não configurado.')
  const { id, ...campos } = post
  const { error } = id
    ? await supabase.from('posts').update(campos).eq('id', id)
    : await supabase.from('posts').insert(campos)
  if (error?.code === '23505') throw new Error('Já existe uma matéria com esse endereço (slug). Altere o slug.')
  if (error) throw error
}

export async function excluirPost(id: string) {
  if (!supabase) throw new Error('Supabase não configurado.')
  const { error } = await supabase.from('posts').delete().eq('id', id)
  if (error) throw error
}

// ---------- Utilitários ----------

export function slugify(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

export function tempoLeitura(markdown: string) {
  const palavras = markdown.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(palavras / 200))
}

/** Títulos de nível 2 (## ) para o sumário da matéria. */
export function sumario(markdown: string) {
  return markdown
    .split('\n')
    .filter((l) => /^##\s+/.test(l))
    .map((l) => {
      const texto = l.replace(/^##\s+/, '').replace(/[*_`]/g, '').trim()
      return { id: slugify(texto), texto }
    })
}

export function dataExtenso(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}

/** Número da edição semanal e data de início da semana, contados a partir de JORNAL.lancamento. */
export function edicaoAtual(agora = new Date()) {
  const inicio = new Date(`${JORNAL.lancamento}T00:00:00`)
  const semanas = Math.max(0, Math.floor((agora.getTime() - inicio.getTime()) / (7 * 24 * 3600 * 1000)))
  const segunda = new Date(inicio.getTime() + semanas * 7 * 24 * 3600 * 1000)
  return { numero: semanas + 1, semanaDe: segunda.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) }
}

/** Situação para exibir no admin. */
export function situacao(p: Pick<Post, 'status' | 'publicado_em'>): 'Rascunho' | 'Agendado' | 'Publicado' {
  if (p.status === 'rascunho') return 'Rascunho'
  return new Date(p.publicado_em).getTime() > Date.now() ? 'Agendado' : 'Publicado'
}
