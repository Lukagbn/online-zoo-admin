"use client";
import FormGroup from "@/components/FormGroup/FormGroup";
import Remove from "@/components/Icons/Remove";
import React, { useState } from "react";
import styles from "./page.module.scss";

function page() {
  const [id, setId] = useState<string | "">("");
  const [error, setError] = useState<string | null>(null);
  async function removeAnimal() {
    try {
      const res = await fetch(
        `https://online-zoo-backend.onrender.com/animals/${id}`,
        {
          method: "DELETE",
        },
      );
      if (id.length === 0) {
        setError("Id field musn't be empty!");
      }
      if (!res.ok && id.length !== 0) {
        setError("Incorrect ID!");
      }
      if (res.ok) {
        setError("Animal removed succesfully!");
      }
    } catch (error) {
      console.log("error");
    }
  }
  return (
    <section style={{ paddingInline: "20px", marginTop: "30px" }}>
      <h2 className={styles.heading}>Remove Animal</h2>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FormGroup
          labelFor={"Enter Animal ID"}
          type={"text"}
          placeholder={"Enter animal id"}
          value={id ?? ""}
          onChange={(e) => setId(e.target.value)}
          error={error ?? ""}
        />{" "}
        <button
          onClick={removeAnimal}
          style={{ background: "transparent", border: "none" }}
        >
          <Remove />
        </button>
      </div>
    </section>
  );
}

export default page;
