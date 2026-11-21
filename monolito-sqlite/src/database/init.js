import fs from 'node:fs';
import path from 'node:path';
import db from './database.js';

try {
    const schema = fs.readFileSync(path.join(import.meta.dirname, 'schema.sql'), 'utf8');
    db.exec(schema);

    const tables = db
        .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
        .all()
        .map((t) => t.name);

    console.log('Base de datos inicializada correctamente.');
    console.log('Tablas:', tables.join(', '));
} catch (error) {
    console.error('Error al inicializar la base de datos:');
    console.error('  ->', error.message);
    if (error.code) console.error('  -> código:', error.code);
    process.exitCode = 1;
} finally {
    db.close();
}