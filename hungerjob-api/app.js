const express = require('express');
const app = express();
const advertisementsRoutes = require('./routes/advertisementsRoutes');

app.use('/api/advertisements', advertisementsRoutes);
module.exports = app;
