import "./ToyCard.css";
import { FaHeart, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const ToyCard = ({ toy }) => {
  const navigate = useNavigate();

  const [favorite, setFavorite] = useState(false);

  return (
    <div className="toy-card">
      <div
        className={favorite ? "favorite active" : "favorite"}
        onClick={() => setFavorite(!favorite)}
      >
        <FaHeart />
      </div>

      <img
        src={toy.image}
        alt={toy.name}
        className="toy-image"
      />

      <h2>{toy.name}</h2>

      <div className="rating">
        <FaStar />
        <span>{toy.rating}</span>
      </div>

      <h3>₹{toy.price}</h3>

    <button
    className="view-btn"
    onClick={() => navigate(`/toy/${toy.id}`)}
    >
    View Details
   </button>
    </div>
  );
};

export default ToyCard;