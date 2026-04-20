"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Link from "next/link";
import AnimalDetailsAction from "@/components/AnimalAction/AnimalDetailsAction";

function page() {
  const [switcher, setSwitcher] = useState<string | "POST">("POST");
  return (
    <section>
      <h2>Animal Details</h2>
      <div>
        <span onClick={() => setSwitcher("POST")}>POST</span>
        <span onClick={() => setSwitcher("PATCH")}>PATCH</span>
      </div>
      <AnimalDetailsAction method={switcher} />
    </section>
  );
}

export default page;
