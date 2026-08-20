const mongoose = require('mongoose');

const commentSchema =  new mongoose.Schema({
    content:{
        type:String,
        requied:true
    },
    blogId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'blog',
    },
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
},
    {timestamps:true}
);

const Comments = mongoose.model('comment', commentSchema);
module.exports =  Comments;