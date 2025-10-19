const express = require('express');
const cors = require('cors');
const app = express();

const advertisementsRoutes = require('./routes/advertisementsRoutes');
const companiesRoutes = require('./routes/companiesRoutes');
const informationRoutes = require('./routes/informationRoutes');

app.use(cors());
app.use(express.json());

app.use('/api/advertisements', advertisementsRoutes);
app.use('/api/companies', companiesRoutes);
app.use('/api/information', informationRoutes);

module.exports = app;
