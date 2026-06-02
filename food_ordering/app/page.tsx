import Navbar from "@/Components/Navbar";
import FoodList from "@/Components/FoodList";
import { getFoods } from "./actions/foodActions";

export default async function Home() {
  const foods = await getFoods();

  return (
    <>
      <Navbar />

      <h1>Welcome To Food Ordering System</h1>

      <FoodList foods={foods} />
    </>
  );
}
