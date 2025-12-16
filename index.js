const express = require('express');
const cors = require('cors');
require('dotenv').config()
const port = process.env.PORT || 3000

const app = express();
app.use(cors());
app.use(express.json())



app.get('/', (req, res) => {
    res.send("Hello, Its Rick")
})

app.listen(port, () => {
    console.log(`server is running on ${port}`);

})


const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://bloodbank:uecxe7iwDsPwQ4Gj@cluster0.4qftdsz.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();
        // Send a ping to confirm a successful connection
        // start here

        const database = client.db('bloodbankDB')
        const userCollections = database.collection('user')

        app.post('/users', async (req, res) => {
            const userInfo = req.body;
            userInfo.role = "Buyer"
            userInfo.createdAt = new Date();

            const result = await userCollections.insertOne(userInfo)
            res.send(result)
        }
        )



        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);