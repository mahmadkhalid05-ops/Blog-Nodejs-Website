const mongoose = require('mongoose');
const {createHmac,randomBytes} = require('node:crypto');
const { createTokenforUser } = require('../services/auth');
const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:true,

    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    salt:{
        type:String,
    },
    password:{
        type:String,
        required:true,
    },
    profileImageUrl:{
        type:String,
        default:'images/default.png'
    },
    role:{
        type:String,
        enum:['USER','ADMIN'],
        default:'USER'
    }
    
},
    {timestamps:true}
);
userSchema.pre('save',function(next){
    const user = this;
    if(!user.isModified('password')) return;
    const salt = randomBytes(16).toString('hex');
    const HashedPassword = createHmac('sha256',salt).update(user.password).digest('hex');
    this.salt = salt;
    this.password= HashedPassword;
    return;

});

userSchema.static('matchPasswordandGenerateToken',async function(email,password){
    const user = await this.findOne({email});
    if(!user) next();

    const salt = user.salt;
    const HashedPassword = user.password;
    const userProvidedHash = createHmac('sha256',salt).update(password).digest('hex');
    if (HashedPassword !== userProvidedHash) throw new Error('Incorrect Password');
    
    const token = createTokenforUser(user);
    return token;

});


const user = mongoose.model('user',userSchema);
module.exports=user;