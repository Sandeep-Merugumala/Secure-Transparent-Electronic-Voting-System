const { pool } = require('./config/db');

async function inspectSchema() {
    try {
        const { rows } = await pool.query(`
            SELECT column_name, data_type, character_maximum_length
            FROM information_schema.columns
            WHERE table_name = 'votes'
        `);
        console.log('Schema for "votes":');
        console.table(rows);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

inspectSchema();
