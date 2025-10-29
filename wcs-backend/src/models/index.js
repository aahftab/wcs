import { sequelize } from '../config/database.js';
import { Application } from './application.js';
import { CcStaff } from './ccStaff.js';
import { Department } from './department.js';
import { DepartmentStaff } from './departmentStaff.js';
import { Hall } from './hall.js';
import { ProvostStaff } from './provostStaff.js';
import { Student } from './student.js';
import { User } from './user.js';

User.initModel(sequelize);
Department.initModel(sequelize);
Hall.initModel(sequelize);
Student.initModel(sequelize);
ProvostStaff.initModel(sequelize);
DepartmentStaff.initModel(sequelize);
CcStaff.initModel(sequelize);
Application.initModel(sequelize);

User.hasOne(Student, { foreignKey: 'user_id' });
User.hasOne(ProvostStaff, { foreignKey: 'user_id' });
User.hasOne(DepartmentStaff, { foreignKey: 'user_id' });
User.hasOne(CcStaff, { foreignKey: 'user_id' });

Student.belongsTo(User, { foreignKey: 'user_id' });
Student.belongsTo(Department, { foreignKey: 'department_id' });
Student.belongsTo(Hall, { foreignKey: 'hall_id' });
Student.hasMany(Application, { foreignKey: 'student_id' });

Department.hasMany(Student, { foreignKey: 'department_id' });
Department.hasMany(DepartmentStaff, { foreignKey: 'department_id' });

Hall.hasMany(Student, { foreignKey: 'hall_id' });
Hall.hasMany(ProvostStaff, { foreignKey: 'hall_id' });

ProvostStaff.belongsTo(User, { foreignKey: 'user_id' });
ProvostStaff.belongsTo(Hall, { foreignKey: 'hall_id' });
ProvostStaff.hasMany(Application, { foreignKey: 'provost_verified_by', as: 'verifiedApplications' });
ProvostStaff.hasMany(Application, { foreignKey: 'provost_approved_by', as: 'approvedApplications' });

DepartmentStaff.belongsTo(User, { foreignKey: 'user_id' });
DepartmentStaff.belongsTo(Department, { foreignKey: 'department_id' });
DepartmentStaff.hasMany(Application, { foreignKey: 'dept_verified_by', as: 'verifiedApplications' });
DepartmentStaff.hasMany(Application, { foreignKey: 'dept_approved_by', as: 'approvedApplications' });

CcStaff.belongsTo(User, { foreignKey: 'user_id' });
CcStaff.hasMany(Application, { foreignKey: 'cc_verified_by', as: 'verifiedApplications' });
CcStaff.hasMany(Application, { foreignKey: 'cc_continued_by', as: 'activatedApplications' });

Application.belongsTo(Student, { foreignKey: 'student_id' });
Application.belongsTo(ProvostStaff, { foreignKey: 'provost_verified_by', as: 'provostVerifier' });
Application.belongsTo(ProvostStaff, { foreignKey: 'provost_approved_by', as: 'provostApprover' });
Application.belongsTo(DepartmentStaff, { foreignKey: 'dept_verified_by', as: 'departmentVerifier' });
Application.belongsTo(DepartmentStaff, { foreignKey: 'dept_approved_by', as: 'departmentApprover' });
Application.belongsTo(CcStaff, { foreignKey: 'cc_verified_by', as: 'ccVerifier' });
Application.belongsTo(CcStaff, { foreignKey: 'cc_continued_by', as: 'ccActivator' });

export {
	sequelize,
	Application,
	CcStaff,
	Department,
	DepartmentStaff,
	Hall,
	ProvostStaff,
	Student,
	User,
};