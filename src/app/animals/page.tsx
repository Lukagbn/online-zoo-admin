"use client";
import React, { ChangeEvent, useEffect, useState } from "react";
import styles from "./page.module.scss";
import layout from "@/app/layout.module.scss";
import FormGroup from "@/components/FormGroup/FormGroup";
import CreateAnimal from "@/components/AnimalAction/CreateAnimal/CreateAnimal";
import AnimalAction from "@/components/AnimalAction/AnimalAction";

interface AnimalProps {
  name: string;
  commonName: string;
  description: string;
}

function page() {
  const [dropDown, setDropDown] = useState<boolean | false>(false);
  const [success, setSuccess] = useState<boolean | false>(false);
  const [switcher, setSwitcher] = useState<string | "POST">("POST");
  const [nameError, setNameError] = useState<string | null>(null);
  const [commonNameError, setcommonNameError] = useState<string | null>(null);
  const [descriptionError, setdescriptionError] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [commonName, setcommonName] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);

  async function createAnimal(data: AnimalProps) {
    try {
      const res = await fetch(
        "https://online-zoo-backend.onrender.com/animals",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );
      if (!res.ok) {
        console.log(await res.json());
      }
    } catch (error) {
      console.log("error:", error);
    }
  }
  function checkName(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const input = e.target.value;
    setName(input);
    if (input.length === 0) {
      setNameError("Name required!");
    } else if (input.length < 3) {
      setNameError("Name should be at least 3 characters!");
    } else {
      setNameError(null);
    }
  }
  function checkCommonName(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const input = e.target.value;
    setcommonName(input);
    if (input.length === 0) {
      setcommonNameError("Common name required!");
    } else if (input.length < 3) {
      setcommonNameError("Common name should be at least 3 characters!");
    } else {
      setcommonNameError(null);
    }
  }
  function checkDescription(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const input = e.target.value;
    setDescription(input);
    if (input.length === 0) {
      setdescriptionError("Description required!");
    } else if (input.length < 10) {
      setdescriptionError("Description name should be at least 10 characters!");
    } else {
      setdescriptionError(null);
    }
  }
  function clearInputs() {
    setName(null);
    setNameError(null);
    setcommonName(null);
    setcommonNameError(null);
    setDescription(null);
    setdescriptionError(null);
  }
  function validateAll() {
    let isValid = true;
    if (!name || name.length === 0) {
      setNameError("Name required!");
      isValid = false;
    } else if (name.length < 3) {
      setNameError("Name should be at least 3 characters!");
      isValid = false;
    }
    if (!commonName || commonName.length === 0) {
      setcommonNameError("Common name required!");
      isValid = false;
    } else if (commonName.length < 3) {
      setcommonNameError("Common name should be at least 3 characters!");
      isValid = false;
    }
    if (!description || description.length === 0) {
      setdescriptionError("Description required!");
      isValid = false;
    } else if (description.length < 10) {
      setdescriptionError("Description should be at least 10 characters!");
      isValid = false;
    }
    return isValid;
  }
  const handleSubmit = () => {
    if (switcher === "POST") {
      const isValid = validateAll();
      if (isValid) {
        createAnimal({
          name: name!,
          commonName: commonName!,
          description: description!,
        });
        setSuccess(true);
      } else {
        setSuccess(false);
      }
    } else {
      console.log("PATCH logic here");
    }
  };
  useEffect(() => {
    clearInputs();
  }, [switcher]);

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
