//archivo para definir las rutas de la aplicacion

import { Router } from "express";//Permite configurar un objeto con todas las rutas que despues podemos agregar a la aplicacion principal server.ts
import { body } from 'express-validator';//body es un middleware que permite validar los datos que vienen en el body de la peticion
import { createAccount, getUser, login, updateProfile, uploadImage } from './handlers';
import { handleInputErrors } from "./middleware/validation";
import { authenticate } from "./middleware/auth";

const router = Router();

router.post("/auth/register", [
    body('handle').notEmpty().withMessage('El handle es obligatorio'),
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('email').isEmail().withMessage('El email no es valido'),
    body('password').isLength({ min: 8 }).withMessage('El password debe ser de al menos 8 caracteres'),
    handleInputErrors
], createAccount);

router.post("/auth/login",
    body('email').isEmail().withMessage('El email no es valido'),
    body('password').notEmpty().withMessage('Debe ingresar la contraseña'),
    handleInputErrors,

    login)



//Routing
// Autenticacion y registro

//router.post("/auth/register", createAccount);//Ruta para crear una cuenta


// router.get("/", (req, res) => {
//   res.send("Hola Mundo desde Express");
// }); //request(envia la informacion a la url que se esta visitando) y response(la informacion regresa al cliente)

// router.get("/ecommerce", (req, res) => {
//   res.send("Hola, este es el ecommerce");
// });

router.get("/user", authenticate, getUser)


//Luego en server.ts importamos este router y lo usamos como middleware para que todas las rutas que definimos aqui se agreguen a la aplicacion principal

router.patch("/user",

    body('handle').notEmpty().withMessage('El handle no puede ir vacio'),
    body('description').notEmpty().withMessage('La descripcion no puede ir vacia'),

    handleInputErrors,
    authenticate, updateProfile);

router.post("/user/image", authenticate, uploadImage);
export default router