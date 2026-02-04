import axios from "axios";

export default function AddDonor() {
  const addDonor = async () => {
    await axios.post("http://localhost:5000/add-donor", {
      name: "Ravi",
      bloodGroup: "O+",
      age: 25,
      contact: "9876543210"
    });
    alert("Donor Added");
  };

  return (
    <div>
      <h2>Add Donor</h2>
      <button onClick={addDonor}>Add Donor</button>
    </div>
  );
}
