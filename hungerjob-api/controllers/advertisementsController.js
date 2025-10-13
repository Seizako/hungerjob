const db = require('../db/db');

exports.getAllAdvertisements = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
      SELECT 
        a.title,
        a.start_date,
        a.end_date,
        a.status,
        a.create_date,
        a.contract_type,
        a.contract_number,
        a.description,
        c.name AS company_name,
        c.address AS company_address,
        COUNT(i.id) AS candidate_number
      FROM advertisements a
      LEFT JOIN companies c ON c.id = a.companie_id
      LEFT JOIN information i ON i.advertissements_id = a.id
      GROUP BY 
        a.id,
        a.title,
        a.start_date,
        a.end_date,
        a.status,
        a.create_date,
        a.contract_type,
        a.contract_number,
        a.description,
        c.name,
        c.address;
    `);
    res.json(rows);
  } catch (err) {
    console.error('Erreur SQL :', err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};