"use client";
import FormGroup from "@/components/FormGroup/FormGroup";
import React, { useEffect, useState } from "react";
import styles from "./UpdateAnimalDetails.module.scss";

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

function UpdateAnimalDetails({
  id,
  animalData,
}: {
  id: string;
  animalData: AnimalProps;
}) {
  const [formData, setFormData] = useState<Partial<AnimalProps>>(animalData);
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    if (animalData) {
      setFormData(animalData);
    }
  }, [animalData]);
  if (!animalData) {
    return <div>Please provide correct ID</div>;
  }
  const handleInputChange = (key: keyof AnimalProps, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  async function handleUpdate() {
    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "animalId" && key !== "image" && value !== undefined) {
        data.append(key, String(value));
      }
    });

    if (imageFile) {
      data.append("image", imageFile);
    }

    try {
      const res = await fetch(
        `https://online-zoo-backend.onrender.com/animals/details/${id}`,
        {
          method: "PATCH",
          body: data,
        },
      );

      if (res.ok) {
        alert("Changes saved successfully!");
      } else {
        const errorData = await res.json();
        console.error("Update failed:", errorData);
        alert("Failed to update: " + (errorData.message || "Server Error"));
      }
    } catch (error) {
      console.error("Connection error:", error);
      alert("Check your internet connection.");
    }
  }
  return (
    <section>
      <form onSubmit={(e) => e.preventDefault()}>
        {Object.entries(animalData).map(([key, value]) => {
          if (
            key === "animalId" ||
            key === "image" ||
            key === "__v" ||
            key === "_id"
          )
            return null;

          return (
            <div key={key} className={styles.fieldRow}>
              <FormGroup
                labelFor={key}
                placeholder={key}
                type={key === "detailedDescription" ? "largeText" : "text"}
                value={String(formData[key as keyof AnimalProps] || "")}
                onChange={(e) =>
                  handleInputChange(key as keyof AnimalProps, e.target.value)
                }
                error=""
              />
              <button
                type="button"
                onClick={() =>
                  handleInputChange(key as keyof AnimalProps, String(value))
                }
              >
                Reset
              </button>
            </div>
          );
        })}
        <div className={styles.imageSection}>
          <label>Animal Image</label>
          <input
            type="file"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          />
          {animalData.image && !imageFile && (
            <>
              <p>Current image: </p>
              <img
                style={{ width: "100%", objectFit: "cover" }}
                src={`${animalData.image}`}
                alt="animal image"
              />
            </>
          )}
        </div>

        <button
          type="button"
          className={styles.submitBtn}
          onClick={handleUpdate}
        >
          Update All Details
        </button>
      </form>
    </section>
  );
}

export default UpdateAnimalDetails;
