import React from "react";
import CreateAnimalDetails from "./CreateAnimalDetails/CreateAnimalDetails";
import UpdateAnimalDetails from "./UpdateAnimalDetails/UpdateAnimalDetails";
import { AnimalProps } from "@/app/animals/details/page";

function AnimalDetailsAction({
  method,
  id,
  animalData,
}: {
  method: string;
  id: string;
  animalData: AnimalProps;
}) {
  function selectAnimalDetailsAction(method: string) {
    switch (method) {
      case "POST":
        return <CreateAnimalDetails id={id} />;
      case "PATCH":
        return <UpdateAnimalDetails id={id} animalData={animalData} />;
      default:
        return <CreateAnimalDetails id={id} />;
    }
  }
  return selectAnimalDetailsAction(method);
}

export default AnimalDetailsAction;
