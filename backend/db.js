import mysql from "mysql";

export const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    "password": "172112",
    database: "inventario_estudio"
});