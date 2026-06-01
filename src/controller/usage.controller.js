const { Op } = require("sequelize");
const Plan = require("../models/Plan");
const Subscription = require("../models/Subscription");
const  UsageRecord = require("../models/UsageRecord");

const recordUsage = async (req, res) => {
  const { userId, action, usedUnits } = req.body;

  if (!userId || !action || !Number.isInteger(usedUnits) || usedUnits < 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid input",
    });
  }
  try {
    const res = await UsageRecord.create({ userId, action, usedUnits });
    return res.status(200).json({
      success: true,
      message: "Usage created",
      data: res,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

const getCurrentUsage = async (req, res) => {
  const { id: userId } = req.parms;

  try {
    const sub = Subscription.findOne({
      where: { userId, isActive: true },
      order: [["startDate", "DESC"]],
      include: [
        {
          model: Plan,
          attributes: ["name", "monthlyQuota", "extraChargePerUnit"],
        },
      ],
    });

    const plan = sub.plan;
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999,
    );

    const totalUsedResult = await UsageRecord.sum("usedUnits", {
      where: {
        userId,
        createdAt: {
          [Op.between]: [firstDay, lastDay],
        },
      },
    });

    const totalUsed = Number(totalUsedResult || 0);
    const remaining = Math.max(0, plan.monthlyQuota - totalUsed);
    return res.status(200).json({
      success: true,
      message: "plan and usage fetched successfully",
      data: {
        totalUnitsUsed: totalUsed,
        remainingUnits: remaining,
        plan: {
          name: plan.name,
          monthlyQuota: plan.monthlyQuota,
          extraChargePerUnit: Number(plan.extraChargePerUnit),
        },
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

const getBillingSummary = async (req, res) => {
  const { id: userId } = req.parms;
  try {
    const sub = Subscription.findOne({
      where: { userId, isActive: true },
      order: [["startDate", "DESC"]],
      include: [
        {
          model: Plan,
          attributes: ["name", "monthlyQuota", "extraChargePerUnit"],
        },
      ],
    });

    if (!sub) {
      return res
        .status(404)
        .json({ success: false, message: "no active subscription" });
    }

    const plan = sub.plan;
    const totalUsed =
      (await UsageRecord.sum("usedUnits", {
        where: {
          userId,
          createdAt: {
            [Op.between]: [
              new Date(now.getFullYear(), now.getMonth(), 1),
              new Date(
                now.getFullYear(),
                now.getMonth() + 1,
                0,
                23,
                59,
                59,
                999,
              ),
            ],
          },
        },
      })) || 0;

    let extraUnits = 0;
    let extraCharges = 0;

    if (totalUsed > plan.monthlyQuota) {
      extraUnits = totalUsed - plan.monthlyQuota;
      extraCharges = Number((extraUnits * plan.extraChargePerUnit).toFixed(2));
    }
    return res.status(200).json({
      success: true,
      message: "",
      data: {
        totalUsage: totalUsed,
        planQuota: plan.monthlyQuota,
        extraUnits,
        extraCharges,
        plan: {
          name: plan.name,
          monthlyQuota: plan.monthlyQuota,
          extraChargePerUnit: Number(plan.extraChargePerUnit),
        },
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
};

const getdata = async(req,res) => {
  return res.status(200).json({
    success: true,
    message: "data fetched successfully",
  });
}
module.exports = {
  recordUsage,
  getCurrentUsage,
  getBillingSummary,
  getdata
};
console.log("hiii")