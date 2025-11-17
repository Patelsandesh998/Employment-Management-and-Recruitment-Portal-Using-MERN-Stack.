

import './config/instrument.js'; 
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import chalk from 'chalk';
import connectDB from './config/db.js';
import * as Sentry from "@sentry/node";
import { clerkWebhooks } from './controllers/webhooks.js';

// initialize Express
const app = express();

// connect to database
await connectDB();

// middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.send("API Working"));
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.post('/webhooks',clerkWebhooks)
// Port
const PORT = process.env.PORT || 5003;
Sentry.setupExpressErrorHandler(app);

app.listen(PORT, () => {
  console.log(chalk.magenta.bold(`Server is running on port ${PORT}`));
});
