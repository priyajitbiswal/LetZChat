import express from "express";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import cors from "cors";

config();

const app = express();
const port = 3000;
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.get("/", (req, res) => {
  res.send(`LetZChat Server Running...`);
});

app.get("/users", async () => {
  const { data, error } = await supabase.from("users").select("*");
  return res.json(data);
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    let { data } = await supabase.from("users").select("*").eq("email", email);

    if (data.length > 0) {
      if (data[0].password === password) {
        return res
          .status(200)
          .json({
            success: true,
            id: data[0].id,
            name: data[0].name,
            email: data[0].email,
          });
      }
      return res.status(400).json({ error: "Incorrect Password" });
    }

    return res.status(400).json({ error: "No user Found" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
});

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const { data } = await supabase
      .from("users")
      .select("*")
      .eq("email", email);

    if (data.length > 0) {
      return res.status(400).json({ error: "User Exists" });
    }

    const { error } = await supabase
      .from("users")
      .insert({ name, email, password });

    return res.status(200).json({ success: true, message: "User registered" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
});

app.listen(port);
