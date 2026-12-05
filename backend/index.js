import express from "express";
import cors from "cors";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); 

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
