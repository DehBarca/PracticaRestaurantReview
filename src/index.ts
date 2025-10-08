import express, { static as static_ } from 'express';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

import { engine } from 'express-handlebars';
import swaggerJsDoc from 'swagger-jsdoc';
import { setup, serve } from 'swagger-ui-express';
import swaggerOptions from './../swagger.config';
import { dbConnect } from './database';

import routes from './app/routes';


const port = process.env.PORT || 3000;

const app = express();

app.use(express.json())
app.use(routes);

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/swagger', serve, setup(swaggerDocs));

// conectar a mongo

dbConnect().then(() => {
	//Corremos el API solo si se conecto a la db
	app.listen(port, () => {
	console.log(`Servidor escuchando en http://localhost:${port}`);
});
}).catch(() => {
	console.log('Failed to connect to the database')
})
