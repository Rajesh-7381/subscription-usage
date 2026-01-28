const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Plan = sequelize.define("Plan", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    monthlyQuota: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    extraChargePerUnit: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.0
    },
}, {
    tableName: "Plans",
    timestamps: true
});

module.exports = Plan;