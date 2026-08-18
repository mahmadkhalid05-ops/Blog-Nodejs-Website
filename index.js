const express = require('express');
const app = express();
const path = require('path');
const mongoose = require('mongoose')
const port = 9000;

//database connection
mongoose.connect('mongodb://127.0.0.1:27017/blogging')
.then(()=>console.log('Mongodb Connected'))
.catch((err)=>console.log(`Database Connection Error: ${err}`));

//Routes Import
const userRouter = require('./routes/user')

app.set('view engine','ejs');
app.set('views',path.resolve('./views'));

app.use(express.urlencoded({extended:false}));

app.use('/user',userRouter);

app.get('/',(req,res)=>{
    return res.render('home');
});

app.listen(port,()=> console.log(`http://localhost:${port}`));
