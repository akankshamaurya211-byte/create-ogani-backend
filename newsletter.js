import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import fs from "fs/promises";
import "dotenv/config";

mongoose.connect("mongodb://127.0.0.1:27017/ogani")
.then(() => console.log("Connected to the ogani database successfully!"))
 .catch((error)=>console.log(error));

const  newsletterSchema = new mongoose.Schema({
    email: {
      type: String,
      required: true,
      unique: true,
      
    }
})

const Subscribe = mongoose.model("subscribe", newsletterSchema);
const app= express();
app.use(express.json());
app.use(cors({
     origin: "http://localhost:5173",
     credentials: true
}));


app.post("/subscribe", async (req, res) => {
  try {
    const { email } = req.body;

    const existingSubscriber = await Subscribe.findOne({ email });

    if (existingSubscriber) {
      return res.status(400).json({
        message: "Email already subscribed!",
      });
    }

    const subscriber = await Subscribe.create({ email });

    res.status(201).json({
      message: "Subscribed successfully!",
      subscriber,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong!",
    });
  }
});
app.listen(process.env.PORT, () => console.log(`http://localhost:${process.env.PORT}/`));
