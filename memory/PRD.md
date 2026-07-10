# PRD — Landing Page Dr. Rafael (Nutrólogo/Endocrinologista)

## Problema
Landing page "Super Premium", mobile-first, alta conversão para Dr. Rafael (CRM-SC 32801).
Paleta ESTRITA: bege (fundo), branco (cards), marrom claro (texto/bordas), verde água (CTAs). Proibido cores escuras.
Fontes: Cormorant Garamond (títulos) + Work Sans (corpo).

## Arquitetura
- Frontend-only React SPA (sem backend além do template). CTAs = links WhatsApp.
- Rota única `/` → `pages/Landing.js`.
- Componentes: `components/landing/{Hero,Treatments,DoctorBio,Results,SiteFooter,CTAButton}.js`
- Conteúdo/assets centralizados em `data/content.js`.
- Animações via framer-motion; ícones lucide-react.

## Implementado (Dez/2025)
- Hero 100svh minimalista: logo tipográfico + "Dr. Rafael" + "CRM-SC 32801" sobre foto (fallback do vídeo).
- 6 abas interativas (desktop pills / mobile accordion): Emagrecimento, Reposição Hormonal, Terapia Injetável, Ganho de Massa, Entenda sobre Emagrecimento, Entenda sobre Hipertrofia — com textos profissionais reais.
- Seção Doutor com 3 fotos reais do Dr. Rafael + bio.
- Resultados: carrossel de 5 cases com tags (-20kg, 4 meses...) — fotos em PLACEHOLDER (cliente enviará reais).
- CTAs verde água "Agende sua Consulta" → wa.me/5547991600349.
- Rodapé minimalista.
- Testado: 28/28 checks (frontend) OK.

## Pendências / Backlog
- P0: Substituir vídeo do Hero (dr.rafael.mp4) quando fornecido.
- P0: Substituir placeholders de resultados pelas fotos reais (Julieta, Eliza, Ranolfo, Leonardo, Katiany).
- P1: Logo oficial (logo.jpg) no lugar do logotipo tipográfico.
- P2: Link real do Instagram; endereço do consultório.

## Personas
- Pacientes buscando emagrecimento, reposição hormonal, hipertrofia; público premium.
