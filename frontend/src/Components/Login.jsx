import axios from "axios";

export default function Login() {
  const loginUser = async () => {
    const res = await axios.post("http://localhost:5000/login", {
      email: "aparna@gmail.com",
      password: "1234"
    });
    alert(res.data);
  };

  return (
    <div>
      <h2>Login</h2>
      <button onClick={loginUser}>Login</button>
    </div>
  );
}
