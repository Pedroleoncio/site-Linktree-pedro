import { useState, type ReactNode } from 'react'
import { enviarArquivo } from '../../lib/data'

export function Campo({ label, children, dica }: { label: string; children: ReactNode; dica?: string }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {dica && <span className="mt-1 block text-xs text-white/50">{dica}</span>}
    </label>
  )
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-cyan" />
      {label}
    </label>
  )
}

/** Campo de URL com opção de upload para o Supabase Storage. */
export function CampoArquivo({
  label,
  valor,
  onChange,
  bucket,
  accept,
  obrigatorio,
}: {
  label: string
  valor: string
  onChange: (url: string) => void
  bucket: 'capas' | 'ebooks'
  accept: string
  obrigatorio?: boolean
}) {
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  async function onFile(f: File | undefined) {
    if (!f) return
    setErro(null)
    setEnviando(true)
    try {
      onChange(await enviarArquivo(bucket, f))
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Falha no upload.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Campo label={label} dica="Cole uma URL ou envie um arquivo.">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input className="input" value={valor} onChange={(e) => onChange(e.target.value)} placeholder="https://…" required={obrigatorio} />
        <label className="btn-link shrink-0 cursor-pointer px-4 py-2 text-sm">
          {enviando ? 'Enviando…' : 'Enviar arquivo'}
          <input type="file" accept={accept} className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} disabled={enviando} />
        </label>
      </div>
      {erro && <span className="mt-1 block text-xs text-red-300">{erro}</span>}
    </Campo>
  )
}
