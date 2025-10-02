const Role = require("../Schemas/role");

// Create
exports.createRole = async (req, res) => {
  try {
    const role = new Role(req.body);
    const saved = await role.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all
exports.getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find({ isDelete: false });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get by id
exports.getRoleById = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role || role.isDelete) return res.status(404).json({ error: "Not found" });
    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateRole = async (req, res) => {
  try {
    const updated = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Soft delete
exports.softDeleteRole = async (req, res) => {
  try {
    const deleted = await Role.findByIdAndUpdate(req.params.id, { isDelete: true }, { new: true });
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
