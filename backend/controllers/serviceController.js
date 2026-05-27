const asyncHandler = require("../utils/asyncHandler");
const Service = require("../models/Service");

exports.listServices = asyncHandler(async (req, res) => {
  const filter = req.query.all === "true" ? {} : { is_active: true };
  const services = await Service.find(filter).sort({ createdAt: -1 });
  res.json({ services });
});

exports.getService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  res.json({ service });
});

exports.createService = asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json({ service });
});

exports.updateService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  res.json({ service });
});

exports.deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }
  res.status(204).send();
});
