const express = require('express')
const router = express.Router();

const {getById,getProducts,createProduct,updateProduct,deleteProduct} = require("../controller/productController")

router.get("/",getProducts)
router.get("/:id",getById)
router.post("/create",createProduct)
router.put("/:id",updateProduct)
router.delete("/:id",deleteProduct)

module.exports = router;