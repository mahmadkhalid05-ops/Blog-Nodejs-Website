const {Router}= require('express');
const router = Router();

router.get('/add-new-blog',(req,res)=>{
    return res.render('addBlog',{
        user: req.user,
    });
});

router.post('/',(req,res)=>{
    const {coverImageUrl,title,body}= req.body;
    return res.redirect('/');
})

module.exports = router;