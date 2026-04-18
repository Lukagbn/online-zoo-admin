"use client";
import React from "react";
import styles from "./Aside.module.scss";
import Paw from "../Icons/Paw";
import AsideIcons from "../Icons/AsideIcons";
import { usePathname, useRouter } from "next/navigation";

const ASIDE_LIST = [
  { title: "Dashboard", url: "/" },
  { title: "Animals", url: "/animals" },
  //   { title: "Animals", url: "/animals" },
  //   { title: "Animals", url: "/animals" },
  //   { title: "Animals", url: "/animals" },
];

function Aside() {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <aside className={styles.aside}>
      {ASIDE_LIST.map((item, index) => {
        const isActive = pathname === item.url;
        return (
          <div
            key={index}
            className={
              isActive
                ? `${styles.asideBox} ${styles.asideBoxActive}`
                : `${styles.asideBox}`
            }
            onClick={() => router.push(item.url)}
          >
            <AsideIcons title={item.title} />
            <p className={styles.title}>{item.title}</p>
          </div>
        );
      })}
    </aside>
  );
}

export default Aside;
