"use client";
import React, { useEffect, useState } from "react";
import styles from "./Navbar.module.scss";
import layout from "@/app/layout.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../Logo/Logo";
import Socials from "../Socials/Socials";

function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [popUp, setpopUp] = useState(false);
  const NAVBAR_LIST = [
    { title: "about", url: "/" },
    { title: "products", url: "/products" },
  ];
  function LogOut() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.reload();
  }
  useEffect(() => {
    if (popUp) {
      document.documentElement.classList.add("noScroll");
      document.body.classList.add("noScroll");
    } else {
      document.documentElement.classList.remove("noScroll");
      document.body.classList.remove("noScroll");
    }
  }, [popUp]);
  return (
    <>
      <header className={styles.header}>
        <div className={`${styles.container} ${layout.container}`}>
          <Link href={"#"} className={styles.logo}>
            <Logo color="black" />
          </Link>
          <nav className={styles.nav}>
            <ul
              className={`${styles.navList} ${active ? styles.navListActive : ""}`}
            >
              {NAVBAR_LIST.map((item) => {
                const isActive =
                  pathname === item.url ||
                  (item.url.startsWith("/zoos") &&
                    pathname.startsWith("/zoos"));
                return (
                  <li
                    key={item.title}
                    className={`${isActive ? styles.active : ""}`}
                  >
                    <Link href={item.url}>{item.title}</Link>
                  </li>
                );
              })}
            </ul>
            <Socials isNavbar={true} />
          </nav>
          <div
            className={`${styles.burger} ${active ? styles.burgerActive : ""}`}
            onClick={() => setActive(!active)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          <h1 className={styles.visuallyHidden}>online-zoo</h1>
        </div>
      </header>
      {popUp && (
        <div className={styles.overlay} onClick={() => setpopUp(!popUp)}>
          <dialog
            open
            className={styles.authDialogContainer}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={styles.closeModal}
              onClick={() => setpopUp(!popUp)}
            >
              X
            </span>

            <div
              className={`${styles.loggedInUser} ${styles.loggedInUserActive}`}
            >
              <button className={styles.logOutBtn} onClick={() => LogOut()}>
                Log out
              </button>
            </div>
          </dialog>
        </div>
      )}
    </>
  );
}

export default Navbar;
