const express = require("express");
const app = express();
const dotenv = require("dotenv");
const usageRouter = require("./src/routes/index");
require("./src/models/Plan");
require("./src/models/Subscription");
require("./src/models/UsageRecord");
require("./src/models/User");
dotenv.config();
require("./src/models/association");

app.use(express.json());
app.use("/", usageRouter);


app.listen(process.env.PORT, () => {
    console.log(`server listened at port ${process.env.PORT}`)
});
