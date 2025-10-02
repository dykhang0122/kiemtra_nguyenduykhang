const User = require("../Schemas/user");

// Create
exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    const saved = await user.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all (search by username or fullname)
exports.getAllUsers = async (req, res) => {
  try {
    const { username, fullname } = req.query;
    let filter = { isDelete: false };

    if (username) filter.username = { $regex: username, $options: "i" };
    if (fullname) filter.fullname = { $regex: fullname, $options: "i" };

    const users = await User.find(filter).populate("role");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get by id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate("role");
    if (!user || user.isDelete) return res.status(404).json({ error: "Not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get by username
exports.getUserByUsername = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username, isDelete: false }).populate("role");
    if (!user) return res.status(404).json({ error: "Not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
exports.updateUser = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Soft delete
exports.softDeleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndUpdate(req.params.id, { isDelete: true }, { new: true });
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Post: verify email + username => update status
exports.verifyUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    const user = await User.findOne({ email, username, isDelete: false });
    if (!user) return res.status(404).json({ error: "User not found" });

    user.status = true;
    await user.save();
    res.json({ message: "User verified successfully", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
