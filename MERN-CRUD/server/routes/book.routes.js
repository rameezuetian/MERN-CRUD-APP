const express = require("express");
const  {handleBookStoreController  , handleBookListController, handleBookDeleteController , handleBookUpdataController} = require("../controller/book.controller")

const router = express.Router();


router.post("/addbook", handleBookStoreController);
router.get("/booklists" , handleBookListController);
router.post("/deletebook", handleBookDeleteController);
router.put("/updatebook", handleBookUpdataController);


module.exports = router ;