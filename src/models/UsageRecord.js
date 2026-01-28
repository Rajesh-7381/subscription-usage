const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const UsageRecord = sequelize.define("UsageRecord", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    action: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    usedUnits: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: "UsageRecords",
    timestamps: true
});

module.exports = UsageRecord;