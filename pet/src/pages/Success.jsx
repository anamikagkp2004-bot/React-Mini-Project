import { useNavigate } from "react-router-dom";
import "../style/Success.css";

const Success = () => {

  const navigate = useNavigate();

  return (
    <div className="success-page">

      <div className="success-card">

        <div className="check">
          ✔
        </div>

        <h1>Order Successful!</h1>

        <p>
          Thank you for shopping with ToyLand.
        </p>

        <button
          onClick={() => navigate("/toys")}
        >
          Continue Shopping
        </button>

      </div>

    </div>
  );
};

export default Success;