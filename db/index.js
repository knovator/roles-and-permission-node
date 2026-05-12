const mongoose = require('mongoose');
const { DB } = require('./config');

const path = require('path');
const dotenv = require('dotenv');
const data = path.dirname(require.main.filename);
dotenv.config({ path: path.join(data, '.env') });
const dbConfigure = `${DB.USERNAME}${DB.PASSWORD}`;
const dConnection = `${DB.CONNECTION}://${dbConfigure}${DB.HOST}${DB.PORT}/${DB.DATABASE}`;
const options = {
    useCreateIndex: true,
    useUnifiedTopology: true,
    useNewUrlParser: true,
    useFindAndModify: false
};
mongoose.connect(dConnection, options).then(async () => {
}).catch((err) => {
    console.log(err.message);
})
module.exports = mongoose