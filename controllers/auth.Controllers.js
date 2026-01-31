import User from '../models/User.js'


async function signup (req,res){
    try{
        const {name , email , password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"all filed are required"})
        }
        const user = await User.findOne({email})
        if(user){
            return res.status(403).json({message:"email already exits"})
        }
        const newuser = await User.create({name,email , password})
        return res.status(201).json({message:"User signup successfully" , newuser})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}


async function login (req,res){
    try{
        const {email , password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"all filed are required"})
        }
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"email invalide"})
        }
        const ispassword = await user.bacrypt(this.password )
        if(!ispassword){
            return res.status(403).json({message:"Password wrong"})
        }
        return res.status(200).json({message:"User login successfully"  , user})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}

export {signup , login}