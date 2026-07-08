import express from 'express';
import dotenv from 'dotenv'
import exampleRoute from './routes/exampleRoute.js';
import cors from 'cors'
import employeeRoute from './routes/employeeRoute.js';

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());


app.use(exampleRoute);
app.use(employeeRoute);


app.listen(process.env.PORT, () => {
    console.log("Server Started");
})