const mongoose = require("mongoose");

require('dotenv').config();

const DbConnection=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('Db Connect');
    } catch (error) {
        console.log('Db Error',error);
        process.exit(1);
    }


}

module.exports=DbConnection;