const express = require('express');
const cors = require('cors');
const app = express();

const advertisementsRoutes = require('./routes/advertisementsRoutes');

app.use(cors());
app.use(express.json());

app.use('/api/advertisements', advertisementsRoutes);

module.exports = app;
