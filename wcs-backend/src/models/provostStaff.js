import { DataTypes, Model } from 'sequelize';

export class ProvostStaff extends Model {
  static initModel(sequelize) {
    ProvostStaff.init(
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
        hall_id: {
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
        modelName: 'ProvostStaff',
        tableName: 'provost_staff',
        underscored: true,
      }
    );

    return ProvostStaff;
  }
}
