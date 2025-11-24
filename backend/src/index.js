require('dotenv').config();
const express = require('express');
const bodyParser = require('express').json;
const { sequelize } = require('./models');
const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const teamRoutes = require('./routes/teams');
const logRoutes = require('./routes/logs');

const app = express();
app.use(bodyParser());

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/logs', logRoutes);

const PORT = process.env.PORT || 5000;

async function start(){
  try{
    await sequelize.sync(); // sync models
    app.listen(PORT, ()=> console.log('Server running on port', PORT));
  }catch(err){
    console.error('Failed to start server', err);
  }
}

start();
