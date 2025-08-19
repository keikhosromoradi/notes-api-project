// import { Sequelize } from 'sequelize'; 
// import { Note } from '../models/Note'; 
// import { Book } from '../models/Book'; 



// export const sequelize = new Sequelize('notes_app', 'root', '', {
//   host: 'localhost',
//   dialect: 'mysql',
// });


import { Sequelize } from 'sequelize'; 
export const sequelize = new Sequelize('notes_app', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});
