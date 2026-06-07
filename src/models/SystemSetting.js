const mongoose = require("mongoose");

const systemSettingSchema =
    new mongoose.Schema({
        key: String,
        value: String,
    });

module.exports = mongoose.model(
    "SystemSetting",
    systemSettingSchema
);
