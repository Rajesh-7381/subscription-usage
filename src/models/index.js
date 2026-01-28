const { sequelize } = require("./association");

async function syncDb() {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: true });
        console.log("all models");

        process.exit(1);
    } catch (error) {
        console.log("unable to create");
        process.exit(1)
    }
}
syncDb()