const express = require("express");
const app = express();
const port=3000;

app.use(express.json());
let cars =[
{"id" : 1,"brand":"Toyota","model":"Corolla","year":2020,"available":true,"pricePerDay":25000},
{"id" : 2,"brand":"Peugeot","model":"308","year":2019,"available":false,"pricePerDay":20000}
]

app.get('/',function(req,res){
res.send('Bienvenue dans API Voiture');  
});

app.get('/liste-cars', (req, res) => {
      res.json(car);

});
 
app.get('/liste-cars/:id', (req, res) => { 
    console.log(`Recherche de l'ID: ${id}`);
    const id = parseInt(req.params.id); 
    const foundcar = cars.find(c => c.id === id);
    if (!foundcar) {
        return res.status(404).send("Cars (Voiture) non trouvé"); 
        res.json(car);
    }
});

app.post('/liste-cars', (req, res) => {
     const newCar = {
        id : req.body.id,
        brand : req.body.brand,
        model : req.body.model, 
        year : req.body.year,
    }
    cars.push(newCar); 
  const newCarData = req.body;
  if (!newCarData.brand || !newCarData.model || typeof newCarData.id === 'undefined') {
    return res.status(400).send("Données de voiture incomplètes. Requis : id, brand, model.");
  }
  cars.push(newCarData);
  res.status(201).json(newCarData);
});

app.put('/liste-cars/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updatedData = req.body;
  const carIndex = cars.findIndex(c => c.id === id);
  if (carIndex === -1) {
    return res.status(404).send("Cars (Voiture) non trouvé pour modification");
  }
  cars[carIndex] = {
    id: id, // S'assurer que l'ID de l'URL est utilisé
    brand: updatedData.brand || cars[carIndex].brand,
    model: updatedData.model || cars[carIndex].model,
    year: updatedData.year || cars[carIndex].year,
    available: updatedData.available !== undefined ? updatedData.available : cars[carIndex].available,
    pricePerDay: updatedData.pricePerDay || cars[carIndex].pricePerDay
  };
  res.status(200).json(cars[carIndex]);
  });

  app.delete('/liste-cars/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const carIndex = cars.findIndex(c => c.id === id);
  if (carIndex === -1) {
    return res.status(404).send("Cars (Voiture) non trouvé pour suppression");
  }
  cars.splice(carIndex, 1);
  res.status(200).send(`La voiture avec l'ID ${id} a été supprimée.`);
});

app.listen(3000, ()=>{
    console.log("demarer le server par le port 3000");
})