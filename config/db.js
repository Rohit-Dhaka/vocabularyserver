import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()


const ConnectDB = async function (){
    try{
            await mongoose.connect(process.env.MONGODB_URL)
    }
    catch(error){
        console.log(error)
    }
}
export default ConnectDB