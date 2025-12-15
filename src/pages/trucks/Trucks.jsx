import { useState, useEffect } from "react";

const Trucks = () => {
  const [trucks, setTrucks] = useState([]);
  const APIURL = "http://localhost:4000/trucks";

  useEffect(() => {
    fetch(APIURL)
      .then((res) => res.json())
      .then(setTrucks)
      .catch((err) => console.log("Failed to fetch data for trucks:", err));
  }, []);

  return (
    <div>
      <h1>TruckList</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Weight (kg)</th>
            <th>Capacity (ton)</th>
          </tr>
        </thead>
        <tbody>
          {trucks.map((truck) => (
            <tr key={truck.truckId}>
              <td>{truck.name}</td>
              <td>{truck.weight}</td>
              <td>{truck.capacity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Trucks;
