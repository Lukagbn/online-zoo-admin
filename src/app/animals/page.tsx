"use client";
import React, { ChangeEvent, useEffect, useState } from "react";
import styles from "./page.module.scss";
import layout from "@/app/layout.module.scss";
import AnimalAction from "@/components/AnimalAction/AnimalAction";

function page() {
  const [dropDown, setDropDown] = useState<boolean | false>(false);
  const [switcher, setSwitcher] = useState<string | "POST">("POST");

  return (
    <section className={`${styles.animalManager} ${layout.container}`}>
      <h2>Animal Manager</h2>
      <div className={styles.selector}>
        <span>Select a method to start:</span>
        <div className={styles.dropDown} onClick={() => setDropDown(!dropDown)}>
          <span>{switcher}</span>
          {dropDown && (
            <ul>
              <li
                onClick={(e) => {
                  e.stopPropagation();
                  setSwitcher("POST");
                  setDropDown(false);
                }}
              >
                POST
              </li>
              <li
                onClick={(e) => {
                  e.stopPropagation();
                  setSwitcher("PATCH");
                  setDropDown(false);
                }}
              >
                PATCH
              </li>
            </ul>
          )}
        </div>
      </div>
      <AnimalAction method={switcher} />
    </section>
  );
}

export default page;
