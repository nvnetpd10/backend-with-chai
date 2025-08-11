require('dotenv').config()
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Define a route using app.get()
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter', (req, res) => {
  res.send(' hui  hui!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
