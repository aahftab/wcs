import { DataTypes, Model } from 'sequelize';

export class Application extends Model {
  static initModel(sequelize) {
    Application.init(
      {
        application_id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        student_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        submission_date: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
        },
        status: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        fee_receipt_url: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        provost_verified_by: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        provost_approved_by: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        dept_verified_by: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        dept_approved_by: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        cc_verified_by: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        cc_continued_by: {
          type: DataTypes.INTEGER,
          allowNull: true,
        },
        rejection_reason: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
      },
      {
        sequelize,
        modelName: 'Application',
        tableName: 'applications',
        underscored: true,
      }
    );

    return Application;
  }
}
