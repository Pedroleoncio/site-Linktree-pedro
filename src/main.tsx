import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import './styles/index.css'
import { AuthProvider } from './lib/auth'
import { Layout } from './components/Layout'
import { Container, PageHeader } from './components/ui'
import { Home } from './pages/Home'
import { Loja } from './pages/Loja'
import { Ebooks } from './pages/Ebooks'
import { Cursos } from './pages/Cursos'
import { MentoriaDetalhe, MentoriaLista } from './pages/Mentoria'
import { Portfolio } from './pages/Portfolio'

// Admin carregado sob demanda: visitante comum não baixa o código do painel.
const Admin = lazy(() => import('./pages/admin/Admin').then((m) => ({ default: m.Admin })))
const Login = lazy(() => import('./pages/admin/Login').then((m) => ({ default: m.Login })))
// Blog também sob demanda: o renderizador de Markdown só é baixado por quem abre o blog.
const BlogCapa = lazy(() => import('./pages/Blog').then((m) => ({ default: m.BlogCapa })))
const BlogMateria = lazy(() => import('./pages/Blog').then((m) => ({ default: m.BlogMateria })))

function NaoEncontrado() {
  return (
    <Container estreito>
      <PageHeader titulo="Página não encontrada" />
      <Link to="/" className="btn-link">Voltar para o início</Link>
    </Container>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="loja" element={<Loja />} />
              <Route path="ebooks" element={<Ebooks />} />
              <Route path="cursos" element={<Cursos />} />
              <Route path="mentoria" element={<MentoriaLista />} />
              <Route path="mentoria/:slug" element={<MentoriaDetalhe />} />
              {/* servicos.html original exibia o mesmo conteúdo da mentoria */}
              <Route path="servicos" element={<MentoriaLista />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="blog" element={<BlogCapa />} />
              <Route path="blog/:slug" element={<BlogMateria />} />
              <Route path="admin/login" element={<Login />} />
              <Route path="admin/*" element={<Admin />} />

              {/* Compatibilidade com os links antigos (.html) já divulgados */}
              <Route path="index.html" element={<Navigate to="/" replace />} />
              <Route path="ebooks.html" element={<Navigate to="/ebooks" replace />} />
              <Route path="cursos.html" element={<Navigate to="/cursos" replace />} />
              <Route path="mentoria.html" element={<Navigate to="/mentoria" replace />} />
              <Route path="servicos.html" element={<Navigate to="/servicos" replace />} />
              <Route path="transicao.html" element={<Navigate to="/mentoria/transicao" replace />} />
              <Route path="crescimento.html" element={<Navigate to="/mentoria/crescimento" replace />} />
              <Route path="automacao.html" element={<Navigate to="/mentoria/automacao" replace />} />
              <Route path="posicionamento.html" element={<Navigate to="/mentoria/posicionamento" replace />} />
              <Route path="iniciantes.html" element={<Navigate to="/mentoria/iniciantes" replace />} />

              <Route path="*" element={<NaoEncontrado />} />
            </Route>
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
