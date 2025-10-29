import { DataTypes, Model } from 'sequelize';

export class Hall extends Model {
  static initModel(sequelize) {
    Hall.init(
      {
        hall_id: {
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
        modelName: 'Hall',
        tableName: 'halls',
        underscored: true,
      }
    );

    return Hall;
  }
}
