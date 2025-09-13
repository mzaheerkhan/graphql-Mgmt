import express from 'express'
import dotenv from 'dotenv'
import {schema} from './schema/schema.js'
import { graphqlHTTP } from 'express-graphql'
import connectDB from './config/db.js'
dotenv.config()
import cors from 'express-cors'
const port = process.env.PORT || 5000



const app = express()
app.use(cors({
  allowedOrigins: [
    'localhost:5173'
  ]
}));
//connect to database
connectDB();
//graphql middleware
app.use('/graphql' ,graphqlHTTP({
schema,
graphiql:process.env.NODE_ENV !== "production"
}))
//listen port
app.listen(port, () => {
  console.log(`app is started at ${port}`)
})