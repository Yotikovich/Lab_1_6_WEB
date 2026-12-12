import 'dotenv/config';
import http from 'http';
import app from './app.js';
import { attachSocket } from './socket/index.js';

const server = http.createServer(app);
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
const io = attachSocket(server, clientUrl);
app.set('io', io);

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Campus Library API running on http://localhost:${port}`));
