import { useState, useEffect } from "react";

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const APIURL = "http://localhost:4000/drivers";

  useEffect(() => {
    fetch(APIURL)
      .then((res) => res.json())
      .then(setDrivers)
      .catch((err) => console.log("Failed to fetch data for drivers:", err));
  }, []);

  return (
    <div>
      <h1>DriverList</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone number</th>
            <th>E-mail</th>
            <th>Address details</th>
          </tr>
        </thead>
        <tbody>
          {drivers.map((driver) => (
            <tr key={driver.driverId}>
              <td>{driver.name}</td>
              <td>{driver.phone}</td>
              <td>{driver.email}</td>
              <td>
                {driver.address.street} {driver.address.zip}{" "}
                {driver.address.city}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default Drivers;
