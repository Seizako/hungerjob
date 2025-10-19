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
};
  
exports.createAdvertisement = async (req, res) => {
  try {
    const {
      title,
      start_date,
      end_date,
      status,
      contract_type,
      contract_number,
      description,
      salary,
      skill_required,
      companie_id,
      participation_number = 0
    } = req.body;

    const [result] = await db.promise().query(`
      INSERT INTO advertisements 
      (title, start_date, end_date, status, contract_type, contract_number, 
       description, salary, skill_required, companie_id, participation_number, create_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    `, [title, start_date, end_date, status, contract_type, contract_number, 
        description, salary, skill_required, companie_id, participation_number]);

    res.status(201).json({
      message: 'Advertisement created successfully',
      id: result.insertId
    });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateAdvertisement = async (req, res) => {
  try {
    const data_index = req.params.id;
    const {
      title,
      start_date,
      end_date,
      status,
      contract_type,
      contract_number,
      description,
      salary,
      skill_required,
      companie_id
    } = req.body;

    const [result] = await db.promise().query(`
      UPDATE advertisements 
      SET title = ?,
          start_date = ?,
          end_date = ?,
          status = ?,
          contract_type = ?,
          contract_number = ?,
          description = ?,
          salary = ?,
          skill_required = ?,
          companie_id = ?
      WHERE id = ?
    `, [title, start_date, end_date, status, contract_type, contract_number,
        description, salary, skill_required, companie_id, data_index]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Advertisement not found' });
    }

    res.json({ message: 'Advertisement updated successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.patchAdvertisement = async (req, res) => {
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
      `UPDATE advertisements SET ${setClause} WHERE id = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Advertisement not found' });
    }

    res.json({ message: 'Advertisement partially updated successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.deleteAdvertisement = async (req, res) => {
  try {
    const data_index = req.params.id;

    const [result] = await db.promise().query(
      'DELETE FROM advertisements WHERE id = ?',
      [data_index]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Advertisement not found' });
    }

    res.json({ message: 'Advertisement deleted successfully' });
  } catch (err) {
    console.error('SQL error :', err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAdvertisementsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;

    if (!companyId) {
      return res.status(400).json({ error: "Missing company ID" });
    }

    const [rows] = await db
      .promise()
      .query(
        `SELECT * FROM advertisements WHERE companie_id = ? ORDER BY create_date DESC`,
        [companyId]
      );

    if (!rows.length) {
      return res.status(200).json([]);
    }

    res.status(200).json(rows);
  } catch (err) {
    console.error("Error fetching company ads:", err);
    res.status(500).json({ error: "Server error" });
  }
};
