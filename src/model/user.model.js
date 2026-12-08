import mongoose from 'mongoose'

const UserSchema =  new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        select: false
    },

    refreshToken:{
        type: String,
        required: false,
        select : false
    },

    refreshTokenExpiresAt:{
        type: String,
        required: false
    }
})

const User = mongoose.model('user', UserSchema)

export default User;