import express from "express";
import router  from "./routes/user.route";
import connectDB from "./config/database";
import logger from "./config/logger";
const app = express();
app.use(express.json());
connectDB();

app.use('/api/user',router)

app.listen(3000,()=>{
    logger.info('Server is running on port 3000')
    console.log('Server is running on port 3000')
})