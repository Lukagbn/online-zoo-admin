"use client";
import FormGroup from "@/components/FormGroup/FormGroup";
import React, { useState } from "react";
import styles from "./CreateAnimalDetails.module.scss";

function CreateAnimalDetails({ id }: { id: string }) {
  const [commonName, setCommonName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [size, setSize] = useState("");
  const [diet, setDiet] = useState("");
  const [habitat, setHabitat] = useState("");
  const [range, setRange] = useState("");
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [desc, setDesc] = useState("");
  const [detailedDesc, setDetailedDesc] = useState("");
  const [video, setVideo] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  async function createAnimalInfo() {
    const requiredFields = [
      commonName,
      scientificName,
      size,
      diet,
      habitat,
      range,
      lat,
      lng,
      desc,
      detailedDesc,
      video,
    ];
    const isFormIncomplete = requiredFields.some(
      (field) => !field || field.trim() === "",
    );
    const isImageMissing = !imageFile;

    if (isFormIncomplete || isImageMissing) {
      alert(
        "All fields are required! Please fill out every input and upload an image.",
      );
      return;
    }
    const formData = new FormData();
    formData.append("animalId", id);
    formData.append("commonName", commonName);
    formData.append("scientificName", scientificName);
    formData.append("size", size);
    formData.append("diet", diet);
    formData.append("habitat", habitat);
    formData.append("range", range);
    formData.append("latitude", lat);
    formData.append("longitude", lng);
    formData.append("description", desc);
    formData.append("detailedDescription", detailedDesc);
    formData.append("video", video);

    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      const res = await fetch(
        `https://online-zoo-backend.onrender.com/animals/details/${id}`,
        {
          method: "POST",
          body: formData,
        },
      );

      if (res.ok) {
        alert("Animal details created successfully!");
      } else {
        const err = await res.json();
        alert(`Error: ${err.message}`);
      }
    } catch (error) {
      console.error("error:", error);
    }
  }
  return (
    <section>
      <form>
        <FormGroup
          labelFor="CommonName"
          type="text"
          placeholder="CommonName"
          error={""}
          onChange={(e) => setCommonName(e.target.value)}
        />
        <FormGroup
          labelFor="ScientificName"
          type="text"
          placeholder="ScientificName"
          error={""}
          onChange={(e) => setScientificName(e.target.value)}
        />
        <FormGroup
          labelFor="Size"
          type="text"
          placeholder="Size"
          error={""}
          onChange={(e) => setSize(e.target.value)}
        />
        <FormGroup
          labelFor="Diet"
          type="text"
          placeholder="Diet"
          error={""}
          onChange={(e) => setDiet(e.target.value)}
        />
        <FormGroup
          labelFor="Habitat"
          type="text"
          placeholder="Habitat"
          error={""}
          onChange={(e) => setHabitat(e.target.value)}
        />
        <FormGroup
          labelFor="Range"
          type="text"
          placeholder="Range"
          error={""}
          onChange={(e) => setRange(e.target.value)}
        />
        <FormGroup
          labelFor="Latitude"
          type="text"
          placeholder="Latitude"
          error={""}
          onChange={(e) => setLat(e.target.value)}
        />
        <FormGroup
          labelFor="Longitude"
          type="text"
          placeholder="Longitude"
          error={""}
          onChange={(e) => setLng(e.target.value)}
        />
        <FormGroup
          labelFor="Description"
          type="text"
          placeholder="Description"
          error={""}
          onChange={(e) => setDesc(e.target.value)}
        />
        <FormGroup
          labelFor="Detailed Description"
          type="text"
          placeholder="Detailed Description"
          error={""}
          onChange={(e) => setDetailedDesc(e.target.value)}
        />
        <FormGroup
          labelFor="Video"
          type="text"
          placeholder="Video"
          error={""}
          onChange={(e) => setVideo(e.target.value)}
        />
        <div className="file-input">
          <label>Upload Animal Image</label>
          <input
            type="file"
            onChange={(e) =>
              setImageFile(e.target.files ? e.target.files[0] : null)
            }
          />
        </div>
        <button
          className={styles.create}
          type="button"
          onClick={createAnimalInfo}
        >
          Create Animal Details
        </button>
      </form>
    </section>
  );
}

export default CreateAnimalDetails;
