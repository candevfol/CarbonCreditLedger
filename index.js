import dotenv from 'dotenv';
dotenv.config({})

import express from 'express'
import Details from './utils/model/Details.model.js';
import HashToId from './utils/model/HashToId.model.js';
import {connectDb, init} from './utils/db.js'
import { createRecord, retireRecord, getRecord } from './controller/records.js';


const app = express();
app.use(express.json());
const PORT = process.env.PORT;
connectDb();
init()

// const data = 'some string to hash';
// const hash = crypto.createHash('sha256').update(data).digest('hex');
// console.log(hash)

app.post('/records/:id/retire',retireRecord);
app.post('/records',createRecord);
app.get('/records/:id', getRecord);


app.listen(PORT, ()=>{
    console.log(`App listening at port ${PORT}`)
})


