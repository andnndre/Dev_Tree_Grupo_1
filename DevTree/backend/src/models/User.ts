import mongoose, { Document, Schema } from 'mongoose'

export interface IUser extends Document {
    handle: string
    name: string
    email: string
    password: string
    description: string
    image: string
    link: string
}//Definir la estructura del modelo

const userSchema = new Schema({
    handle: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true, //no se pueden repetir
    },
    name: {
        type: String,
        required: true,
        trim: true //elimina espacios en blanco al inicio y al final
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true, //no se pueden repetir
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        default: '',
    },
    image: {
        type: String,
        default: '',
    },
    links: {
        type: String,
        default: '[]',
    }
})

//Crear el modelo
const UserModel = mongoose.model<IUser>('User', userSchema);
export default UserModel;