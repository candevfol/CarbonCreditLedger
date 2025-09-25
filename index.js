import dotenv from 'dotenv';
dotenv.config({})

import express from 'express'
import crypto from 'crypto';
import {connectDb} from './utils/db.js'

const app = express();
const PORT = process.env.PORT;
connectDb();

// const data = 'some string to hash';
// const hash = crypto.createHash('sha256').update(data).digest('hex');
// console.log(hash)

app.listen(PORT, ()=>{
    console.log(`App listening at port ${PORT}`)
})


