import "./App.css";
import { useEffect, useState } from "react";
import RecipeCard from "./components/RecipeCard";

function App() {

  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async () => {

    const response = await fetch(
      "https://dummyjson.com/recipes"
    );

    const data = await response.json();

    setRecipes(data.recipes);
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <div className="container">

      {recipes.map((item) => (
        <RecipeCard
          key={item.id}
          name={item.name}
          cuisine={item.cuisine}
          image={item.image}
          rating={item.rating}
        />
      ))}

    </div>
  );
}

export default App;