import Link from "next/link";
import LogoMark from "./LogoMark";
import styles from "./SiteFooter.module.css";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Sayt",
    links: [
      { label: "Bosh sahifa", href: "/" },
      { label: "Qo'llanma", href: "/learn" },
      { label: "Yuklash", href: "/download" },
      { label: "Relizlar", href: "/releases" },
    ],
  },
  {
    heading: "Loyiha",
    links: [
      { label: "Ilovalar", href: "/apps" },
      { label: "Foydali dasturlar", href: "/utils" },
      { label: "Foydali havolalar", href: "/links" },
      { label: "Reliz kalendari", href: "/releases/calendar" },
    ],
  },
  {
    heading: "Hamjamiyat",
    links: [
      { label: "Telegram guruhi", href: "https://t.me/xinux", external: true },
      { label: "Forgejo", href: "https://git.oss.uzinfocom.uz/xinux", external: true },
      { label: "Hydra", href: "https://hydra.xinux.uz", external: true },
      { label: "Mahalliylashtirish", href: "/l10n" },
      { label: "Tarjimonlar guruhi", href: "https://t.me/uzbekl10n", external: true },
    ],
  },
];

function FooterLinkItem({ link }: { link: FooterLink }) {
  if (link.external) {
    return (
      <a className={styles.link} href={link.href} target="_blank" rel="noreferrer">
        {link.label}
      </a>
    );
  }
  return (
    <Link className={styles.link} href={link.href}>
      {link.label}
    </Link>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.brandLine}>
              <span className={styles.brandMark}>
                <LogoMark size={26} />
              </span>
              <span>Xinux</span>
            </div>
            <p className={styles.tagline}>Linux rivojlantirish hamjamiyati</p>
          </div>

          <div className={styles.columns}>
            {columns.map((column) => (
              <div className={styles.column} key={column.heading}>
                <div className={styles.heading}>{column.heading}</div>
                <ul className={styles.list}>
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}-${link.href}`}>
                      <FooterLinkItem link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {year} Xinux hamjamiyati</span>
          <span className={styles.credit}>
            Sayt muallifi:{" "}
            <a href="https://t.me/SvRvS_3003" target="_blank" rel="noreferrer">
              SvRvS
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
