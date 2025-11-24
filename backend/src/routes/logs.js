const express = require('express');
const { Log } = require('../models');
const auth = require('../middleware/auth');
const router = express.Router();
router.use(auth);

// Get logs for organisation (simple)
router.get('/', async (req,res)=>{
  const logs = await Log.findAll({ where: { organisationId: req.user.organisationId }, order: [['createdAt','DESC']], limit: 200 });
  res.json(logs);
});

module.exports = router;
