import mongoose from 'mongoose'

const BlogSchema = new mongoose.Schema({
    title:{
        type :String,
        required: true
    },
    body:{
        type: String
    },
    author:{
        type: String,
        required: true
    },
    slug:{
        type: String,
        required: true,
        unique:true
    },
    image:{
        type: String
    }
},{timestamps:true})


const Blog = mongoose.model('blog', BlogSchema)
export default Blog