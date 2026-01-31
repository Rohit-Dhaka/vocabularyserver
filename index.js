import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
const app = express()
const PORT = process.env.PORT || 4000
import ConnectDB from './config/db.js'
import route from './routes/index.js'

app.use(express.json())
app.use(cors())
app.use('/api/v1', route)

ConnectDB()
app.listen(PORT, ()=>{
    console.log(`app listening on port ${PORT}`)
})