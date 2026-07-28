const {Book}  = require("../model/book.model")

const handleBookStoreController = async (req ,res) => {
    try{
        const body = req.body;

        if(!body.BookName || !body.BookTitle || !body.Author || !body.SellingPrice){
            return res.status(400).json({Message : "All field's are required" , Success : false});
        }




        const bookAdd = await Book.create(body);

        if(bookAdd) {
            return res
            .status(201)
            .json({
                Message : "Data created successfully !",
                Success : true,
                Id : bookAdd?._id,
            })
        }


        console.log("bookAdd" , bookAdd)
    }catch (error){
        return res.status(500).json({Message:error.message , Success:false});

    }


};


const handleBookListController = async (req, res) =>{
    try{
        const bookList = await Book.find({});
        return res 
        .status(200)
        .json({Message : "All Books fetch successfully" , Success:true ,  TotalCount : bookList.length, BookList : bookList});
    }catch (error){
        return res 
        .status(400)
        .json({Message :error.message , Success :false});
    }
}

const handleBookDeleteController  = async (req ,res) =>{
    const body = req.body
    try{
        const deleted = await Book.deleteOne({_id:body.Id})
        if(deleted.acknowledged){
            return res 
        .status(200)
        .json({Message : "Book deleted successfully" , Success:true ,  });
   

        }
    }catch(error){
        return res.status(400).json({Message :error.message , Success:false});
    }
}



const handleBookUpdataController = async (req, res)=>{
    try{
         const body = req.body;
         const updating = await Book.updateOne({_id:body?._id},{$set:body});
         console.log('updating' , updating)

         if(updating?.acknowledged){
            return res.json({
                Message : "Book updated successfully !",
                Success : true,
            });
         }
    }catch(error){
        return res.status(400).json({Message:error.message , Success:false});

    }
};

module.exports = {handleBookStoreController , handleBookListController , handleBookDeleteController , handleBookUpdataController}