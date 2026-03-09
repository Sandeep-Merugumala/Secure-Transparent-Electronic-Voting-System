const { pool } = require('./config/db');

async function fixSchema() {
    try {
        console.log('Altering "votes" table to support 64-character hashes...');
        await pool.query('ALTER TABLE votes ALTER COLUMN voter_id TYPE VARCHAR(64)');
        console.log('✓ Success: voter_id lengthened to 64 chars.');
        process.exit(0);
    } catch (err) {
        console.error('✗ Failure:', err.message);
        process.exit(1);
    }
}

fixSchema();
