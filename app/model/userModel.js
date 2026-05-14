const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const UserSchema = new Schema(
    {
        name: {
            type: String,
        
        },
        email: {
            type: String,
           
            unique: true,
        },
        password: {
            type: String,
            
        },
        role: {
            type: String,
            enum: ['user', 'author'],
            default: 'user',
        },
        bio:{
             type: String,
           
        },
        profileImage: {
            url: {
                type: String,
                default: "https://static.vecteezy.com/system/resources/thumbnails/029/271/062/small/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"
            },
            public_id: {
                type: String,
                default: null
            }
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        isVerified: {
            type: Boolean,
            default: false
        },
        verificationToken: {
            type: String,
            default: null
        },
    },
    {
        timestamps: true,
    }
);

const UserModel = mongoose.model('user', UserSchema);

module.exports = UserModel;
