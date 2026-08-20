const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose');
const cookieParser= require('cookie-parser');
const port = 9000;

//database connection
mongoose.connect('mongodb://127.0.0.1:27017/blogging')
.then(()=>console.log('Mongodb Connected'))
.catch((err)=>console.log(`Database Connection Error: ${err}`));

//Routes Import
const userRouter = require('./routes/user');
const blogRouter = require('./routes/blog');

const { checkforAuthenticationCookie } = require('./middleware/auth');
const Blog = require('./models/blog');

app.set('view engine','ejs');
app.set('views',path.resolve('./views'));

app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(checkforAuthenticationCookie('token'));
app.use(express.static(path.resolve('./public')))

app.use('/user',userRouter);
app.use('/blog',blogRouter)

app.get('/',async (req,res)=>{
    const allBlogs = await Blog.find({}).sort({createdAt:-1});
    return res.render('home',{
        user:req.user,
        blogs:allBlogs,
    });
});

app.listen(port,()=> console.log(`http://localhost:${port}`));
