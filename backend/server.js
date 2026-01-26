//1. setting up the express
const express = require('express');

//setting up cors
const cors = require('cors');

//import the db
const db = require('./database');
const items = require('./items');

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

// backend/server.js (Add this before /api/shop)

// === API: Register User / Start Game ===
app.post('/api/start', (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ error: "Username is required" });
    }

    // Insert user into DB (IGNORE means if name exists, just skip error)
    const sql = `INSERT OR IGNORE INTO users (username) VALUES (?)`;

    db.run(sql, [username], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "User registered", username: username });
    });
});

//new router, get shop item
app.get('/api/shop', (req, res) => {
    //get the rounds from the round query, if there is no rounds data, default 1
    const round = parseInt(req.query.round) || 1;

    //the logic for buying
    //1-3 rounds: only can buy Tier 1 item
    //4-6 rounds: can buy Tier 1 and Tier 2 item
    //7+ rounds: can buy everything

    let maxTier = 1;
    if (round >= 4) maxTier = 2;
    if (round >= 7) maxTier = 3;

    //filter all the available Items
    const availableItems = items.filter(item => item.tier <= maxTier);

    // randomly pick 5 item to the customer
    const shopOptions = availableItems
        .sort(() => 0.5 - Math.random()) //randomly reorder the array
        .slice(0, 5); // only pick the top 5

    res.json({
        round: round,
        shop: shopOptions
    });

});

//case 2: user want to reserve something
// backend/server.js (Modify this existing route)

app.post('/api/save-snapshot', (req, res) => {
    // We now receive 'username' as well
    const { round, pool, username } = req.body;

    if (!round || !pool) {
        return res.status(400).json({ error: 'Missing data' });
    }

    // Save username into the snapshot so opponents can see it
    const sql = 'INSERT INTO snapshots (round, pool, username) VALUES (?, ?, ?)';
    const poolString = JSON.stringify(pool);
    // Use "Unknown" if no username provided
    const safeName = username || "Unknown Player";

    db.run(sql, [round, poolString, safeName], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Snapshot saved", id: this.lastID });
    });
});

app.get('/api/match', (req, res) => {
    const round = parseInt(req.query.round) || 1;

    //try to pick a real enemy from db
    const sql = `SELECT * FROM snapshots WHERE round = ? ORDER BY RANDOM() LIMIT 1`;

    db.get(sql, [round], (err, row) => {
        //if something goes wrong
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        //if match the real person
        if (row) {
            const opponentPool = JSON.parse(row.pool);
            res.json({
                type: 'human',
                name: row.username || 'Unknown Player', // Send the real name!
                pool: opponentPool
            });
        }
        //if not find, for instance, you are the first player
        else {
            //as a default robot
            //we randomly fill 20 Tier 1 item into the slot
            //first, we pick all Tier 1 item from items.js
            const tier1Items = items.filter(i => i.tier === 1);

            const botPool = [];
            for (let i = 0; i < 20; i++) {
                //randomly pick one
                const randomItem = tier1Items[Math.floor(Math.random() * tier1Items.length)];
                botPool.push(randomItem);
            }

            res.json({
                type: 'bot', //mark as robot
                name: 'default Bot',
                pool: botPool
            });
        }
    });
});

//last step
//let the server listen in the port 3000
app.listen(PORT, () => {
    console.log(`the server is ready! url: http://localhost:${PORT}`);
    console.log('waiting for the user..');
});

