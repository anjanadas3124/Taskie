const dotenv = require("dotenv");
const connectDB = require("./config/db");
const app = require("./app");

dotenv.config();
connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});