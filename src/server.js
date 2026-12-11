require("dotenv").config({ quiet: true });
const app = require("./app");
const { connectDB } = require("./models");

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB();
  } catch (error) {
    console.error("DB connection failed:", error.message);
    process.exit(1);
  }
  app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
};

start();
