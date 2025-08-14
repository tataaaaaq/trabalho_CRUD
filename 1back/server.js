const express = require('express');
const gamerRoutes = require('./src/routes/gamerRoutes');
const app ='' express();
const PORT = process.env.PORT

app.use(express.json());
app.use('/gamers' , gamerRoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});






