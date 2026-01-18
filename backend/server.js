const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());

app.get('/', (req, res) => {
  res.json({
    message: 'SUCCESS',
    guid: uuidv4(),
    timestamp: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
