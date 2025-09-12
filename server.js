import express from 'express';
import Students from './services/get.js';
import CustomerAdd from './services/post.js';
import CustomersDetele from './services/delete.js';

const app = express();
const PORT = 3000;

// Middleware to parse JSON requests
app.use(express.json());

app.get('/students', Students)
app.post('/add-customer', CustomerAdd)
app.delete('/delete-customer/:id', CustomersDetele)


// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
