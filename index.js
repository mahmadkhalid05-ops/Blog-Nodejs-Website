const express = require('express');
const app = express();
const path = require('path');
const port = 9000;

//Routes Import
const userRouter = require('./routes/user')

app.set('view engine','ejs');
app.set('views',path.resolve('./views'));

app.use('/user',userRouter);

app.get('/',(req,res)=>{
    return res.render('home');
});

app.listen(port,()=> console.log(`http://localhost:${port}`));
