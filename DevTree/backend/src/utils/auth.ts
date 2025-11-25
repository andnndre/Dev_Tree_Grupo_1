import bcrypt from 'bcrypt';

export const hashPassword = async (password: string) => {
    const salt = await bcrypt.genSalt(10);//10 rondas
    return await bcrypt.hash(password, salt);

    //1 salt es una cadena de caracteres aleatorias
    //Si por ejemplo la contrsena es "123456"

    //El hash seria "asdasdasdasd123456asdasdasd"
    //Si alguien roba la base de datos y ve el hash no podra saber cual es la contrasena original
    //Incluso si las contrasenas son iguales, los hash seran diferentes por el salt
    // el proposito del salt es aumentar la seguridad y que los hash sean unicos


    //las rondas se refieren a un numero de veces que se va a aplicar la funcion de hash
    //10 es el valor recomendado


    


}

// UNA FUNCION PARA COMPROBAR EL PASSWORD

export const checkPassword = async(enteredPassword : string, hash: string) => {
    console.log(enteredPassword, hash);

    return await bcrypt.compare(enteredPassword, hash);

}