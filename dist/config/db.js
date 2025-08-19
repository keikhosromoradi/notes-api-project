"use strict";
// import { Sequelize } from 'sequelize'; 
// import { Note } from '../models/Note'; 
// import { Book } from '../models/Book'; 
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
// export const sequelize = new Sequelize('notes_app', 'root', '', {
//   host: 'localhost',
//   dialect: 'mysql',
// });
const sequelize_1 = require("sequelize");
exports.sequelize = new sequelize_1.Sequelize('notes_app', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
});
