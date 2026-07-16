const express = require('express');
const app = express();
const productRoutes=require("./routes/productRoutes")
//built-in middleware
app.use(express.json());
app.use('/product',productRoutes);
app.listen(5000,()=>{
    console.log("Server running on 5000")
})