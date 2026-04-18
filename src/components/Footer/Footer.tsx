import styles from "./Footer.module.scss";
import layout from "@/app/layout.module.scss";
import Link from "next/link";
import Logo from "../Logo/Logo";
import Socials from "../Socials/Socials";

function Footer() {
  const FOOTER_BRANDS = [
    { href: "#", img: "/yemdigital.svg", alt: "yem digital" },
    {
      href: "https://rs.school/courses/short-track",
      img: "/rsschoollogo.svg",
      alt: "rs school",
    },
  ];
  return (
    <footer className={styles.footer}>
      <div className={`${styles.footerContainer} ${layout.container}`}>
        <div className={styles.footerHeader}>
          <div className={styles.footerImgContainer}>
            <Logo color="white" />
            {FOOTER_BRANDS.map((item) => (
              <Link href={item.href} target="_blank" key={item.alt}>
                <img src={item.img} alt={item.alt} />
              </Link>
            ))}
          </div>
        </div>
        <hr className={styles.topLine} />
        <div className={styles.footerBody}>
          <Socials />
          <hr className={styles.bottomLine} />
          <ul className={styles.rights}>
            <li>© 2021 DinaK</li>
            <li>© Yem Digital</li>
            <li>© RSSchool</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
