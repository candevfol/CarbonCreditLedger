import {Client} from 'pg'
import { Sequelize } from '@sequelize/core';
import { PostgresDialect } from '@sequelize/postgres';

 const sqlize = new Sequelize({
    dialect: PostgresDialect,
    database: 'carbonCreditLedger',
    user: 'aumpathak',
    password: '',
    host: 'localhost',
    port: 5432,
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

export {sqlize, connectDb}








