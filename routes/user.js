const {Router} = require('express')
const router = Router();

const User = require('../models/user');
const { userSignIn,userSignUp } = require('../controller/user');

router.route('/signin')
.get((req,res)=>{
    return res.render('signin');
})
.post(userSignIn)


router.route('/signup')
.get((req,res)=>{
    return res.render('signup');
})
.post(userSignUp)


router.get('/logout',(req,res)=>{
    res.clearCookie('token').redirect('/')
})

module.exports = router;