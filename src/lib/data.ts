import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase'
import { seedEbooks, seedLinks, seedProdutos } from '../data/seed'
import type { EbookGratuito, LinkPerfil, Produto, Tabela } from './types'

type Linha = { id: string; ativo: boolean; ordem: number }

const SEED: Record<Tabela, (Produto | EbookGratuito | LinkPerfil)[]> = {
  produtos: seedProdutos,
  ebooks_gratuitos: seedEbooks,
  links: seedLinks,
}

/** Lista registros de uma tabela. `somenteAtivos` = visão pública. */
export async function listar<T extends Linha>(tabela: Tabela, somenteAtivos = true): Promise<T[]> {
  if (!supabase) {
    const dados = SEED[tabela] as unknown as T[]
    return [...(somenteAtivos ? dados.filter((d) => d.ativo) : dados)].sort((a, b) => a.ordem - b.ordem)
  }
  let q = supabase.from(tabela).select('*').order('ordem', { ascending: true })
  if (somenteAtivos) q = q.eq('ativo', true)
  const { data, error } = await q
  if (error) throw error
  return data as T[]
}

export async function salvar(tabela: Tabela, registro: Record<string, unknown> & { id?: string }) {
  if (!supabase) throw new Error('Supabase não configurado.')
  const { id, ...campos } = registro
  const { error } = id
    ? await supabase.from(tabela).update(campos).eq('id', id)
    : await supabase.from(tabela).insert(campos)
  if (error) throw error
}

export async function excluir(tabela: Tabela, id: string) {
  if (!supabase) throw new Error('Supabase não configurado.')
  const { error } = await supabase.from(tabela).delete().eq('id', id)
  if (error) throw error
}

/** Upload para o Storage. bucket: 'capas' (imagens) ou 'ebooks' (PDFs). Retorna a URL pública. */
export async function enviarArquivo(bucket: 'capas' | 'ebooks', arquivo: File): Promise<string> {
  if (!supabase) throw new Error('Supabase não configurado.')
  const ext = arquivo.name.split('.').pop()?.toLowerCase() ?? 'bin'
  const base = arquivo.name
    .replace(/\.[^.]+$/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .toLowerCase()
  const caminho = `${Date.now()}-${base}.${ext}`
  const { error } = await supabase.storage.from(bucket).upload(caminho, arquivo, { upsert: false })
  if (error) throw error
  return supabase.storage.from(bucket).getPublicUrl(caminho).data.publicUrl
}

/** Hook de leitura com estado de carregamento/erro. */
export function useLista<T extends Linha>(tabela: Tabela, somenteAtivos = true) {
  const [dados, setDados] = useState<T[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  const recarregar = useCallback(async () => {
    setCarregando(true)
    setErro(null)
    try {
      setDados(await listar<T>(tabela, somenteAtivos))
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao carregar dados.')
    } finally {
      setCarregando(false)
    }
  }, [tabela, somenteAtivos])

  useEffect(() => {
    void recarregar()
  }, [recarregar])

  return { dados, carregando, erro, recarregar }
}
