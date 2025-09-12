import DatabaseConnection from '../mySql/databaseConection.js';

function CustomerAdd (req, res){
    const db = DatabaseConnection(); // get DB connection instance
    const { CustomerName, CustomerEmail, CustomerPhone, CustomerAccount } = req.body;

    if (!CustomerName || !CustomerEmail || !CustomerPhone || !CustomerAccount) {
        return res.status(400).json({ error: 'CustomerName, CustomerEmail, CustomerPhone and CustomerAccountare required' });
    }

    const sql = 'INSERT INTO customers (CustomerName, CustomerEmail, CustomerPhone, CustomerAccount) VALUES (?, ?, ?, ?)';
    db.query(sql, [CustomerName, CustomerEmail, CustomerPhone, CustomerAccount], (err, result) => {
        if (err) {
        console.error('❌ Error inserting data:', err.message);
        return res.status(500).json({ error: 'Database insert failed' });
        }

        res.status(201).json({
        message: 'User added successfully'
        });
    });
}

export default CustomerAdd;