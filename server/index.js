import express from 'express';
import dotenv from 'dotenv'
import exampleRoute from './routes/exampleRoute.js';

const app = express();

dotenv.config();

app.use(exampleRoute);


app.listen(process.env.PORT, () => {
    console.log("Server Started");
})