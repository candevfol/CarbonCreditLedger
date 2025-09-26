import {Client} from 'pg'
import { Sequelize } from '@sequelize/core';
import { PostgresDialect } from '@sequelize/postgres';

 const sqlize = new Sequelize({
    dialect: PostgresDialect,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: '',
    host: 'localhost',
    port: process.env.DB_PORT,
    clientMinMessages: 'notice',
  });
 const connectDb = async () => {
    try{
        await sqlize.authenticate();
        console.log(`connected to postgres using sequelize`)

    }
    catch(e){
        console.error(e);
    }
}

async function init() {
    await sqlize.sync({ force: false, alter: false });
    console.log('All tables created successfully!');
  }

export {sqlize, connectDb,init}








