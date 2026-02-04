import axios from "axios";

export default function Register() {
  const registerUser = async () => {
    await axios.post("http://localhost:5000/register", {
      name: "Apparna",
      email: "aparna@gmail.com",
      password: "1234"
    });
    alert("Registered Successfully");
  };

  return (
    <div className="page">
      <h1>Register</h1>
      <button onClick={registerUser}>Register</button>
    </div>
  );
}
