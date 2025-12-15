import { useState, useEffect } from "react";

const RegisterDriver = () => {
  const [driver, setDriver] = useState({
    name: "",
    license: "",
    phone: "",
    email: "",
    street: "",
    zip: "",
    city: "",
    assignedTruck: "",
    agreeToTerms: false,
  });

  const [trucks, setTrucks] = useState([]);

  // Hent trucks til dropdown
  useEffect(() => {
    fetch("http://localhost:4000/trucks")
      .then(res => res.json())
      .then(setTrucks)
      .catch(err => console.log("Failed to fetch trucks:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDriver(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDriver = {
      name: driver.name,
      license: driver.license,
      phone: driver.phone,
      email: driver.email,
      address: {
        street: driver.street,
        zip: driver.zip,
        city: driver.city,
      },
      assignedTruck: driver.assignedTruck,
    };

    fetch("http://localhost:4000/drivers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newDriver),
    })
      .then(res => res.json())
      .then(() => {
        alert("Driver created!");
      })
      .catch(err => console.log("POST failed:", err));
  };

  return (
    <div>
      <h1>Register New Driver</h1>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" value={driver.name} onChange={handleChange} required />

        <label>License Number:</label>
        <input name="license" value={driver.license} onChange={handleChange} required />

        <label>Phone Number:</label>
        <input name="phone" value={driver.phone} onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" value={driver.email} onChange={handleChange} required />

        <label>Street:</label>
        <input name="street" value={driver.street} onChange={handleChange} required />

        <label>ZIP:</label>
        <input name="zip" value={driver.zip} onChange={handleChange} required />

        <label>City:</label>
        <input name="city" value={driver.city} onChange={handleChange} required />

        <label>Assigned Truck:</label>
        <select
          name="assignedTruck"
          value={driver.assignedTruck}
          onChange={handleChange}
        >
          <option value="">Select a Truck</option>
          {trucks.map((truck) => (
            <option key={truck.truckId} value={truck.truckId}>
              {truck.name}
            </option>
          ))}
        </select>

        <label>
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={driver.agreeToTerms}
            onChange={handleChange}
          />{" "}
          I agree to the terms
        </label>

        <button type="submit">Register Driver</button>
      </form>
    </div>
  );
};

export default RegisterDriver;
