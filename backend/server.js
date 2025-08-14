const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

function connectWithRetry() {
    const db = mysql.createConnection({
        host: 'db',
        user: 'myuser',
        password: 'mypass',
        database: 'mydb'
    });

    db.connect(err => {
        if (err) {
            console.error('DB connection failed, retrying in 5 seconds:', err.message);
            setTimeout(connectWithRetry, 5000);
        } else {
            console.log('Connected to MySQL');

            app.get('/', (req, res) => {
                db.query('SELECT NOW() AS time', (err, results) => {
                    if (err) throw err;
                    res.send(`Database time: ${results[0].time}`);
                });
            });

            app.listen(port, () => {
                console.log(`Server running on port ${port}`);
            });
        }
    });
}

connectWithRetry();
