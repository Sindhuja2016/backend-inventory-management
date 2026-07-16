const products = require("../data/products");

//get all products
const getProducts = (req,res) => {
    res.status(200).json(products)
}

//to get by id
const getById = (req,res) =>{
    const id = parseInt(req.params.id);

    const getProduct = products.find(search => search.id === id)

    if(getProduct){
        res.status(200).json(getProduct);
    }
    else{
        res.status(404).json({message:"Product not found"});
    }
}

//create a new product

const createProduct = (req,res) =>{
    const {name,category,price,quantity} = req.body;

    if(!name || !category || !price|| !quantity){
        res.status(400).json({message:"All fields are required"})
    }
    const newProduct = {
        id:products.length? products[products.length-1].id+1 :1,
        name,
        price,quantity
    };
    products.push(newProduct);
    res.status(201).json(newProduct)
}

//Update a product

const updateProduct = (req,res) =>{
    const id = parseInt(req.params.id)
    const {name,category,price,quantity} = req.body
    const addProduct = products.find(search => search.id === id);

    if(addProduct){
        addProduct.name = name ??  addProduct.name 
        addProduct.category = category ?? addProduct.category 
        addProduct.price =price ?? addProduct.price
        addProduct.quantity = quantity ??   addProduct.quantity
        res.status(200).json(addProduct)
    }

}
//delete

const deleteProduct= (req,res) =>{
    const id = parseInt(req.params.id)
    const deleteId = products.findIndex(search => search.id === id)

    if(deleteId !== -1){
        const deletedProduct = products.splice(deleteId,1);
        res.status(200).json(deletedProduct[0]);
    }else{
        res.status(404).json({message:"Product not found"});
    }

}

module.exports = {getProducts,getById,createProduct,updateProduct,deleteProduct}