import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

/* Middleware */
app.use(express.json());
app.use(cors());

/* MongoDB Connection */
mongoose
  .connect("mongodb://127.0.0.1:27017/bloodbank")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* Models */
const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String
});

const Donor = mongoose.model("Donor", {
  name: String,
  bloodGroup: String,
  age: Number,
  contact: String
});

const Request = mongoose.model("Request", {
  patientName: String,
  bloodGroup: String,
  hospital: String
});

/* Routes */
app.get("/", (req, res) => {
  res.send("Blood Bank Backend Running");
});

app.post("/register", async (req, res) => {
  await new User(req.body).save();
  res.send("User Registered Successfully");
});

app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  res.send(user ? "Login Successful" : "Invalid Credentials");
});

app.post("/add-donor", async (req, res) => {
  await new Donor(req.body).save();
  res.send("Donor Added Successfully");
});

app.get("/donors", async (req, res) => {
  const donors = await Donor.find();
  res.json(donors);
});

app.post("/request-blood", async (req, res) => {
  await new Request(req.body).save();
  res.send("Blood Request Submitted");
});

/* Server */
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
