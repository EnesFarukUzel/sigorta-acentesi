import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Customer from './Customer';
import Vehicle from './Vehicle';
import User from './User';

interface PolicyAttributes {
  id: number;
  policy_number: string;
  customer_id: number;
  vehicle_id: number;
  policy_type_id: number;
  insurance_company: string;
  start_date: Date;
  end_date: Date;
  premium_amount: number;
  commission_rate: number;
  commission_amount: number;
  deductible: number;
  coverage_limit?: number;
  status: 'active' | 'expired' | 'cancelled' | 'pending';
  payment_status: 'paid' | 'unpaid' | 'partial' | 'overdue';
  notes?: string;
  created_by?: number;
  created_at?: Date;
  updated_at?: Date;
}

interface PolicyCreationAttributes extends Optional<PolicyAttributes, 'id' | 'created_at' | 'updated_at'> {}

class Policy extends Model<PolicyAttributes, PolicyCreationAttributes> implements PolicyAttributes {
  public id!: number;
  public policy_number!: string;
  public customer_id!: number;
  public vehicle_id!: number;
  public policy_type_id!: number;
  public insurance_company!: string;
  public start_date!: Date;
  public end_date!: Date;
  public premium_amount!: number;
  public commission_rate!: number;
  public commission_amount!: number;
  public deductible!: number;
  public coverage_limit?: number;
  public status!: 'active' | 'expired' | 'cancelled' | 'pending';
  public payment_status!: 'paid' | 'unpaid' | 'partial' | 'overdue';
  public notes?: string;
  public created_by?: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;
}

Policy.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    policy_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Customer,
        key: 'id',
      },
    },
    vehicle_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Vehicle,
        key: 'id',
      },
    },
    policy_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    insurance_company: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    premium_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    commission_rate: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    commission_amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    deductible: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: 0.00,
    },
    coverage_limit: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('active', 'expired', 'cancelled', 'pending'),
      allowNull: false,
      defaultValue: 'pending',
    },
    payment_status: {
      type: DataTypes.ENUM('paid', 'unpaid', 'partial', 'overdue'),
      allowNull: false,
      defaultValue: 'unpaid',
    },
    notes: {
      type: DataTypes.TEXT,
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
    tableName: 'policies',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

// İlişkiler
Policy.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });
Policy.belongsTo(Vehicle, { foreignKey: 'vehicle_id', as: 'vehicle' });
Policy.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

export default Policy;



