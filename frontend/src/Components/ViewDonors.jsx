export default function ViewDonors() {
  const donors = [
    { name: "Ravi", blood: "O+" },
    { name: "Anitha", blood: "A+" },
    { name: "Karthik", blood: "B+" },
  ];

  return (
    <div className="page">
      <h1>Available Donors</h1>

      <div className="donor-list">
        {donors.map((donor, index) => (
          <div className="donor-card" key={index}>
            <h3>{donor.name}</h3>
            <p>Blood Group: <strong>{donor.blood}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
}
