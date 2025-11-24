const express = require('express');
const { Team, Employee, EmployeeTeam, Log } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();
router.use(auth);

// List teams
router.get('/', async (req,res)=>{
  const teams = await Team.findAll({ where: { organisationId: req.user.organisationId }, include: [{ model: Employee, through: { attributes: [] } }] });
  res.json(teams);
});

// Create team
router.post('/', async (req,res)=>{
  const { name, description } = req.body;
  const team = await Team.create({ name, description, organisationId: req.user.organisationId });
  await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'team_created', meta: { teamId: team.id } });
  res.status(201).json(team);
});

// Update team
router.put('/:id', async (req,res)=>{
  const id = req.params.id;
  const team = await Team.findOne({ where: { id, organisationId: req.user.organisationId }});
  if(!team) return res.status(404).json({ message: 'Not found' });
  await team.update(req.body);
  await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'team_updated', meta: { teamId: team.id } });
  res.json(team);
});

// Delete team
router.delete('/:id', async (req,res)=>{
  const id = req.params.id;
  const team = await Team.findOne({ where: { id, organisationId: req.user.organisationId }});
  if(!team) return res.status(404).json({ message: 'Not found' });
  await team.destroy();
  await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'team_deleted', meta: { teamId: id } });
  res.json({ success: true });
});

// Assign employee to team
router.post('/:id/assign', async (req,res)=>{
  const teamId = req.params.id;
  const { employeeId } = req.body;
  const team = await Team.findOne({ where: { id: teamId, organisationId: req.user.organisationId }});
  if(!team) return res.status(404).json({ message: 'Team not found' });
  // basic check: find employee
  const employee = await Employee.findOne({ where: { id: employeeId, organisationId: req.user.organisationId }});
  if(!employee) return res.status(404).json({ message: 'Employee not found' });
  await team.addEmployee(employee);
  await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'employee_assigned', meta: { employeeId, teamId } });
  res.json({ success: true });
});

// Unassign
router.post('/:id/unassign', async (req,res)=>{
  const teamId = req.params.id;
  const { employeeId } = req.body;
  const team = await Team.findOne({ where: { id: teamId, organisationId: req.user.organisationId }});
  const employee = await Employee.findOne({ where: { id: employeeId, organisationId: req.user.organisationId }});
  if(team && employee){
    await team.removeEmployee(employee);
    await Log.create({ organisationId: req.user.organisationId, userId: req.user.id, action: 'employee_unassigned', meta: { employeeId, teamId } });
    return res.json({ success: true });
  }
  res.status(404).json({ message: 'Not found' });
});

module.exports = router;
