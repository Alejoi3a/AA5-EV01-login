const mongoose = require('mongoose');

const dbconnect = () => {
    mongoose.set('strictQuery', true);

    mongoose.connect(
        'mongodb://Adso_alejo:2027a@ac-ruprirr-shard-00-00.lp9eilp.mongodb.net:27017,ac-ruprirr-shard-00-01.lp9eilp.mongodb.net:27017,ac-ruprirr-shard-00-02.lp9eilp.mongodb.net:27017/login_adso?ssl=true&replicaSet=atlas-l5b35o-shard-0&authSource=admin&appName=MongoDBADSO'
    )
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('Error connecting to MongoDB:', error));
};

module.exports = dbconnect;