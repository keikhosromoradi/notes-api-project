import { Book } from './Book';
import { Note } from './Note';

Book.hasMany(Note, { foreignKey: 'bookId' });
Note.belongsTo(Book, { foreignKey: 'bookId' });
