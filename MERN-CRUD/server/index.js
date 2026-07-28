const express = require("express")
const cors = require("cors");
const databaseConnection = require("./database");
const bookRouter = require("./routes/book.routes")

// database connection
databaseConnection();

const app = express();
app.disable("etag");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json())

app.get('/' , (req , res)=>{
    res.send("Hello World");
})

app.use('/book' , bookRouter)

app.listen(8000 , ()=>{
    console.log("PORT Successfully Start")
})