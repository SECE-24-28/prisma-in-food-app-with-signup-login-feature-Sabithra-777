import Navbar from "@/Components/Navbar";
import FoodList from "@/Components/FoodList";
import { getFoods } from "./actions/foodActions";

export default async function Home() {
  const foods = await getFoods();

  return (
    <>
      <Navbar />
      <div className="home-container">
        <h1 className="home-title">Welcome, Sabithra 👋</h1>
        <FoodList foods={foods} />
      </div>
    </>
  );
}
