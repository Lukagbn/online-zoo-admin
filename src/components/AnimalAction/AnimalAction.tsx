import React from "react";
import CreateAnimal from "./CreateAnimal/CreateAnimal";
import UpdateAnimal from "./UpdateAnimal/UpdateAnimal";

function AnimalAction({ method }: { method: string }) {
  function selectAnimalAction(method: string) {
    switch (method) {
      case "POST":
        return <CreateAnimal method="POST" />;
      case "PATCH":
        return <UpdateAnimal />;
    }
  }
  return selectAnimalAction(method);
}

export default AnimalAction;
