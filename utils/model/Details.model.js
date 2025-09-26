import {sqlize} from '../db.js'
import { DataTypes } from '@sequelize/core';
    
const Details = sqlize.define('Details',{
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,  
        primaryKey: true,      
      },
    project_name:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    registry:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    vintage:{
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    quantity:{
        type: DataTypes.INTEGER,
        allowNull: false,
    }
})

export default Details;