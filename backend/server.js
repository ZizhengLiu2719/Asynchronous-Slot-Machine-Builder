//1. setting up the express
const express = require('express');

//setting up cors
const cors = require('cors');

//import the db
const db = require('./database');

//2. start the server
const app = express();
//setting up the port
const PORT = 3000;
//use cors for the server to deal with the cross domain problem
app.use(cors());
//let the server receive the json format data
app.use(express.json());

//setting up HTTP method
//case 1: the user just start the server and did not do anything
app.get('/', (req, res) => {
    //if someone visit http://localhost:3000/
    //we response
    res.send('server is running!');
})

//case 2: user want to reserve something
app.post('/api/save-snapshot', (req, res) => {
    //1.break the package of request, to check round and pool
    const { round, pool } = req.body;

    //2.check if the package is empty or not
    if (!round || !pool) {
        return res.status(400).json({ error: 'there is no round and pool' });
    }

    //3.ready to put data into db
    const sql = 'INSERT INTO snapshots (round, pool) VALUES (?, ?)';

    //convert the pool into string array
    const poolString = JSON.stringify(pool);

    //4. writing in the db
    db.run(sql, [round, poolString], function (err) {
        if (err) {
            //the case that database broke when writing
            return res.status(500).json({ error: err.message });
        }
        res.json({
            message: "succuss!",
            id: this.lastID
        });
    });

    //last step
    //let the server listen in the port 3000
    app.listen(PORT, () => {
        console.log('the server is ready! url: http://localhost:${PORT}');
        console.log('waiting for the user..');
    })
})

