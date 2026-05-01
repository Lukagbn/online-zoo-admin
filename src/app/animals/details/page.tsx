"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Link from "next/link";
import AnimalDetailsAction from "@/components/AnimalAction/AnimalDetailsAction";
import FormGroup from "@/components/FormGroup/FormGroup";
import layout from "@/app/layout.module.scss";

interface Animal {
  _id?: string;
  name: string;
  commonName: string;
  description: string;
}

export interface AnimalProps {
  animalId: Animal;
  commonName: string;
  scientificName: string;
  size: string;
  diet: string;
  habitat: string;
  range: string;
  latitude: string;
  longitude: string;
  description: string;
  detailedDescription: string;
  image: string;
  video: string;
}

function page() {
  const [animal, setAnimal] = useState<AnimalProps | null>(null);
  const [switcher, setSwitcher] = useState<string | "POST">("POST");
  const [dropDown, setDropDown] = useState<boolean | false>(false);
  const [id, setId] = useState<string | "">("");
  const [message, setMessage] = useState<string | null>(null);
  async function findAnimalById() {
    setMessage(null);
    if (!id || id.trim() === "") {
      setMessage("Please enter valid ID");
      return;
    }
    try {
      const res = await fetch(
        `https://online-zoo-backend.onrender.com/animals/details/${id}`,
      );
      if (res.status === 500 || res.status === 400) {
        setMessage("incorrect ID");
      }
      if (res.status === 404) {
        setMessage("Details didn't exist");
      }
      const result: AnimalProps = await res.json();
      if (res.ok && result && result.animalId._id) {
        setAnimal(result);
        setMessage("details already exist for this animal");
      }
    } catch (error) {
      console.log("error: ", error);
    }
  }
  return (
    <section style={{ marginBlock: "30px" }} className={layout.container}>
      <h2 className={styles.header}>Animal Details</h2>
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
      <div className={styles.searchWrapper}>
        <FormGroup
          labelFor={"Animal ID"}
          type={"text"}
          placeholder={"Type animal ID"}
          onChange={(e) => {
            setId(e.target.value);
            if (message) setMessage(null);
          }}
          error={""}
          value={id ?? ""}
        />
        <button
          className={styles.searchId}
          type="button"
          onClick={(e) => {
            findAnimalById();
            e.stopPropagation();
          }}
        >
          Find Animal
        </button>
        {message && (
          <span
            style={
              message === "details already exist for this animal" ||
              message === "incorrect ID"
                ? { color: "red" }
                : { color: "green" }
            }
          >
            {message}
          </span>
        )}
      </div>
      {animal && (
        <AnimalDetailsAction method={switcher} id={id} animalData={animal} />
      )}
    </section>
  );
}

export default page;
