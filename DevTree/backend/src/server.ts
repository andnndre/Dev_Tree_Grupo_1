//archivo principal del servidor

import express from 'express'; //importar express MODULES
import router from './router'; //importar las rutas definidas en router.ts
import cors from 'cors';
import 'dotenv/config'; //importar dotenv para leer las variables de entorno
import {connectDB} from './config/db'; //importar la funcion para conectar a la base de datos
import {corsConfig} from './config/cors'; //importar la configuracion de corsConfig from './config/cors';

//const express = require("express"); //importar express
//instancia del servidor
const app = express();

connectDB(); //Llamar a la funcion para conectar a la base de datos

app.use(express.json()); //Middleware para que el servidor entienda JSON

app.use(cors(corsConfig));
app.use("/", router); //Usar el router como middleware para que todas las rutas definidas en router.ts se agreguen a la aplicacion principal

export default app;