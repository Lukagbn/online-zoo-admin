import Dashboard from "./Dashboard";
import Paw from "./Paw";

function AsideIcons({ title }: { title: string }) {
  switch (title.toLowerCase()) {
    case "animals":
      return <Paw />;
    case "dashboard":
      return <Dashboard />;
    case "calendar":
      return <Paw />;
    case "in_person":
      return <Paw />;
    case "location":
      return <Paw />;
    case "clock":
      return <Paw />;
    default:
      return <Paw />;
  }
}

export default AsideIcons;
