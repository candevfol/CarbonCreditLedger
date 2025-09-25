import {sqlize} from '../db.js'
import {DataTypes} from 'sequelize'
    
const HashToStatus = sqlize.define('HashToStatus',{
    hash: {
        type: DataTypes.STRING,
        references: {
            model: HashToId,
            key: 'hash',       
          },     
      },
    status: {
        type: DataTypes.ENUM('created', 'sold', 'retired'),
        allowNull: false,
        defaultValue: 'created',
    }
})

export default HashToStatus;