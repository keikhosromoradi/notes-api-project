// import { DataTypes, Model } from 'sequelize';
// import { sequelize } from '../config/db';
// import { Book } from './Book';



// export class Note extends Model {
//   public id!: number;
//   public text!: string;
//   public bookId!: number;
// }

// Note.init(
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       autoIncrement: true,
//       primaryKey: true,
//     },
//     text: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     bookId: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//     },
//   },
//   {
//     sequelize,
//     tableName: 'Notes',
//     timestamps: false,
//   }
// );

// // هر یادداشت متعلق به یک کتاب است
// Note.belongsTo(Book, { foreignKey: 'bookId' });

import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db';
import { Book } from './Book'; // اگر نیست اضافه کن

export const Note = sequelize.define('Note', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  text: {
    type: DataTypes.STRING,
    allowNull: false
  },
  bookId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Book,
      key: 'id'
    }
  }
}, {
  tableName: 'Notes',
  timestamps: false
});
