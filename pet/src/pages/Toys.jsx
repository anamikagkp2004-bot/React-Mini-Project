import { useState } from "react";
import toys from "../data/toys";
import ToyCard from "../components/ToyCard";
import SearchBar from "../components/SearchBar";

const Toys = () => {
  const [search, setSearch] = useState("");

  const filteredToys = toys.filter((toy) =>
    toy.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="toys-page">
      <h1>🧸 Our Cute Toys</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div className="toy-grid">
        {filteredToys.map((toy) => (
          <ToyCard
            key={toy.id}
            toy={toy}
          />
        ))}
      </div>
    </div>
  );
};

export default Toys;