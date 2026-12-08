import mongoose from 'mongoose'
import env from 'dotenv'
env.config()

const db_connection = async ()=>{
    let MongooseConnection = await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
    console.log('Connection Established !')
}

export default db_connection;