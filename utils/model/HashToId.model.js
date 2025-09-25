import {sqlize} from '../db.js'
import {DataTypes} from 'sequelize'
    
const HashToId = sqlize.define('HashToId',{
    hash: {
        type: DataTypes.STRING,
        primaryKey: true,      
      },
    id: {
        type: DataTypes.Integer,
        allowNull: false,   
        references: {
            model: Details,
            key: 'id',       
          },
      }
})

export default HashToId;