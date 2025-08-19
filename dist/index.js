"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./config/db");
const notes_1 = __importDefault(require("./routes/notes"));
const auth_1 = __importDefault(require("./routes/auth"));
require("./models/associations");
const book_1 = __importDefault(require("./routes/book"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT;
app.use(express_1.default.json());
app.use('/books', book_1.default);
app.get('/', (_req, res) => {
    res.send("hello world");
});
app.use('/notes', notes_1.default);
app.use('/', auth_1.default);
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    db_1.sequelize.authenticate()
        .then(() => {
        console.log('✅ successfuly connect to database');
        return db_1.sequelize.sync();
    })
        .then(() => console.log(' tables are ready '))
        .catch(err => console.error('can not connect:', err));
});
