# 🦅 Águia Monitoramentos

Site institucional da **Águia Monitoramentos** - empresa especializada em segurança eletrônica com mais de 10 anos de experiência em Campo Grande - MS.

## 📋 Sobre o Projeto

Landing page moderna e responsiva desenvolvida para apresentar os serviços de segurança eletrônica da Águia Monitoramentos, incluindo sistemas de alarme, CFTV (câmeras de segurança) e controle de acesso. O site conta com:

- Design moderno e atrativo com animações suaves
- Interface totalmente responsiva
- Seções informativas sobre serviços
- Depoimentos de clientes
- Formulário de contato
- Integração com WhatsApp para orçamentos
- Página dedicada para sistemas de alarme

## 🚀 Tecnologias Utilizadas

- **React 19.1.0** - Biblioteca JavaScript para construção de interfaces
- **Vite 6.3.5** - Build tool e dev server ultra-rápido
- **React Router DOM 7.6.1** - Roteamento de páginas
- **Tailwind CSS 4.1.7** - Framework CSS utilitário
- **Framer Motion 12.15.0** - Biblioteca de animações
- **Lucide React** - Ícones modernos
- **shadcn/ui** - Componentes de UI reutilizáveis
- **Radix UI** - Componentes acessíveis e não-estilizados
- **Zod** - Validação de schemas TypeScript-first
- **React Hook Form** - Gerenciamento de formulários

## 📦 Instalação

### Pré-requisitos

- Node.js (versão 18 ou superior)
- pnpm 10.4.1 ou superior

### Passos para Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd aguia-monitoramentos
```

2. Instale as dependências:

```bash
pnpm install
```

3. Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

4. Acesse o projeto em: `http://localhost:5173`

## 📜 Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Criar build de produção
pnpm build

# Visualizar build de produção
pnpm preview

# Executar linter
pnpm lint
```

## 📁 Estrutura do Projeto

```
aguia-monitoramentos/
├── public/
│   └── logo.webp              # Logo da empresa
├── src/
│   ├── assets/                # Imagens e recursos estáticos
│   │   └── banner_monitoramento.jpeg
│   ├── components/
│   │   └── ui/                # Componentes de UI (shadcn/ui)
│   │       ├── accordion.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── input.jsx
│   │       └── ... (outros componentes)
│   ├── hooks/
│   │   └── use-mobile.js      # Hook customizado para detecção mobile
│   ├── lib/
│   │   └── utils.js           # Funções utilitárias
│   ├── pages/
│   │   └── alarmes/           # Página de sistemas de alarme
│   │       ├── index.jsx
│   │       └── style.js
│   ├── routes/
│   │   └── index.jsx          # Configuração de rotas
│   ├── App.css                # Estilos globais e animações
│   ├── App.jsx                # Componente principal (Home)
│   ├── index.css              # Estilos base do Tailwind
│   └── main.jsx               # Ponto de entrada da aplicação
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ✨ Funcionalidades

### Página Principal

- **Hero Section** com texto dinâmico animado
- **Estatísticas** da empresa (1000+ clientes, 10+ anos, monitoramento 24/7)
- **Seção de Serviços** com cards informativos:
  - Sistema de Alarme
  - CFTV | Câmeras
  - Controle de Acesso
- **Sobre Nós** com galeria de imagens
- **Depoimentos** de clientes satisfeitos
- **FAQ** com perguntas frequentes
- **Formulário de Contato** com informações da empresa
- **Footer** completo com links e redes sociais

### Página de Alarmes (`/alarmes`)

- Banner visual com imagem
- Detalhamento de soluções residenciais e empresariais
- Processo de instalação em 3 etapas
- Benefícios e diferenciais do serviço
- Dicas de segurança
- Galeria de trabalhos realizados
- CTAs para orçamento via WhatsApp

### Recursos Técnicos

- **Animações suaves** com Intersection Observer
- **Menu responsivo** para mobile
- **Scroll suave** entre seções
- **Efeitos hover** e transições CSS
- **Otimização de performance** com lazy loading

## 🎨 Componentes de UI Disponíveis

O projeto utiliza diversos componentes do shadcn/ui:

- `accordion` - Acordeões expansíveis
- `alert` / `alert-dialog` - Alertas e diálogos
- `button` - Botões estilizados
- `card` - Cards de conteúdo
- `dialog` - Modais
- `input` / `textarea` - Campos de formulário
- `select` - Seleção dropdown
- `tooltip` - Dicas de ferramentas
- E muitos outros...

## 🌐 Integrações

### WhatsApp

O site possui integração direta com WhatsApp para solicitação de orçamentos:

- Número: (67) 99917-5636
- Mensagens pré-formatadas para diferentes contextos

### Imagens

Utiliza Unsplash para imagens de alta qualidade via CDN

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:

- 📱 Mobile (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Screens (1280px+)

## 🎭 Animações e Efeitos

O projeto conta com diversas animações personalizadas definidas em `App.css`:

- `slide-in-left` - Entrada pela esquerda
- `scroll-reveal` - Revelação ao scrollar
- `hover-elevate` - Elevação ao passar o mouse
- `ripple-effect` - Efeito de ondulação em botões
- `pulse-soft` - Pulsação suave
- `badge-pulse` - Pulsação de badges
- `float-animation` - Animação flutuante

## 📞 Informações de Contato

**Águia Monitoramentos**

- 📍 Endereço: Campo Grande - MS
- 📞 Telefone: (67) 3321-5555 / (67) 99999-8888
- 📧 Email: contato@aguiamonitoramentos.com
- 💬 WhatsApp: (67) 99917-5636

## 🛠️ Desenvolvimento

### Adicionar Novos Componentes UI

Para adicionar novos componentes do shadcn/ui:

```bash
npx shadcn-ui@latest add <component-name>
```

### Estrutura de Rotas

As rotas são gerenciadas com React Router DOM. Para adicionar novas rotas, edite `src/routes/index.jsx`.

## 📄 Licença

© 2025 Águia Monitoramentos. Todos os direitos reservados.

---

Desenvolvido com ❤️ para a segurança de sua família e negócio.
