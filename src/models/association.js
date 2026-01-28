const sequelize = require("../config/db");

const  Plan = require("./Plan");
const Subscription  = require("./Subscription");
const  UsageRecord  = require("./UsageRecord");
const  User  = require("./User");

User.hasMany(Subscription, { foreignKey: "userId"});
Subscription.belongsTo(User, { foreignKey: "userId"});

Plan.hasMany(Subscription, { foreignKey: "planId"});
Subscription.belongsTo(Plan, { foreignKey: "planId"});

User.hasMany(UsageRecord, { foreignKey: "userId"});
UsageRecord.hasMany(User, { foreignKey: "userId"});

module.exports = {
    sequelize,
    User,
    Subscription,
    UsageRecord,
    Plan
};