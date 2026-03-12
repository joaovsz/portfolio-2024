export interface TechBadge {
  name: string;
  icon: string;
  color: string;
}

import cartApp from "../assets/projects/cartApp.png";
import counterCalls from "../assets/projects/counterCalls.png";
import devFinance from "../assets/projects/devFinance.png";
import github from "../assets/projects/github.png";
import quizNext from "../assets/projects/quizNext.png";

export const profile = {
  name: "João Vitor",
  role: "Desenvolvedor Frontend / Full Stack",
  location: "Brasil, atuação remota e colaborativa",
  experienceLabel: "4 anos de experiência em desenvolvimento de software",
  intro:
    "Desenvolvedor de software com foco em aplicações web, mobile e backend, construindo interfaces consistentes, integrações robustas e soluções alinhadas a arquitetura e escalabilidade.",
  summary:
    "Stack principal com Angular e React para web, React Native no mobile e Spring Boot no backend, com atuação em produto, arquitetura de interface e implementação técnica.",
  about:
    "Trajetória construída entre frontend, mobile, backend e arquitetura de software, com experiência em produto, bibliotecas de componentes, APIs REST, CQRS, Ports and Adapters e sistemas corporativos.",
  links: {
    linkedin: "https://www.linkedin.com/in/jvsz/",
    github: "https://github.com/joaovsz",
  },
};

export const careerHighlights = [
  { label: "Stack principal", value: "Angular, React e React Native" },
  { label: "Backend e arquitetura", value: "Spring Boot, CQRS e Ports & Adapters" },
  { label: "Construção reutilizável", value: "UI libraries e design systems" },
];

export const focusAreas = [
  "Angular e React para web",
  "React Native no mobile",
  "Spring Boot no backend",
  "CQRS e Ports and Adapters",
  "Bibliotecas de componentes",
  "Arquitetura de interface",
];

export const skillGroups = [
  {
    label: "Core stack",
    title: "Stack principal de atuação.",
    description:
      "Base técnica aplicada na construção de aplicações web com Angular e React, mobile com React Native e sustentação da camada de frontend.",
    items: ["Angular", "React", "React Native", "TypeScript", "JavaScript", "Git"],
  },
  {
    label: "Integração e backend",
    title: "Backend, integrações e ecossistema corporativo.",
    description:
      "Experiência com APIs REST, microsserviços, segurança, persistência, CQRS e integrações com sistemas legados.",
    items: ["Java", "Spring Boot", "Spring Security", "CQRS", "Ports and Adapters", "SQL Server"],
  },
  {
    label: "Colaboração",
    title: "Arquitetura de interface e colaboração.",
    description:
      "Atuação com design de interface, prototipação, bibliotecas reutilizáveis e organização de sistemas orientados a manutenção.",
    items: ["Figma", "Storybook", "UI Libraries", "Design Systems", "Scrum", "Kanban"],
  },
];

export const experienceItems = [
  {
    period: "jun 2025 - atual",
    type: "Remoto · Brasília, DF",
    title: "Desenvolvedor Fullstack - Pleno",
    company: "4Quality Tecnologia",
    description:
      "Desenvolvimento de soluções de software para o Postalis, com atuação em frontend, arquitetura de UI, microsserviços e APIs REST.",
    highlights: [
      "Implementação de aplicações web modernas e responsivas com Angular 18.",
      "Criação e manutenção de bibliotecas de componentes em TypeScript para padronização entre projetos.",
      "Desenvolvimento de microsserviços e APIs RESTful com Spring Boot e Spring Security.",
      "Aplicação de arquitetura com Ports and Adapters e separação de responsabilidades em serviços.",
      "Persistência de dados em SQL Server em contexto corporativo.",
    ],
    stack: [
      { name: "Angular 18", icon: "angular", color: "#dd0031" },
      { name: "TypeScript", icon: "typescript", color: "#3178c6" },
      { name: "Java", icon: "java", color: "#f89820" },
      { name: "Spring Boot", icon: "spring", color: "#6db33f" },
      { name: "Spring Security", icon: "shield", color: "#9ccc65" },
      { name: "SQL Server", icon: "sqlserver", color: "#cc2927" },
    ] satisfies TechBadge[],
  },
  {
    period: "jun 2024 - jul 2025",
    type: "Híbrido · Goiânia, GO",
    title: "Desenvolvedor Fullstack",
    company: "Duofy",
    description:
      "Atuação em aplicações web, mobile e desktop, com integração a hardware e sistemas de automação comercial.",
    highlights: [
      "Desenvolvimento de aplicações web com Angular e Next.js com SSR.",
      "Criação de sistemas desktop com React e Electron.",
      "Implementação de backend com NestJS e libs internas em TypeScript.",
      "Aplicações mobile com React Native para Android e iOS.",
      "Estruturação de soluções com foco em reutilização de código e bibliotecas internas.",
      "Integração com Protheus, impressoras fiscais, teclados de automação e comunicação serial.",
    ],
    stack: [
      { name: "Angular", icon: "angular", color: "#dd0031" },
      { name: "Next.js", icon: "nextjs", color: "#ffffff" },
      { name: "React", icon: "react", color: "#61dafb" },
      { name: "Electron", icon: "electron", color: "#47848f" },
      { name: "NestJS", icon: "nestjs", color: "#e0234e" },
      { name: "React Native", icon: "react", color: "#61dafb" },
      { name: "Protheus", icon: "package", color: "#4cc2ff" },
    ] satisfies TechBadge[],
  },
  {
    period: "jan 2024 - jun 2024",
    type: "Presencial · Goiânia, GO",
    title: "Desenvolvedor FullStack Júnior",
    company: "CBCO Hospital de Olhos",
    description:
      "Participação na migração de sistema legado para web dentro de um ERP hospitalar, atuando no fluxo completo de backend e frontend.",
    highlights: [
      "Desenvolvimento de módulos com Java 8 e Spring Boot em arquitetura MVC.",
      "Construção de interfaces com React e TypeScript para sistema corporativo.",
      "Participação em modelagem de fluxo completo entre banco, API e frontend.",
      "Participação em organização de componentes e padronização visual com Storybook.",
      "Uso de Figma, Storybook, Git e GitHub no ciclo de desenvolvimento.",
    ],
    stack: [
      { name: "React", icon: "react", color: "#61dafb" },
      { name: "TypeScript", icon: "typescript", color: "#3178c6" },
      { name: "Java 8", icon: "java", color: "#f89820" },
      { name: "Spring Boot", icon: "spring", color: "#6db33f" },
      { name: "SQL", icon: "database", color: "#5fb3ff" },
      { name: "Storybook", icon: "storybook", color: "#ff4785" },
      { name: "Figma", icon: "figma", color: "#f24e1e" },
    ] satisfies TechBadge[],
  },
  {
    period: "jun 2023 - jan 2024",
    type: "Estágio · Goiânia, GO",
    title: "Desenvolvedor Fullstack",
    company: "CBCO Hospital de Olhos",
    description:
      "Entrada profissional na área com foco em desenvolvimento web, APIs REST, bancos relacionais e sustentação de frontend.",
    highlights: [
      "Atuação com JavaScript, TypeScript, React e Redux em ambiente corporativo.",
      "Contato direto com APIs REST, bancos de dados relacionais e arquitetura MVC.",
      "Participação em revisão de código, modelagem de interface e integração de serviços.",
      "Base prática de arquitetura de software e separação de camadas no início da trajetória.",
      "Uso de Spring Boot, Linux, Figma e práticas de desenvolvimento de software.",
    ],
    stack: [
      { name: "JavaScript", icon: "javascript", color: "#f7df1e" },
      { name: "TypeScript", icon: "typescript", color: "#3178c6" },
      { name: "React", icon: "react", color: "#61dafb" },
      { name: "Redux", icon: "redux", color: "#764abc" },
      { name: "Spring Boot", icon: "spring", color: "#6db33f" },
      { name: "SQL", icon: "database", color: "#5fb3ff" },
      { name: "Linux", icon: "linux", color: "#fcc624" },
    ] satisfies TechBadge[],
  },
];

export const projectItems = [
  {
    title: "Quiz Next",
    kind: "Projeto de interface",
    image: quizNext,
    description:
      "Experiência de quiz com dinâmica inspirada em game show, pensada para fluxo simples, leitura rápida e interação direta.",
    problem:
      "Transformar perguntas e respostas em uma experiência leve, visualmente compreensível e com boa cadência de uso.",
    contribution:
      "Construção completa da interface e da experiência em React/Next com foco em simplicidade e ritmo.",
    stack: ["Next.js", "TypeScript", "UI Flow"],
    liveUrl: "https://quiz-next-lac.vercel.app/",
  },
  {
    title: "Cart App",
    kind: "Simulação e-commerce",
    image: cartApp,
    description:
      "Protótipo funcional de carrinho para demonstrar comportamento de navegação, seleção e revisão de itens.",
    problem:
      "Representar uma jornada comum de compra com feedback visual claro e navegação previsível.",
    contribution:
      "Modelagem do fluxo principal de compra e do estado visual do carrinho.",
    stack: ["React", "State Management", "Component Design"],
    liveUrl: "https://cartapp-shoes.netlify.app/",
  },
  {
    title: "CallRegister",
    kind: "Ferramenta operacional",
    image: counterCalls,
    description:
      "Aplicação pública criada para auxiliar no controle diário de chamadas em uma operação de atendimento.",
    problem:
      "Ajudar agentes e rotinas operacionais a registrar volume e acompanhamento com menos fricção.",
    contribution:
      "Solução pragmática orientada a uso real, com foco em eficiência e velocidade de interação.",
    stack: ["React", "JavaScript", "Productivity Tool"],
    liveUrl: "https://callregister.netlify.app/",
  },
  {
    title: "DevFinances",
    kind: "Produto pessoal",
    image: devFinance,
    description:
      "Aplicação de controle financeiro com leitura simples de entradas, saídas e períodos.",
    problem:
      "Organizar informações financeiras sem sobrecarregar a interface nem a lógica de uso.",
    contribution:
      "Implementação do frontend e da organização visual de dados com recorte claro de fluxo.",
    stack: ["React", "TypeScript", "Redux"],
    liveUrl: "https://devfinances-jvsz.netlify.app/",
  },
  {
    title: "GitFinder",
    kind: "Integração com API",
    image: github,
    description:
      "Busca de usuários do GitHub consumindo API pública e apresentando informações essenciais do perfil.",
    problem:
      "Exercitar integração com dados externos e montagem de interface orientada a consulta.",
    contribution:
      "Consumo de API, tratamento de estado e exibição objetiva das informações principais.",
    stack: ["React", "API Consumption", "GitHub API"],
    liveUrl: "https://joaovsz.github.io/gitFinder/",
  },
];
