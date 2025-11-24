const express = require('express');
const { Employee, Log, Team } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();
router.use(auth);

// List employees
router.get('/', async (req,res)=>{
  const employees = await Employee.findAll({ where: { organisationId: req.user.organisationId }, include: [{ model: Team, through: { attributes: [] } }] });
  res.json(employees);
});

// Create employee
router.post('/', async (req,res)=>{
  const { first_name, last_name, email, phone } = req.body;
  const emp = await Employee.create({ first_name, last_name, email, phone, organisationId: req.user.organisationId });
  await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'employee_created', meta: { employeeId: emp.id } });
  res.status(201).json(emp);
});

// Update
router.put('/:id', async (req,res)=>{
  const id = req.params.id;
  const emp = await Employee.findOne({ where: { id, organisationId: req.user.organisationId }});
  if(!emp) return res.status(404).json({ message: 'Not found' });
  await emp.update(req.body);
  await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'employee_updated', meta: { employeeId: emp.id } });
  res.json(emp);
});

// Delete
router.delete('/:id', async (req,res)=>{
  const id = req.params.id;
  const emp = await Employee.findOne({ where: { id, organisationId: req.user.organisationId }});
  if(!emp) return res.status(404).json({ message: 'Not found' });
  await emp.destroy();
  await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'employee_deleted', meta: { employeeId: id } });
  res.json({ success: true });
});

module.exports = router;
