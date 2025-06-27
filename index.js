const express = require('express')
const app = express()
const port = process.env.PORT || 3000
const cors = require('cors')
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

// NuVJScB1m4I4sAxV
// garden


//middle ware  
app.use(cors())
app.use(express.json())


const uri = "mongodb+srv://garden:NuVJScB1m4I4sAxV@cluster0.gdkg7rw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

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

    const gardenCollection = client.db('gardenDB').collection('gardener')
    const tipsCollection = client.db('gardenDB').collection('tips')
    const gardenTipsCollection = client.db('gardenDB').collection('gardentips')


    // get all gardener 
    app.get('/gardener', async (req, res) => {
      const cursor = gardenCollection.find()
      const result = await cursor.toArray()
      res.send(result)
    })


    //get top 6 gardenrs 

    app.get('/gardener/top',async(req,res)=>{
      const cursor = gardenCollection.find({status:"active"}).limit(6)
      const result = await cursor.toArray()
      res.send(result)
    })



    // top tranind tips
    app.get('/tips', async (req, res) => {
      const cursor = tipsCollection.find({ status: "active" }).limit(6)
      const result = await cursor.toArray()
      res.send(result)
    })





    // for post the data

    app.post('/gardentips', async (req, res) => {
      const gardenTips = req.body;
      const result = await gardenTipsCollection.insertOne(gardenTips)
      res.send(result)
    })





    // for get the data 

    app.get('/gardentips', async (req, res) => {
      const cursor = gardenTipsCollection.find({ availability: "Public" });
      const result = await cursor.toArray();
      res.send(result);
    });







    //get a user particul tips 
    app.get('/gardentips', async (req, res) => {
      const userEmail = req.query.email;
      const query = { userEmail }
      const result = await gardenTipsCollection.find(query).toArray()
      res.send(result)
    })







    //delete user particular tips

    app.delete('/gardentips/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await gardenTipsCollection.deleteOne(query)
      res.send(result)
    })





    // update tip put method
    app.put('/gardentips/:id', async (req, res) => {
      const id = req.params.id;
      const updatedData = req.body;

      const updatedDoc = {
        $set: {
          title: updatedData.title,
          status: updatedData.status,
          category: updatedData.category
        }
      }
      const result = await gardenTipsCollection.updateOne(
        { _id: new ObjectId(id) },
        updatedDoc
      )
      res.send(result)

    })






    app.get('/gardentips/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await gardenTipsCollection.findOne(query)
      res.send(result)
    })








    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);




app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})