const { Pool } = require('pg');


const pool = new Pool({
  user: 'postgres',           
  host: 'localhost',
  database: 'umeh_db',      
  password: 'emilio05',    
  port: 5432,
});


module.exports = pool;