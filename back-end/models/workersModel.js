const mongoose = require("mongoose");
const mongoosepaginate = require("mongoose-paginate-v2")

const workersSchema = mongoose.Schema({
    name: {
        type: String,
        require: true,
    },
    age: {
        type: Number,
        require: true,
    },
    date: {
        type: Date,
        require: true,
    },
    city: {
        type: String,
        require: true
    },
    number: {
        type: Number,
        require: true,
    }

}, {
    timestamps: true
})


workersSchema.plugin(mongoosepaginate);

const workersModel = mongoose.model("workers", workersSchema);

module.exports = workersModel;