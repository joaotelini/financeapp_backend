import express from "express";
import cors from "cors";
import authRouter from "./routes/authRoutes";
import categoryRouter from "./routes/categoriesRoutes";
import transactionRouter from "./routes/transactionsRoutes";
import "dotenv/config";
import cookieParser from "cookie-parser";

const app = express();
const port = process.env.PORT! || 3000;

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use([authRouter, categoryRouter, transactionRouter]);

app.get("/", async (req, res) => {
  res.json({ message: "Hello, World!" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
