const Company = require("../models/Company");

const createCompany = async (req, res) => {
    try {
        const company = await Company.create({
            ...req.body,
            createdBy: req.user._id,
        });

        res.status(201).json(company);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getCompany = async (req, res) => {
    try {
        const company = await Company.findOne({
            createdBy: req.user._id,
        });

        if (!company) {
            return res.status(404).json({
                message:
                    "Company not found",
            });
        }

        res.json(company);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createCompany,
    getCompany,
};
