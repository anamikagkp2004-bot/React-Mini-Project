import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <h1>Welcome to ToyLand 🧸</h1>

      <p>Discover adorable toys for every child.</p>

      <button onClick={() => navigate("/toys")}>
        Explore Toys
      </button>
    </section>
  );
};

export default Hero;