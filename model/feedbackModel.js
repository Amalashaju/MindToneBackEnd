const mongoose = require('mongoose')

const feedbackShema = new mongoose.Schema({

    rating: {
        type: Number,
        required: true
    },
    comments: {
        type: String,
        required: true
    },
    sentiments: {
        type: String,
        required: false
    },
    userMail: {
        type: String,
        required: true
    }

})

const feedback = mongoose.model("feedback", feedbackShema)
module.exports = feedback