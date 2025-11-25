import mongoose from "mongoose";
//console.log(process.env);
export const connectDB = async () => {
    try{
        //const url = '';
        const conection = await mongoose.connect(process.env.MONGO_URI);
        //console.log(`MongoDB connected: ${conection.connection.host}`);
        const url2 = '${connection.host}:${connection.port}';
    }catch(error){
        console.error(`Error: ${error.message}`);
        process.exit(1);//terminar la ejecucion del programa
    }
}//Nos conectamos a la base de datos