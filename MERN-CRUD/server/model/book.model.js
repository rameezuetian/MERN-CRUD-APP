const mongoose = require("mongoose");


const bookSchema  = new mongoose.Schema({
    BookName: {
        type : String ,
        required : true
    },
    BookTitle :{
        type:String,
        required : true
    },
    Author : {
        type :String ,
        require : true
    },
    SellingPrice : {
        type :String ,
        require : true
    },
    PublishData:{
        type :String ,
    },
},{timestamps:true})



const Book  = mongoose.model("books" , bookSchema);

module.exports = {Book}