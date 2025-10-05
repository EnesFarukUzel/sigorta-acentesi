import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Customer from './Customer';

interface VehicleAttributes {
  id: number;
  customer_id: number;
  plate_number: string;
  chassis_number: string;
  brand: string;
  model: string;
  year: number;
  engine_capacity?: number;
  fuel_type: 'gasoline' | 'diesel' | 'electric' | 'hybrid' | 'lpg';
  vehicle_type: 'car' | 'motorcycle' | 'truck' | 'bus' | 'van';
  color?: string;
  market_value?: number;
  usage_purpose: 'private' | 'commercial' | 'taxi' | 'rental';
  registration_date?: Date;
  created_at?: Date;
  updated_at?: Date;
}

interface VehicleCreationAttributes extends Optional<VehicleAttributes, 'id' | 'created_at' | 'updated_at'> {}

class Vehicle extends Model<VehicleAttributes, VehicleCreationAttributes> implements VehicleAttributes {
  public id!: number;
  public customer_id!: number;
  public plate_number!: string;
  public chassis_number!: string;
  public brand!: string;
  public model!: string;
  public year!: number;
  public engine_capacity?: number;
  public fuel_type!: 'gasoline' | 'diesel' | 'electric' | 'hybrid' | 'lpg';
  public vehicle_type!: 'car' | 'motorcycle' | 'truck' | 'bus' | 'van';
  public color?: string;
  public market_value?: number;
  public usage_purpose!: 'private' | 'commercial' | 'taxi' | 'rental';
  public registration_date?: Date;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Vehicle.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Customer,
        key: 'id',
      },
    },
    plate_number: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    chassis_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    brand: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    model: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1900,
        max: new Date().getFullYear() + 1,
      },
    },
    engine_capacity: {
      type: DataTypes.DECIMAL(3, 1),
      allowNull: true,
    },
    fuel_type: {
      type: DataTypes.ENUM('gasoline', 'diesel', 'electric', 'hybrid', 'lpg'),
      allowNull: false,
    },
    vehicle_type: {
      type: DataTypes.ENUM('car', 'motorcycle', 'truck', 'bus', 'van'),
      allowNull: false,
      defaultValue: 'car',
    },
    color: {
      type: DataTypes.STRING(30),
      allowNull: true,
    },
    market_value: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
    },
    usage_purpose: {
      type: DataTypes.ENUM('private', 'commercial', 'taxi', 'rental'),
      allowNull: false,
      defaultValue: 'private',
    },
    registration_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'vehicles',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

// İlişkiler
Vehicle.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });

export default Vehicle;



