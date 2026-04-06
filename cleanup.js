const fs = require('fs');

try {
  fs.unlinkSync('c:\\Users\\vicky\\jobsphere\\src\\new-styles.css');
  console.log('✅ Deleted new-styles.css');
} catch (e) {
  console.log('⚠️  new-styles.css already deleted or not found');
}

try {
  fs.unlinkSync('c:\\Users\\vicky\\jobsphere\\append-styles.js');
  console.log('✅ Deleted append-styles.js');
} catch (e) {
  console.log('⚠️  append-styles.js already deleted or not found');
}

// Delete this script too
try {
  fs.unlinkSync('c:\\Users\\vicky\\jobsphere\\cleanup.js');
  console.log('✅ Cleanup complete!');
} catch (e) {}
