"use client";
import Image from "next/image";
import styles from "./page.module.scss";
import { useEffect, useState } from "react";

export default function Home() {
  const [totalAnimals, setTotalAnimals] = useState<number | null>(null);
  async function fetchAnimals() {
    try {
      const res = await fetch(
        "https://online-zoo-backend.onrender.com/animals",
      );
      const result = await res.json();
      setTotalAnimals(result.data.length);
      console.log(result);
    } catch (error) {
      console.log("error: ", error);
    }
  }
  useEffect(() => {
    fetchAnimals();
  }, []);
  return (
    <div className={styles.dashboard}>
      <h2>Dashboard</h2>
      <div className={styles.card}>
        <p>Total Animals</p>
        <p>{totalAnimals}</p>
      </div>
      <div className={styles.card}>
        <p>Total Animals</p>
        <p>{totalAnimals}</p>
      </div>
    </div>
  );
}
