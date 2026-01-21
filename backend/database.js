//1. bring out tools we have from the box, and use the 'sqlite3' pen to record
//require() is the catcher function for any tool, verbose() shows detail info
const sqlite3 = require('sqlite3').verbose();
//create a map guide by path
const path = require('path');

//2 find the location of db book
//__dirname means the current position of folder
//this line of code is means to find 'game.db' file in current folder
const dbPath = path.resolve(__dirname, 'game.db');

//3. connect db
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error(err.message);
    } else {
        console.log('database running success!');
    }
})

//create table
db.seriablize(() => {
    db.run('CREATE TABLE IF NOT EXISTS snapshots(id INTEGER PRIMARY KEY AUTOINCREMENT, round INTEGER NOT NULL, pool TEXT NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)', (err) => {
        if (err) {
            console.error(err.message);
        } else {
            console.log('table done!');
        }
    });
});

//5. export this db out
module.exports = db;