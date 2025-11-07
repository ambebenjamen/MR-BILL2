const {Schema, model} = require('mongoose');

const userSchema = new Schema({
    mail:{type: String, required: true}
},{ timestamps: true });


const user =  model('User', userSchema);  
module.exports =  user; 
