"use strict";
// import { DataTypes, Model } from 'sequelize';
// import { sequelize } from '../config/db';
// import { Note } from './Note';
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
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
const sequelize_1 = require("sequelize");
const db_1 = require("../config/db");
class Book extends sequelize_1.Model {
}
exports.Book = Book;
Book.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    title: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    }
}, {
    sequelize: db_1.sequelize,
    tableName: 'Books',
    timestamps: false
});
