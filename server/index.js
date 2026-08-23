import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import scoreRoute from "./routes/score.js";
import adminRoute from "./routes/admin.js";

const app = express();
let visitCount = 0;

app.use(cors());
app.use(express.json());

app.use("/api/score", (req, res, next) => {
  visitCount++;
  next();
});

app.use("/api/score", scoreRoute);
app.use("/api/admin", adminRoute(visitCount, () => visitCount));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));