"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Book_1 = require("./Book");
const Note_1 = require("./Note");
Book_1.Book.hasMany(Note_1.Note, { foreignKey: 'bookId' });
Note_1.Note.belongsTo(Book_1.Book, { foreignKey: 'bookId' });
