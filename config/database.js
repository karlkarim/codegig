const Sequelize = require('sequelize');

if (!process.env.DATABASE_URL) {
    throw new Error('Set DATABASE_URL in the server environment before starting the application.');
}

module.exports = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
});
