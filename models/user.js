const mongoose = require('mongoose');
const {createHmac,randomBytes} = require('node:crypto');
const userSchema = mongoose.Schema({
    FullName:{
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
        required:true
    },
    password:{
        type:String,
        required:true,
        unique:true
    },
    profileImageUrl:{
        type:String,
        default:'images/default.png'
    },
    role:{
        type:String,
        enum:['USER','ADMIN'],
        defualt:'USER'
    }
    
},
    {timestamps:true}
);
userSchema.pre('save',function(next){
    const user = this;
    if(!user.isModified('password')) return;
    const salt = randomBytes(16).toString();
    const HashedPassword = createHmac('sha256',salt).update(user.password).digest('hex');
    this.salt = salt;
    this.password= HashedPassword;

    next();

});

userSchema.static('matchedPassword',async function(email,password){
    const user = await this.findOne({email});
    if(!user) throw new Error('User not found');

    const salt = user.salt;
    const HashedPassword = user.password;
    const userProvidedHash = createHmac('sha256',salt).update(password).digest('hex');
    if (HashedPassword !== userProvidedHash) throw new Error('Incorrect Password');
    return user;

});


const user = mongoose.model('user',userSchema);
module.exports=user;