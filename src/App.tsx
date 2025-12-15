import Listing from "./components/Listing";
import items from "./data/etsy.json";
import "./styles/main.css";

const App = () => {
  return <Listing items={items} />;
};

export default App;
