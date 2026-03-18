import {
  FiArrowUpRight,
  FiBriefcase,
  FiCode,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMapPin,
  FiPackage,
  FiShield,
} from "react-icons/fi";
import { FaJava, FaLinux } from "react-icons/fa";
import {
  SiAngular,
  SiElectron,
  SiFigma,
  SiJavascript,
  SiNestjs,
  SiNextdotjs,
  SiReact,
  SiRedux,
  SiSpring,
  SiStorybook,
  SiTypescript,
  SiMicrosoftsqlserver,
} from "react-icons/si";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import styles from "./App.module.css";
import { Header } from "./components/Header/Header";
import { Reveal } from "./components/Reveal/Reveal";
import {
  careerHighlights,
  experienceItems,
  focusAreas,
  profile,
  projectItems,
  skillGroups,
} from "./data/portfolio";
import "swiper/css";
import "swiper/css/pagination";

const techIcons = {
  angular: SiAngular,
  typescript: SiTypescript,
  java: FaJava,
  spring: SiSpring,
  shield: FiShield,
  sqlserver: SiMicrosoftsqlserver,
  nextjs: SiNextdotjs,
  react: SiReact,
  electron: SiElectron,
  nestjs: SiNestjs,
  package: FiPackage,
  figma: SiFigma,
  storybook: SiStorybook,
  javascript: SiJavascript,
  redux: SiRedux,
  linux: FaLinux,
  database: FiDatabase,
} as const;

const projectTechColors: Record<string, string> = {
  "Next.js": "#b8c0cc",
  TypeScript: "#5d8fd6",
  "UI Flow": "#e28a4f",
  React: "#6bbfd1",
  "State Management": "#8a78c7",
  "Component Design": "#d38d72",
  JavaScript: "#cdbb54",
  "Productivity Tool": "#6fa58e",
  Redux: "#8a78c7",
  "API Consumption": "#6992b7",
  "GitHub API": "#8d98a6",
};

const getExperienceDisplayTitle = (title: string) =>
  title
    .replace(/\s*-\s*(Júnior|Junior|Pleno|Sênior|Senior)$/i, "")
    .replace(/\s+(Júnior|Junior|Pleno|Sênior|Senior)$/i, "");

function App() {
  return (
    <div className={styles.pageShell}>
      <Header />

      <main>
        <section id="home" className={styles.heroSection}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <Reveal className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>Portfolio 2026</span>
              <h1 className={styles.heroTitle}>
                {profile.role}
              </h1>
              <p className={styles.heroDescription}>{profile.intro}</p>

              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <FiMapPin />
                  {profile.location}
                </span>
                <span className={styles.metaItem}>
                  <FiBriefcase />
                  {profile.experienceLabel}
                </span>
              </div>

              <div className={styles.ctaRow}>
                <a
                  className={styles.primaryButton}
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver LinkedIn
                  <FiArrowUpRight />
                </a>
                <a
                  className={styles.secondaryButton}
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explorar GitHub
                  <FiGithub />
                </a>
              </div>
            </div>

            <aside className={styles.heroPanel}>
              <div className={styles.panelHeader}>
                <span className={styles.panelLabel}>Resumo rápido</span>
                <p>{profile.summary}</p>
              </div>

              <div className={styles.highlightList}>
                {careerHighlights.map((item) => (
                  <div key={item.label} className={styles.highlightCard}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.socialLinks}>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                  <FiLinkedin />
                  LinkedIn
                </a>
                <a href={profile.links.github} target="_blank" rel="noreferrer">
                  <FiGithub />
                  GitHub
                </a>
              </div>
            </aside>
          </Reveal>
        </section>

        <section id="about" className={styles.contentSection}>
          <Reveal className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Sobre</span>
            <h2>Desenvolvimento de software com foco em produto, interface e entrega.</h2>
            <p>
              Experiência construída em sistemas corporativos, interfaces modernas,
              integrações complexas e projetos com diferentes contextos de uso.
            </p>
          </Reveal>

          <div className={styles.aboutGrid}>
            <Reveal className={styles.storyCard}>
              <div className={styles.cardIcon}>
                <FiLayers />
              </div>
              <h3>Experiência Técnica</h3>
              <p>{profile.about}</p>
            </Reveal>

            <Reveal className={styles.storyCard}>
              <div className={styles.cardIcon}>
                <FiCode />
              </div>
              <h3>Áreas de foco</h3>
              <div className={styles.pillGrid}>
                {focusAreas.map((area) => (
                  <span key={area} className={`${styles.pill} ${styles.pillSoft}`}>
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className={styles.skillsGrid}>
            {skillGroups.map((group) => (
              <Reveal key={group.title} className={styles.skillCard}>
                <span className={styles.skillLabel}>{group.label}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className={styles.pillGrid}>
                  {group.items.map((item) => (
                    <span key={item} className={`${styles.pill} ${styles.pillSoft}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className={styles.contentSection}>
          <Reveal className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Experiência</span>
            <h2>Experiência profissional em frontend, backend e arquitetura de interface.</h2>
            <p>
              Histórico com atuação em produto, sistemas internos, migração de legado,
              bibliotecas reutilizáveis e integrações com APIs e hardware.
            </p>
          </Reveal>

          <div className={styles.timeline}>
            {experienceItems.map((item) => (
              <Reveal
                key={`${item.title}-${item.company}-${item.period}`}
                className={styles.timelineCard}
              >
                <div className={styles.timelineCardHeader}>
                  <div>
                    <h3>{getExperienceDisplayTitle(item.title)}</h3>
                    <p className={styles.companyName}>{item.company}</p>
                    <p className={styles.companyMeta}>
                      <span>{item.type}</span>
                      <span>{item.period}</span>
                    </p>
                  </div>
                </div>

                <div className={styles.timelineCardBody}>
                  <p className={styles.timelineDescription}>{item.description}</p>
                  <ul className={styles.timelineList}>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.experienceSkills}>
                  {item.stack.map((tech) => {
                    const Icon = techIcons[tech.icon as keyof typeof techIcons];

                    return (
                      <span
                        key={tech.name}
                        className={styles.skillBadge}
                        style={{ "--badge-color": tech.color } as React.CSSProperties}
                      >
                        <Icon />
                        {tech.name}
                      </span>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className={styles.contentSection}>
          <Reveal className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Projetos</span>
            <h2>Projetos do início da minha carreira.</h2>
            <p>
              Projetos do início da jornada, voltados a interface, integração, utilidade
              prática e experimentação com diferentes stacks.
            </p>
          </Reveal>

          <Reveal className={styles.projectCarouselCard}>
            <Swiper
              className={styles.projectSwiper}
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 4500, disableOnInteraction: false }}
            >
              {projectItems.map((project) => (
                <SwiperSlide key={project.title}>
                  <article className={styles.projectSlide}>
                    <div className={styles.projectImageWrap}>
                      <img
                        className={styles.projectImage}
                        src={project.image}
                        alt={`Prévia do projeto ${project.title}`}
                        loading="lazy"
                      />
                    </div>

                    <div className={styles.projectBody}>
                      <div className={styles.projectHeader}>
                        <span className={styles.projectKind}>{project.kind}</span>
                        <h3>{project.title}</h3>
                      </div>

                      <p>{project.description}</p>

                      <div className={styles.projectMeta}>
                        <div>
                          <span className={styles.metaLabel}>Problema</span>
                          <p>{project.problem}</p>
                        </div>
                        <div>
                          <span className={styles.metaLabel}>Contribuição</span>
                          <p>{project.contribution}</p>
                        </div>
                      </div>

                      <div className={styles.pillGrid}>
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`${styles.pill} ${styles.projectPill}`}
                            style={{ "--pill-color": projectTechColors[tech] ?? "#b07a53" } as React.CSSProperties}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className={styles.projectActions}>
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          Ver projeto
                          <FiArrowUpRight />
                        </a>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </Reveal>
        </section>

        <section id="contact" className={styles.contactSection}>
          <Reveal className={styles.contactCard}>
            <span className={styles.eyebrow}>Contato</span>
            <h2>Aberto a conversas sobre produto, frontend e experiências digitais.</h2>
            <p>
              LinkedIn e GitHub concentram o histórico profissional, projetos públicos
              e pontos de contato para novas oportunidades.
            </p>
            <div className={styles.ctaRow}>
              <a
                className={styles.primaryButton}
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                Falar via LinkedIn
                <FiArrowUpRight />
              </a>
              <a
                className={styles.secondaryButton}
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
              >
                Ver repositórios
                <FiGithub />
              </a>
            </div>
          </Reveal>
        </section>
      </main>
    </div>
  );
}

export default App;
