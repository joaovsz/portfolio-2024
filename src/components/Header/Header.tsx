import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Header.module.css";

const navigationItems = [
  { href: "#about", label: "Sobre" },
  { href: "#experience", label: "Experiência" },
  { href: "#projects", label: "Projetos" },
  { href: "#contact", label: "Contato" },
];

export const Header = () => {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#home" aria-label="Ir para o topo">
        <span>JV</span>
        <strong>João Vitor</strong>
      </a>

      <nav className={styles.nav}>
        <ul>
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <a
        className={styles.cta}
        href="https://github.com/joaovsz"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
        <FiArrowUpRight />
      </a>
    </header>
  );
};
