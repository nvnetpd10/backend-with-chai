const express = require('express');
const app = express();
const port = 3000;

// Define a route using app.get()
app.get('/api/jokes', (req, res) => {
  const jokes = [
    { id: 1, title: "Programmer", joke: "Why do programmers prefer dark mode? Because light attracts bugs." },
    { id: 2, title: "JavaScript", joke: "Why did the JavaScript developer go broke? Because he kept using 'var' instead of 'let'." },
    { id: 3, title: "Frontend", joke: "How do you comfort a JavaScript bug? You console it." },
    { id: 4, title: "Backend", joke: "Why was the backend developer so calm? Because he knew how to handle exceptions." },
    { id: 5, title: "Debugging", joke: "Debugging: Removing the needles from the haystack." }
  ];
  res.send(jokes);
})

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
