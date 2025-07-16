const Service = require('../models/Service');

exports.createService = async (req, res) => {
  try {
    const { name, description, price, duration } = req.body;
    const serviceId = await Service.create({ name, description, price, duration });
    const service = await Service.findById(serviceId);
    res.status(201).json(service);
  } catch (error) {
    console.error('Create service error:', error);
    res.status(500).json({ message: 'Error creating service' });
  }
};

exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.findAll();
    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ message: 'Error fetching services' });
  }
};

exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ message: 'Error fetching service' });
  }
};

exports.updateService = async (req, res) => {
  try {
    const { name, description, price, duration } = req.body;
    const success = await Service.update(req.params.id, { name, description, price, duration });
    if (!success) {
      return res.status(404).json({ message: 'Service not found' });
    }
    const service = await Service.findById(req.params.id);
    res.json(service);
  } catch (error) {
    console.error('Update service error:', error);
    res.status(500).json({ message: 'Error updating service' });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const success = await Service.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.json({ message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ message: 'Error deleting service' });
  }
}; 