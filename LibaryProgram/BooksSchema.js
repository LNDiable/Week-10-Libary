let mongoose = require('mongoose')
const BookScheme = new mongoose.Schema({
    booktitle:{String, required:true},
    PubYear:Number,
    author:String,
    Topic:String,
    format:String
})

module.exports= mongoose.model('bookmodel',BookScheme, 'BookCollection2')