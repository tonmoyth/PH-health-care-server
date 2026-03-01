import Stripe from "stripe";
import { envVers } from "./env";

export const stripe = new Stripe(envVers.STRIPE.SECRET_KEY);
