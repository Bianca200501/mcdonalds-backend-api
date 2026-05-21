import express from 'express';
import cors from 'cors';
import { dbConnection } from './config/database.js';
import routerApi from './routes/index.routes.js';

class Server {
    constructor() {
        this.app = express();
        this.port = process.env.PORT || 3000;

        // 1. Conectar a la Base de Datos de MongoDB
        this.conectarDB();

        // 2. Cargar los Middleware (Configuraciones del servidor)
        this.middlewares();

        // 3. Cargar las Rutas de la aplicación
        this.routes();
    }

    async conectarDB() {
        await dbConnection();
    }

    middlewares() {
        // CORS permite peticiones desde otros navegadores o aplicaciones
        this.app.use(cors());

        // Lectura y parseo del Body en formato JSON (para recibir tus sucursales)
        this.app.use(express.json());

        // Directorio público (por si acaso tu amiga dejó alguna página estática)
        this.app.use(express.static('public'));
    }

    routes() {
        // Ruta raíz principal: Aquí cambiamos el mensaje de Adidas por el tuyo de McDonald's
        this.app.get('/', (req, res) => {
            res.json({
                success: true,
                message: "Servidor McDonald's Backend activo",
                api: "/api/mcdonalds"
            });
        });

        // Conectar los endpoints generales a tu indexador de rutas
        this.app.use('/api', routerApi);
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log(`◇ injected env from .env`);
            console.log(`Conexion a MongoDB exitosa`);
            console.log(`Servidor ejecutandose en http://localhost:${this.port}`);
        });
    }
}

// Crear la instancia del servidor y encenderlo
const server = new Server();
server.listen();