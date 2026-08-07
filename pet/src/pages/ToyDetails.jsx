
import toys from "../data/toys";
import "../style/ToyDetails.css";
import { useParams, useNavigate } from "react-router-dom";

const ToyDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const toy = toys.find((item) => item.id === Number(id));

  if (!toy) {
    return (
      <h1 className="not-found">
        Toy Not Found 😢
      </h1>
    );
  }

  return (
    <div className="details-container">

      <div className="details-image">

        <img
          src={toy.image}
          alt={toy.name}
        />

      </div>

      <div className="details-info">

        <h1>{toy.name}</h1>

        <p className="category">
          {toy.category}
        </p>

        <h2>⭐ {toy.rating}</h2>

        <h3>₹ {toy.price}</h3>

        <p className="description">
          This is a high quality toy for kids.
          Safe, cute and made with premium materials.
        </p>

     <button
  onClick={() => navigate("/success")}
>
  Buy Now
</button>

      </div>

    </div>
  );
};

export default ToyDetails;