import React from "react";
import CreateAnimalDetails from "./CreateAnimalDetails/CreateAnimalDetails";
import UpdateAnimalDetails from "./UpdateAnimalDetails/UpdateAnimalDetails";

function AnimalDetailsAction({ method }: { method: string }) {
  function selectAnimalDetailsAction(method: string) {
    switch (method) {
      case "POST":
        return <CreateAnimalDetails />;
      case "PATCH":
        return <UpdateAnimalDetails />;
      default:
        return <CreateAnimalDetails />;
    }
  }
  return selectAnimalDetailsAction(method);
}

export default AnimalDetailsAction;
