function RecipeDetail({ recipe }) {
  if (!recipe) return <p>Select a recipe</p>;

  return (
    <div>
      <h2>{recipe.name}</h2>

      <h4>Ingredients:</h4>
      <ul>
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <p>{recipe.instructions}</p>
    </div>
  );
}

export default RecipeDetail;