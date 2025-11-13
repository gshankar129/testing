const staff = require("../model/staff.js");

const getStaff = async (req, res) => {
  try {
    const staffData = await staff.find();
    return res.status(200).json({
      status: true,
      message: "Data fetched successfully",
      data: staffData
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: "Error fetching data",
      error: error.message
    });
  }
};

const storeStaff = async (req, res) => {
  try {
    const data = req.body;
    await staff.create(data);
    return res
      .status(200)
      .json({ status: true, message: "Staff stored successfully" });
  } catch (error) {
    return res
      .status(400)
      .json({ status: false, message: "Error storing data", error: error.message });
  }
};

// ✅ Correct way to export both
module.exports = { getStaff, storeStaff };
