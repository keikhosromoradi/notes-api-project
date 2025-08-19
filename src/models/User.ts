import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db';


interface UserAttributes {
  id?: number;
  username: string;
  password: string;
  role?: 'admin' | 'user'; // فقط admin یا user
}


export enum UserRole {
  Admin = 'admin',
  User = 'user'
}

export class User extends Model<UserAttributes> implements UserAttributes {
  public id!: number;
  public username!: string;
  public password!: string;
  public role!: 'admin' | 'user'; // این خط رو اضافه کن
}


User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    username: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
       type: DataTypes.ENUM('admin', 'user'),
       allowNull: false,
       defaultValue: 'user' // پیش‌فرض همه یوزرها User هستن
    }
  },
  {
    sequelize,
    tableName: 'Users',
    timestamps: false
  }
);

