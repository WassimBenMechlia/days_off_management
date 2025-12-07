const Demand = require("../models/demand.model");

const listDemands = async (req, res) => {
  const filter = {};
  if (req.query.author) filter.author = req.query.author;
  const demands = await Demand.find(filter).sort({ createdAt: -1 });
  res.json(demands);
};

const createDemand = async (req, res) => {
  try {
    const data = req.body;
    // if author isn't supplied, try to read from authenticated user
    if (!data.author && req.user) data.author = req.user.nom || req.user.mail;
    const d = new Demand(data);
    await d.save();
    res.status(201).json(d);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getDemand = async (req, res) => {
  const d = await Demand.findById(req.params.id);
  if (!d) return res.status(404).json({ message: "Not found" });
  res.json(d);
};

const updateDemand = async (req, res) => {
  const data = req.body;
  const d = await Demand.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!d) return res.status(404).json({ message: "Not found" });
  res.json(d);
};

const patchDemand = async (req, res) => {
  const d = await Demand.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true }
  );
  if (!d) return res.status(404).json({ message: "Not found" });
  res.json(d);
};

const deleteDemand = async (req, res) => {
  await Demand.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  listDemands,
  createDemand,
  getDemand,
  updateDemand,
  patchDemand,
  deleteDemand,
};
