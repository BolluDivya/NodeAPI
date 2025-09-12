import DatabaseConnection from '../mySql/databaseConection.js';

function CustomersDetele (req, res){
    const db = DatabaseConnection(); // get DB connection instance
    const { id } = req.params; // Get id from URL params

    const sql = 'DELETE FROM customers WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error deleting user:', err.message);
            return res.status(500).json({ error: 'Database delete failed' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: `User with id ${id} deleted successfully` });
    });
}

export default CustomersDetele;
