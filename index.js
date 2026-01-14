const express = require('express');
const bodyParser = require('body-parser');
const decoderRoutes = require('./routes/decoder');
const swaggerSetup = require('./config/swagger');
const path = require('path');

const app = express();
const PORT = 3000;

// Parse JSON body
app.use(bodyParser.json());

// Serve static files
app.use('/static', express.static(path.join(__dirname, 'static')));

// Serve HTML page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'index.html'));
});

// API routes
app.use('/decode', decoderRoutes);

// Swagger docs
swaggerSetup(app);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
});
