import { useState } from "react";
import recipes from "./recipes";
import RecipeDetail from "./RecipeDetail";

function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [search, setSearch] = useState("");

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Simple Recipe App</h1>

      <input
        type="text"
        placeholder="Search recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8, width: 260 }}
      />

      <h3 style={{ marginTop: 20 }}>Recipe List</h3>
      <ul>
        {filteredRecipes.map((recipe) => (
          <li
            key={recipe.id}
            onClick={() => setSelectedRecipe(recipe)}
            style={{ cursor: "pointer", marginBottom: 6 }}
          >
            {recipe.name}
          </li>
        ))}
      </ul>

      <h3>Recipe Details</h3>
      <RecipeDetail recipe={selectedRecipe} />
    </div>
  );
}

export default App;