import { DataTypes, Model } from 'sequelize';

export class Department extends Model {
  static initModel(sequelize) {
    Department.init(
      {
        department_id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
      },
      {
        sequelize,
        modelName: 'Department',
        tableName: 'departments',
        underscored: true,
      }
    );

    return Department;
  }
}
