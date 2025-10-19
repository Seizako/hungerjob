const db = require('../db/db');

exports.getAllCompanies = async (req, res) => {
  try {
    const [rows] = await db.promise().query(`
      SELECT 
        c.id AS data_index,
        c.name,
        c.sector,
        c.website,
        c.address,
        c.logo,
        c.description,
        COUNT(a.id) AS advertisement_count
      FROM companies c
      LEFT JOIN advertisements a ON a.companie_id = c.id
      GROUP BY 
        c.id,
        c.name,
        c.sector,
        c.website,
        c.address,
        c.logo,
        c.description
      ORDER BY c.id;
    `);
    res.json(rows);
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getCompaniesById = async (req, res) => {
  try {
    const data_index = req.query.data_index;
    const [company] = await db.promise().query(`
      SELECT 
        c.id AS data_index,
        c.name,
        c.sector,
        c.website,
        c.address,
        c.logo,
        c.description,
        COUNT(a.id) AS advertisement_count
      FROM companies c
      LEFT JOIN advertisements a ON a.companie_id = c.id
      WHERE c.id = ${data_index}
      GROUP BY 
        c.id,
        c.name,
        c.sector,
        c.website,
        c.address,
        c.logo,
        c.description;
    `);
    
    if (company.length === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }
    res.json(company[0]);
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.createCompanies = async (req, res) => {
  try {
    const {
      name,
      sector,
      website,
      address,
      logo = null,
      description
    } = req.body;

    const [result] = await db.promise().query(`
      INSERT INTO companies 
      (name, sector, website, address, logo, description)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [name, sector, website, address, logo, description]);

    res.status(201).json({
      message: 'Company created successfully',
      id: result.insertId
    });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateCompanies = async (req, res) => {
  try {
    const data_index = req.params.id;
    const {
      name,
      sector,
      website,
      address,
      logo,
      description
    } = req.body;

    const [result] = await db.promise().query(`
      UPDATE companies 
      SET name = ?,
          sector = ?,
          website = ?,
          address = ?,
          logo = ?,
          description = ?
      WHERE id = ?
    `, [name, sector, website, address, logo, description, data_index]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }

    res.json({ message: 'Company updated successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.patchCompanies = async (req, res) => {
  try {
    const data_index = req.params.id;
    const updates = req.body;

    const fields = Object.keys(updates);
    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = [...Object.values(updates), data_index];

    const [result] = await db.promise().query(
      `UPDATE companies SET ${setClause} WHERE id = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }

    res.json({ message: 'Company partially updated successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteCompanies = async (req, res) => {
  try {
    const data_index = req.params.id;

    const [result] = await db.promise().query(
      'DELETE FROM companies WHERE id = ?',
      [data_index]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }

    res.json({ message: 'Company deleted successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};