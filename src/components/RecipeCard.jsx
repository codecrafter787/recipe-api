function RecipeCard(props) {
  return (
    <div className="card">

      <img src={props.image} />

      <div className="card-content">

        <h2>{props.name}</h2>

        <p>
          Cuisine: {props.cuisine}
        </p>

        <div className="rating">
          ⭐ {props.rating}
        </div>

      </div>

    </div>
  );
}

export default RecipeCard;