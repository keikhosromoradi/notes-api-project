// import { DataTypes, Model } from 'sequelize';
// import { sequelize } from '../config/db';
// import { Note } from './Note';


// export class Book extends Model {
//   public id!: number;
//   public title!: string;
// }

// Book.init(
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       autoIncrement: true,
//       primaryKey: true,
//     },
//     title: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//   },
//   {
//     sequelize,
//     tableName: 'Books',
//     timestamps: false,
//   }
// );

// // ارتباط: هر کتاب می‌تونه چند یادداشت داشته باشه
// Book.hasMany(Note, { foreignKey: 'bookId' });


import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db';

export class Book extends Model {
  public id!: number;
  public title!: string;
}

Book.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  sequelize,
  tableName: 'Books',
  timestamps: false
});
