
import jwt, { JwtPayload } from "jsonwebtoken";
export const generateJWT = (payload: any) => {
    const token = jwt.sign(payload, process.env.JWT_SECRET,{
        expiresIn: '180d'
        //expira en 180 dias, d significa dias
    })
    return token
    //payload: información que se quiere colocar en el jwt
}