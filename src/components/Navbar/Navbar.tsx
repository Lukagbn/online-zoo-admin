import React from "react";
import styles from "./Navbar.module.scss";
import layout from "@/app/layout.module.scss";
import Link from "next/link";
import Logo from "../Logo/Logo";

function Navbar() {
  return (
    <>
      <header className={styles.header}>
        <div className={`${styles.container} ${layout.container}`}>
          <Link
            href={"https://online-zoo-react.vercel.app/"}
            className={styles.logo}
          >
            <Logo color="black" />
          </Link>
          <h1 className={styles.visuallyHidden}>online-zoo</h1>
        </div>
      </header>
    </>
  );
}

export default Navbar;
