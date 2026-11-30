import type { IconType } from 'react-icons'
import {
  FaArrowRight, FaArrowUp, FaBook, FaBriefcase, FaBullseye, FaChartLine, FaCode, FaGears, FaFire,
  FaGithub, FaGlobe, FaGraduationCap, FaInstagram, FaLaptopCode, FaLightbulb, FaLink, FaLinkedin,
  FaRocket, FaStar, FaTiktok, FaUserGraduate, FaUsers, FaUserTie, FaWhatsapp, FaYoutube, FaEnvelope,
  FaTriangleExclamation, FaStore,
} from 'react-icons/fa6'

// Mesmo conjunto de ícones (Font Awesome) do site original.
export const ICONES: Record<string, IconType> = {
  'arrow-right': FaArrowRight,
  'arrow-up': FaArrowUp,
  alert: FaTriangleExclamation,
  book: FaBook,
  briefcase: FaBriefcase,
  bulb: FaLightbulb,
  bullseye: FaBullseye,
  chart: FaChartLine,
  code: FaLaptopCode,
  'code-alt': FaCode,
  cogs: FaGears,
  email: FaEnvelope,
  fire: FaFire,
  github: FaGithub,
  globe: FaGlobe,
  graduate: FaUserGraduate,
  'graduation-cap': FaGraduationCap,
  instagram: FaInstagram,
  link: FaLink,
  linkedin: FaLinkedin,
  rocket: FaRocket,
  star: FaStar,
  store: FaStore,
  tiktok: FaTiktok,
  users: FaUsers,
  'user-tie': FaUserTie,
  whatsapp: FaWhatsapp,
  youtube: FaYoutube,
}

// Ícones oferecidos no cadastro de links do /admin
export const ICONES_LINK = ['github', 'linkedin', 'whatsapp', 'youtube', 'instagram', 'tiktok', 'email', 'globe', 'link']

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = ICONES[name] ?? FaLink
  return <Cmp className={className} aria-hidden="true" />
}
