"use client";
import React, { ChangeEvent } from "react";
import styles from "./FormGroup.module.scss";

function FormGroup({
  labelFor,
  type,
  placeholder,
  error,
  onChange,
  value,
}: {
  labelFor: string;
  type: string;
  placeholder: string;
  error: string;
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  value?: string;
}) {
  return (
    <>
      {" "}
      {type !== "largeText" ? (
        <div className={styles.formGroup}>
          <label htmlFor={labelFor}>{placeholder}</label>
          <input
            id={labelFor}
            type={type}
            placeholder={placeholder}
            onChange={onChange}
            value={value}
          />
          <span className={styles.error}>{error}</span>
        </div>
      ) : (
        <div className={styles.formGroup}>
          <label htmlFor={labelFor}>{placeholder}</label>
          <textarea
            id={labelFor}
            placeholder={placeholder}
            onChange={onChange}
            value={value}
          ></textarea>
          <span className={styles.error}>{error}</span>
        </div>
      )}
    </>
  );
}

export default FormGroup;
