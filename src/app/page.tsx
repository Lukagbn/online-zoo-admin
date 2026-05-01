"use client";
import Image from "next/image";
import styles from "./page.module.scss";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [totalAnimals, setTotalAnimals] = useState<number | null>(null);
  async function fetchAnimals() {
    try {
      const res = await fetch(
        "https://online-zoo-backend.onrender.com/animals",
      );
      const result = await res.json();
      setTotalAnimals(result.data.length);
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
        <h3>Total Animals</h3>
        <p>{totalAnimals ?? "Loading..."}</p>
        <button
          onClick={() => router.push("https://online-zoo-react.vercel.app/")}
        >
          View
        </button>
      </div>
    </div>
  );
}
