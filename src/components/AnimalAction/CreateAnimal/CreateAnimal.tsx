"use client";
import FormGroup from "@/components/FormGroup/FormGroup";
import React, { ChangeEvent, useState } from "react";
import styles from "./CreateAnimal.module.scss";
import Link from "next/link";

interface AnimalProps {
  name: string;
  commonName: string;
  description: string;
}

function CreateAnimal() {
  const [nameError, setNameError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | false>(false);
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
  };
  return (
    <form className={styles.form}>
      <FormGroup
        labelFor={"animalName"}
        type={"text"}
        placeholder={"Name"}
        onChange={checkName}
        error={nameError ?? ""}
        value={name ?? ""}
      />
      <FormGroup
        labelFor={"commonName"}
        type={"text"}
        placeholder={"Common Name"}
        onChange={checkCommonName}
        error={commonNameError ?? ""}
        value={commonName ?? ""}
      />
      <FormGroup
        labelFor={"description"}
        type={"largeText"}
        placeholder={"Description"}
        onChange={checkDescription}
        error={descriptionError ?? ""}
        value={description ?? ""}
      />
      <button
        className={`${styles.submitForm} ${styles.submitFormPost}`}
        onClick={handleSubmit}
        type="button"
      >
        Create new animal
      </button>
      <Link className={styles.goTo} href={"/animals/details"}>
        Go To Details
      </Link>
      {success && <span>Animal Created!</span>}
    </form>
  );
}

export default CreateAnimal;
