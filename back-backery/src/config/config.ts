import dotenv from  'dotenv'
import Config from '../models/config.interface';


dotenv.config();


const config: Config = {
    port: Number(process.env.PORT)|| 3000,
};


console.log('hola')
export default config;






