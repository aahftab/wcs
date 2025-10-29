import { DataTypes, Model } from 'sequelize';

export class CcStaff extends Model {
  static initModel(sequelize) {
    CcStaff.init(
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
        modelName: 'CcStaff',
        tableName: 'cc_staff',
        underscored: true,
      }
    );

    return CcStaff;
  }
}
