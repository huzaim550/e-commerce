const express = require('express');
const app = express()
const port = 3000
const cors = require('cors');

app.use(cors());
app.use(express.json());

const products = [
{
    id: 1 ,
    title: 'White Shirt',
    description: 'A beautiful White shirt for men',
    buttonText: 'Buy Now',
    price: 1500

},
{
    id: 2 ,
    title: 'Brown Shirt',
    description: 'A beautiful Brown shirt for men',
    buttonText: 'Buy Now',
    price: 1600

},
{
    id: 3 ,
    title: 'Blue Shirt',
    description: 'A beautiful Blue shirt for men',
    buttonText: 'Buy Now',
    price: 1700

},
{
    id: 4 ,
    title: 'Black Shirt',
    description: 'A Black  shirt for men',
    buttonText: 'Buy Now',
    price: 1650

}

];



app.get('/api/products', (req, res) => {
  res.status(200).json(products);
})


app.get('/api/products/:id', (req ,res) =>{
    const product = products.find(
        p => p.id === Number(req.params.id)
    )
    if (!product){
        return res.status(404).json({
            message : "Product not found"
        })
    }
    res.status(200).json(product)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})