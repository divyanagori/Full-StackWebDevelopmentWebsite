// import express from 'express'
// import cors from 'cors'
// import 'dotenv/config'
// import connectDB from './config/mongodb.js'
// import connectCloudinary from './config/cloudinary.js'
// import adminRouter from './routes/adminRoute.js'

// //app config
// const app = express()
// const port = process.env.PORT || 4000
// connectDB()
// connectCloudinary()
// //middlewares
// app.use(express.json())
// app.use(cors())


// //api endpoints
// app.use('/api/admin',adminRouter)
// //localhost:4000/api/admin

// app.get('/',(req,res)=>{
//     res.send('API WORKING')
// })

// app.listen(port,()=> console.log("Server Started",port))




import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/adminRoute.js';
import doctorRouter from './routes/doctorRoute.js';
import userRouter from './routes/userRoute.js';

const app = express();
const port = process.env.PORT || 4000;

//  Connect DB and Cloudinary
connectDB();
connectCloudinary();

//  Middlewares
app.use(express.json()); // for JSON data
app.use(express.urlencoded({ extended: true })); // for form-data fields
app.use(cors()); // allow CORS

//  API Routes
app.use('/api/admin', adminRouter);
app.use('/api/doctor',doctorRouter);
app.use('/api/user',userRouter);

//  Test Route
app.get('/', (req, res) => {
  res.send('API WORKING');
});

//  Start Server
app.listen(port, () => console.log(`Server Started on port ${port}`));
