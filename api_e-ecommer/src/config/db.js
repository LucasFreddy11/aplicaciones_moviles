import { Sequelize } from "sequelize";
import dotenv from 'dotenv';

dotenv.config();
export const psql = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    port: process.env.DB_PORT
});

export async function connectPostgres() {
    try {
        await psql.authenticate();
        await psql.sync();
        console.log('*****Connection has been established successfully.*****');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}