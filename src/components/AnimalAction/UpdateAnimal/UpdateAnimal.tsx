"use client";
import FormGroup from "@/components/FormGroup/FormGroup";
import React, { useRef, useState } from "react";
import styles from "./UpdateAnimal.module.scss";

interface Animal {
  name: string;
  commonName: string;
  description: string;
}

interface AnimalProps {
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

function UpdateAnimal() {
  const [id, setId] = useState<string | "">("");
  const [animal, setAnimal] = useState<AnimalProps | null>(null);
  const [scientificName, setScientificName] = useState<boolean | false>(false);
  const [description, setDescription] = useState<boolean | false>(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editedScientificName, setEditedScientificName] = useState<
    string | null
  >("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [editedDescription, setEditedDescription] = useState<string | null>("");

  async function findById() {
    if (!id || id.trim() === "") {
      console.log("ID is empty");
      return;
    }
    try {
      const res = await fetch(
        `https://online-zoo-backend.onrender.com/animals/details/${id}`,
      );
      if (!res.ok) {
        setAnimal(null);
        return;
      }
      const result: AnimalProps = await res.json();
      setAnimal(result);
      setEditedScientificName(result.scientificName);
      setEditedDescription(result.description);
      setImagePreview(null);
      setImageFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.log("error", error);
    }
  }
  async function updateAnimalInfo() {
    const nothingChanged =
      animal?.scientificName === editedScientificName &&
      animal?.description === editedDescription &&
      imageFile === null;
    if (nothingChanged) {
      alert("You should enter at least one data!");
      return;
    }
    const formData = new FormData();

    if (editedScientificName !== animal?.scientificName) {
      formData.append("scientificName", editedScientificName ?? "");
    }
    if (editedDescription !== animal?.description) {
      formData.append("description", editedDescription ?? "");
    }
    if (imageFile) {
      formData.append("image", imageFile);
    }
    try {
      const res = await fetch(
        `https://online-zoo-backend.onrender.com/animals/details/${id}`,
        {
          method: "PATCH",
          body: formData,
        },
      );
      if (res.ok) {
        alert("Animal updated successfully!");
        findById();
      } else {
        const errorData = await res.json();
        console.log("Update failed:", errorData);
      }
    } catch (error) {
      console.log("error:", error);
    }
  }
  return (
    <form>
      <div className={styles.searchWrapper}>
        <FormGroup
          labelFor={"Animal ID"}
          type={"text"}
          placeholder={"Type animal ID"}
          onChange={(e) => setId(e.target.value)}
          error={""}
          value={id ?? ""}
        />
        <button
          className={styles.searchId}
          type="button"
          onClick={(e) => {
            findById();
            e.stopPropagation();
          }}
        >
          Find Animal
        </button>
      </div>
      {animal && (
        <div className={styles.previewBox}>
          <div className={styles.petCard}>
            <div className={styles.cardHeader}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setImageFile(file);
                  if (file) {
                    setImagePreview(URL.createObjectURL(file));
                  }
                }}
              />
              <img
                onClick={() => fileInputRef.current?.click()}
                style={
                  imagePreview || animal.image
                    ? { cursor: "pointer", maxWidth: "100%", height: "auto" }
                    : {
                        cursor: "pointer",
                        maxWidth: "50px",
                        height: "50px",
                        margin: "auto",
                        display: "block",
                      }
                }
                src={imagePreview ?? animal.image ?? "/animalMissing.svg"}
                alt="animal"
              />

              <button
                style={{ position: "absolute", right: "0px" }}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setImageFile(null);
                  setImagePreview(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
              >
                Restore
              </button>

              <p>{animal.animalId.name}</p>
            </div>
            <div className={styles.cardBody}>
              <h3 onClick={() => setScientificName(true)}>
                {scientificName ? (
                  <div className={styles.actionWrapper}>
                    <input
                      type="text"
                      onChange={(e) => {
                        setEditedScientificName(e.target.value);
                      }}
                      value={editedScientificName ?? animal.scientificName}
                    />
                    <div className={styles.actionOptions}>
                      <button
                        className={styles.save}
                        onClick={(e) => {
                          e.stopPropagation();
                          setScientificName(false);
                        }}
                      >
                        Save
                      </button>
                      <button
                        className={styles.cancel}
                        onClick={(e) => {
                          setScientificName(false);
                          setEditedScientificName(animal.scientificName);
                          e.stopPropagation();
                        }}
                      >
                        cancel
                      </button>
                    </div>
                  </div>
                ) : editedScientificName ? (
                  editedScientificName
                ) : (
                  animal.scientificName
                )}
              </h3>
              <div onClick={() => setDescription(true)}>
                {description ? (
                  <div className={styles.actionWrapper}>
                    <input
                      type="text"
                      onChange={(e) => {
                        setEditedDescription(e.target.value);
                      }}
                      value={editedDescription ?? animal.description}
                    />
                    <div className={styles.actionOptions}>
                      <button
                        className={styles.save}
                        onClick={(e) => {
                          e.stopPropagation();
                          setDescription(false);
                        }}
                      >
                        Save
                      </button>
                      <button
                        className={styles.cancel}
                        onClick={(e) => {
                          setDescription(false);
                          setEditedDescription(animal.description);
                          e.stopPropagation();
                        }}
                      >
                        cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className={styles.description}>
                    {editedDescription !== null
                      ? editedDescription
                      : animal.description}
                  </p>
                )}
              </div>
              <button
                className={styles.update}
                onClick={(e) => {
                  updateAnimalInfo();
                  e.preventDefault();
                }}
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

export default UpdateAnimal;
