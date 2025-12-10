const express = require('express');
const app = express();
const PORT = 3060;
app.get('/', (req, res) => 
	{
			res.send('Hello from Express');
	});

app.get('/api/time', (req, res) => 
	{
			res.json({now: new Date().toISOString()});
	}
);

app.listen(PORT, () => {
	console.log(`App listening on http://localhost:${PORT}`);
});
