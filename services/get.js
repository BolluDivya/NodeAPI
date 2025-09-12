import DatabaseConnection from '../mySql/databaseConection.js';

function Students (req, res){
    const db = DatabaseConnection(); // get DB connection instance
    const sql = 'SELECT * FROM students';

    db.query(sql, (err, results)=>{
        if(err){
            console.error("Error Fetching Students", err.message);
            return res.status(500).json({error: 'Failed to fetch students'})
        }

        res.status(200).json({message: 'Data Fetched Sucessfully',
            data: results
        })
    })
}

export default Students;