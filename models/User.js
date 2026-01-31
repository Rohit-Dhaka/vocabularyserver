import mongoose from 'mongoose'


const userSchema =  mongoose.schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true        
    },
    password:{
        type:String,
        required:true
    }
})



const User = mongoose.models("User" , userSchema)
export default User