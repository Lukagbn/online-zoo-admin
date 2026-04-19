import FormGroup from "@/components/FormGroup/FormGroup";
import React from "react";

function UpdateAnimal() {
  return (
    <form>
      <FormGroup
        labelFor={"Animal ID"}
        type={"text"}
        placeholder={"Type animal ID"}
        error={""}
        value={""}
      />
    </form>
  );
}

export default UpdateAnimal;
