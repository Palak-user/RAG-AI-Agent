require("dotenv").config();
const app = require('./src/app');
const connectDb = require('./src/db/db');
const initSocketServer = require('./src/sockets/sockets.server');
const httpServer = require('http').createServer(app);
connectDb();
initSocketServer(httpServer);
// httpServer.listen(4000, () => {
//   console.log('Server is running on port 4000');
// });


const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});