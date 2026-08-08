import React, { useState, useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage() {
  // Holds the full list of plants fetched from the backend
  const [plants, setPlants] = useState([]);
  // Holds the current value typed into the search bar
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all plants from the backend once, when the component first mounts
  useEffect(() => {
    fetch("http://localhost:6001/plants")
      .then((response) => response.json())
      .then((data) => setPlants(data));
  }, []);

  // Called by NewPlantForm after a successful POST request
  // Adds the newly created plant (returned from the backend) to state
  function handleAddPlant(newPlant) {
    setPlants((currentPlants) => [...currentPlants, newPlant]);
  }

  // Filter the plants list based on the current search term
  // Case-insensitive match on the plant's name using String.includes()
  const filteredPlants = plants.filter((plant) =>
    plant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      <NewPlantForm onAddPlant={handleAddPlant} />
      <Search searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <PlantList plants={filteredPlants} />
    </main>
  );
}

export default PlantPage;