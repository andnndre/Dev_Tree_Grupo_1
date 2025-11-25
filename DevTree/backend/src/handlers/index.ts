import { Request, Response } from 'express';
import User from '../models/User';
import { check, validationResult } from 'express-validator';
import { checkPassword, hashPassword } from '../utils/auth';
import slug from 'slug';
import { v4 as uuid } from 'uuid';
import formidable from 'formidable';
import jwt from 'jsonwebtoken';
import { generateJWT } from '../utils/jwt';
import cloudinary from '../config/cloudinary';

export const createAccount = async (req: Request, res: Response) => {
    //console.log(req.body);



    const { email, password, handle } = req.body;
    const userExist = await User.findOne({ email });//findOne es como un where en sql

    if (userExist) {
        const error = new Error('El usuario ya existe');
        return res.status(409).json({ error: error.message });
    }

    // if(userExist){
    //     console.log('El usuario ya existe');
    // }else{
    //     console.log('No existe el usuario');
    // }

    const user = new User(req.body);
    //Hashear el password
    user.password = await hashPassword(password);
    console.log(slug(handle, ' '));


    // const hash = await hashPassword(password);
    // console.log(hash);

    await user.save();
    res.status(201).send('Usuario creado');
}

export const login = async (req: Request, res: Response) => {


    //MANEJAR ERRORES
    let errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array() });
    }

    const { email, password } = req.body;
    const user = await User.findOne({ email });//findOne es como un where en sql

    if (!user) {
        const error = new Error('El usuario no existe');
        return res.status(404).json({ error: error.message });
    }
    //comprobamos el password
    //console.log(user.password);
    //checkPassword(password, user.password!);

    const isPasswordCorrect = await checkPassword(password, user.password);
    if (!isPasswordCorrect) {
        const error = new Error('La contraseña es incorrecta');
        return res.status(401).json({ error: error.message });//401 es porque no esta autorizado

    }

    //Hasta aqui tenemos un usuario que ingreso correctamente, entonces:
    const token = generateJWT({ id: user._id });
    res.json(token);


}

export const getUser = async (req: Request, res: Response) => {
    res.json(req.user)

}

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const { description, links } = req.body;
        //para que el usuario no utilice el usuario de otra persona
        const handle = slug(req.body.handle, ' ');
        const handleExists = await User.findOne({ handle });
        if (handleExists && handleExists.email !== req.user.email) {
            const error = new Error('Nombre de usuario no disponible');
            return res.status(409).json({ error: error.message });
        }
        //actualizar el usuario
        req.user.handle = handle;
        req.user.description = description;
        req.user.links = links

        await req.user.save();
        res.send('Perfil actualizado correctamente');
    } catch (e) {
        const error = new Error('Hubo un error');
        return res.status(500).json({ error: error.message });

    }
}


export const uploadImage = async (req: Request, res: Response) => {

    const form = formidable({ multiples: false })
    form.parse(req, (error, fields, files) => {
        cloudinary.uploader.upload(files.file[0].filepath, { public_id: uuid() }, async function (error, result) {
            // console.log(error);
            //  console.log(result);
            if (error) {
                const error = new Error('Hubo un error al subir la imagen');
                return res.status(500).json({ error: error.message });
            }
            if (result) {
                req.user.image = result.secure_url;
                await req.user.save();
                res.json({ image: result.secure_url });
            }
        })

    })

    try {
        console.log('Desde uploadImage');
    } catch (e) {
        const error = new Error('Hubo un error');
        return res.status(500).json({ error: error.message });

    }
}
