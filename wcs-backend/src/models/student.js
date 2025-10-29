import { DataTypes, Model } from 'sequelize';

export class Student extends Model {
  static initModel(sequelize) {
    Student.init(
      {
        student_id: {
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
        enrollment_no: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
        department_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        hall_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: 'Student',
        tableName: 'students',
        underscored: true,
      }
    );

    return Student;
  }
}
