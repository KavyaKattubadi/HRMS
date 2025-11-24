const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  dialect: 'postgres',
  logging: false,
});

const Organisation = sequelize.define('Organisation', {
  name: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'organisations' });

const User = sequelize.define('User', {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'users' });

const Employee = sequelize.define('Employee', {
  first_name: DataTypes.STRING,
  last_name: DataTypes.STRING,
  email: DataTypes.STRING,
  phone: DataTypes.STRING
}, { tableName: 'employees' });

const Team = sequelize.define('Team', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT
}, { tableName: 'teams' });

const EmployeeTeam = sequelize.define('EmployeeTeam', {
  assigned_at: { type: DataTypes.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
}, { tableName: 'employee_teams' });

const Log = sequelize.define('Log', {
  action: { type: DataTypes.STRING, allowNull: false },
  meta: { type: DataTypes.JSONB, allowNull: true }
}, { tableName: 'logs' });

// Associations
Organisation.hasMany(User, { foreignKey: 'organisationId' });
User.belongsTo(Organisation, { foreignKey: 'organisationId' });

Organisation.hasMany(Employee, { foreignKey: 'organisationId' });
Employee.belongsTo(Organisation, { foreignKey: 'organisationId' });

Organisation.hasMany(Team, { foreignKey: 'organisationId' });
Team.belongsTo(Organisation, { foreignKey: 'organisationId' });

Employee.belongsToMany(Team, { through: EmployeeTeam, foreignKey: 'employeeId' });
Team.belongsToMany(Employee, { through: EmployeeTeam, foreignKey: 'teamId' });

Organisation.hasMany(Log, { foreignKey: 'organisationId' });
Log.belongsTo(Organisation, { foreignKey: 'organisationId' });
User.hasMany(Log, { foreignKey: 'userId' });
Log.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, Sequelize, Organisation, User, Employee, Team, EmployeeTeam, Log };
