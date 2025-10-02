const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const linkString = "mongodb+srv://AhmedAshraf:92BO6NZ2jfbpZgLC@projects.aacmlcs.mongodb.net/patisserie?retryWrites=true&w=majority&appName=projects"
const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(linkString)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));


const User = mongoose.model('User', new mongoose.Schema({
    username: String,
    email: String,
    password: String
}));

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    amount: Number
});
const Product = mongoose.model('Cakes', productSchema);

const initialProducts = [
    { name: 'Molten Cakes', price: 30, amount: 10 },
    { name: 'Cheese Cake', price: 50, amount: 10 },
    { name: 'Honey Cake', price: 80, amount: 10 }
];

Product.countDocuments()
    .then(count => {
        if (count === 0) {
            Product.insertMany(initialProducts)
                .then(() => console.log('Initial products added'))
                .catch(err => console.error('Failed to add initial products', err));
        } else {
            console.log('Initial products already exist in the database');
        }
    })
    .catch(err => console.error('Error counting documents:', err));

//SignUp
app.post('/register', async (req, res) => {
    const { username, email, password } = req.body; //{x , y ,z } = {Ahmed,Ashraf,aly}
    // console.log('Register request received:', req.body);

    
    const newUser = new User({ username, email, password });

    try {
        await newUser.save();
        res.status(201).send('User registered successfully');
    } catch (error) {
        res.status(400).send('Error registering user');
    }
});

// Login
app.post('/login', async (req, res) => {
    console.log('Login request received:', req.body);
    const { email, password } = req.body;

    try {
        // Find user by email and password
        const user = await User.findOne({ email, password });
        console.log('User found:', user);

        if (user) {
            res.sendStatus(200); 
        } else {
            res.sendStatus(401); 
        }
    } catch (error) {
        console.error('Error processing login:', error);
        res.sendStatus(500); 
    }
});

// Purchase endpoint
app.post('/buy', async (req, res) => {
    // console.log('Purchase request received:', req.body);
    const { product, price } = req.body;

    try {
        const foundProduct = await Product.findOne({ name: product });
        console.log('Found product:', foundProduct);

        if (!foundProduct) {
            return res.status(404).json({ error: 'Product not found' });
        }

        if (foundProduct.amount <= 0) {
            return res.status(400).json({ error: 'Product is out of stock' });
        }
        foundProduct.amount -= 1;
        await foundProduct.save();
        console.log('Updated product amount:', foundProduct.amount);

        res.json({ message: `You have successfully purchased a ${product} for $${price}`, amountLeft: foundProduct.amount });
    } catch (error) {
        console.error('Error processing purchase:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.get('/products', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
 