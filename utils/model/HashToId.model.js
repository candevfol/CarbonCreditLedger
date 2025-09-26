import {sqlize} from '../db.js'
import { DataTypes } from '@sequelize/core';
import Details from './Details.model.js';
    
const HashToId = sqlize.define('HashToId',{
    hash: {
        type: DataTypes.STRING,  
        primaryKey: true   
      },
    corr_key: {
        type: DataTypes.INTEGER,
        references: {
            model: Details,
            key: 'id',       
          },
      },
      status: {
        type: DataTypes.ENUM('created', 'sold', 'retired'),
        allowNull: false,
        defaultValue: 'created',
        primaryKey: true
    }
},{
  tableName: 'HashToId', 
})

export default HashToId;