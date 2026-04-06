const fs = require('fs');

const newStyles = fs.readFileSync('c:\\Users\\vicky\\jobsphere\\src\\new-styles.css', 'utf8');
fs.appendFileSync('c:\\Users\\vicky\\jobsphere\\src\\styles.css', newStyles);
console.log('✅ Styles appended successfully!');
fs.unlinkSync('c:\\Users\\vicky\\jobsphere\\src\\new-styles.css');
fs.unlinkSync('c:\\Users\\vicky\\jobsphere\\append-styles.js');
console.log('✅ Temporary files cleaned up!');
