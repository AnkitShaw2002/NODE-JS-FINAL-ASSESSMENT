const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const postSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'category'
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    tags: [String],
    likes: {
        type: Number,
        default: 0
    },
    likedBy: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }
]
});
const postModel = mongoose.model('post', postSchema);
module.exports = postModel;