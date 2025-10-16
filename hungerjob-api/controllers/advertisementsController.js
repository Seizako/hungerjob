const db = require('../db/db');

exports.getAllAdvertisements = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
      SELECT 
        a.id AS data_index,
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
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAdvertisementById = async (req, res) => {
  try {
    const data_index = req.query.data_index;
    const [information] = await db.promise().query(`
      SELECT 
        a.id AS data_index,
        a.title,
        a.start_date,
        a.end_date,
        a.status,
        a.create_date,
        a.contract_type,
        a.contract_number,
        a.description,
        a.salary,
        a.skill_required,
        c.name AS company_name,
        c.sector AS company_sector,
        c.website AS company_website,
        c.description AS company_description,
        c.address AS company_address,
      COUNT(i.id) AS candidate_number
      FROM advertisements a
      LEFT JOIN companies c ON c.id = a.companie_id
      LEFT JOIN information i ON i.advertissements_id = a.id
      WHERE a.id = ${data_index}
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
        a.salary,
        a.skill_required,
        c.name,
        c.sector,
        c.website,
        c.description,
        c.address;
      `)
      res.json(information[0]);
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
}