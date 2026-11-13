const express = require('express');
const app = express()
const port = 3000
const cors = require('cors');

app.use(cors());
app.use(express.json());

const products = [
{
    id:1,
    title: 'White Shirt',
    description: 'A beautiful White shirt for men',
    buttonText: 'Buy Now'

},
{
    id:2,
    title: 'Brown Shirt',
    description: 'A beautiful Brown shirt for men',
    buttonText: 'Buy Now'

},
{
    id:3,
    title: 'Blue Shirt',
    description: 'A beautiful Blue shirt for men',
    buttonText: 'Buy Now'

},
{
    id:4,
    title: 'Black Shirt',
    description: 'A Black  shirt for men',
    buttonText: 'Buy Now'

}

];

const categories = ['Men', 'Women','Accessories']




app.get('/api/products', (req, res) => {
  res.json(products);
})

app.get('/api/categories' , (req ,res) =>{
    res.json(categories)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})