import { DataTypes, Model } from 'sequelize';

export class DepartmentStaff extends Model {
  static initModel(sequelize) {
    DepartmentStaff.init(
      {
        staff_id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        department_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        designation: {
          type: DataTypes.STRING,
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: 'DepartmentStaff',
        tableName: 'department_staff',
        underscored: true,
      }
    );

    return DepartmentStaff;
  }
}
