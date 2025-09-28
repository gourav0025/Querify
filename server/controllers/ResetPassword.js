const { configDotenv } = require("dotenv");
const User = require("../models/User");
const mailSender = require("../utils/mailSender");
const bcrypt = require("bcrypt")

// will get the email from req and will create a unique token that woudl

exports.resetPassword = async(req,res) =>{


    try{
        // get password from req body
        const {password} = req.body;                            // only email will be sent 
        const authDet = req.user;

        // Validation: check if email is registered 
        const userDet = await User.findOne({email:authDet.email});

        if(!userDet){
            return res.status(400).json({
                success:false,
                message:"User isn't registered"
            })
        }

        const hashedPass = await bcrypt.hash(password, 10);
        
        const updatedUser = User.findOneAndUpdate({email: authDet.email}, {password: hashedPass});

        // return res
        return res.status(200).json({
            success:true,
            data:updatedUser,
            message:"password sent "
        })
    
    }
    catch(err){
        console.log("error",err);
        return res.status(500).json({
            success:false,
            message:"Something went wrong, while sending reset password email"
        })
    }
}   

