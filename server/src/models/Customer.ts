import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

interface CustomerAttributes {
  id: number;
  customer_type: 'individual' | 'corporate';
  first_name?: string;
  last_name?: string;
  company_name?: string;
  tc_no?: string;
  tax_no?: string;
  email?: string;
  phone: string;
  address?: string;
  city?: string;
  district?: string;
  postal_code?: string;
  birth_date?: Date;
  gender?: 'male' | 'female';
  occupation?: string;
  created_by?: number;
  created_at?: Date;
  updated_at?: Date;
}

interface CustomerCreationAttributes extends Optional<CustomerAttributes, 'id' | 'created_at' | 'updated_at'> {}

class Customer extends Model<CustomerAttributes, CustomerCreationAttributes> implements CustomerAttributes {
  public id!: number;
  public customer_type!: 'individual' | 'corporate';
  public first_name?: string;
  public last_name?: string;
  public company_name?: string;
  public tc_no?: string;
  public tax_no?: string;
  public email?: string;
  public phone!: string;
  public address?: string;
  public city?: string;
  public district?: string;
  public postal_code?: string;
  public birth_date?: Date;
  public gender?: 'male' | 'female';
  public occupation?: string;
  public created_by?: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Customer.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_type: {
      type: DataTypes.ENUM('individual', 'corporate'),
      allowNull: false,
    },
    first_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    last_name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    company_name: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    tc_no: {
      type: DataTypes.STRING(11),
      allowNull: true,
      unique: true,
    },
    tax_no: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    city: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    district: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    postal_code: {
      type: DataTypes.STRING(10),
      allowNull: true,
    },
    birth_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    gender: {
      type: DataTypes.ENUM('male', 'female'),
      allowNull: true,
    },
    occupation: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: User,
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'customers',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

// İlişkiler
Customer.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

export default Customer;



