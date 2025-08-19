"use strict";
// import { DataTypes, Model } from 'sequelize';
// import { sequelize } from '../config/db';
// import { Book } from './Book';
Object.defineProperty(exports, "__esModule", { value: true });
exports.Note = void 0;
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
const sequelize_1 = require("sequelize");
const db_1 = require("../config/db");
const Book_1 = require("./Book"); // اگر نیست اضافه کن
exports.Note = db_1.sequelize.define('Note', {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    text: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    bookId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Book_1.Book,
            key: 'id'
        }
    }
}, {
    tableName: 'Notes',
    timestamps: false
});
