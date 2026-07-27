const express = require("express");
const  {handleBookStoreController  , handleBookListController, handleBookDeleteController} = require("../controller/book.controller")

const router = express.Router();


router.post("/addbook", handleBookStoreController)
router.get("/booklists" , handleBookListController)
router.post("/deleted", handleBookDeleteController)

module.exports = router ;