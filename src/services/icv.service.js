const SystemSetting = require("../models/SystemSetting");

const getNextICV = async () => {
    let setting = await SystemSetting.findOne({
        key: "ICV",
    });

    if (!setting) {
        setting = await SystemSetting.create({
            key: "ICV",
            value: "1",
        });

        return 1;
    }

    const next = Number(setting.value) + 1;

    setting.value = String(next);

    await setting.save();

    return next;
};

module.exports = getNextICV;
