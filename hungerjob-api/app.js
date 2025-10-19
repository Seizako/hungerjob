const express = require('express');
const cors = require('cors');
const app = express();

const advertisementsRoutes = require('./routes/advertisementsRoutes');
const companiesRoutes = require('./routes/companiesRoutes');
const informationRoutes = require('./routes/informationRoutes');
const peopleRoutes = require('./routes/peopleRoutes');

app.use(cors({
  origin: "http://localhost:5500",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/advertisements', advertisementsRoutes);
app.use('/api/companies', companiesRoutes);
app.use('/api/information', informationRoutes);
app.use('/api/people', peopleRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('🔥 Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
