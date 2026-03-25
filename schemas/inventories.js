let mongoose = require('mongoose');

let inventorySchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: [true, "Product ID is required"],
        unique: true
    },
    stock: {
        type: Number,
        min: [0, "Stock cannot be negative"],
        default: 0
    },
    reserved: {
        type: Number,
        min: [0, "Reserved cannot be negative"],
        default: 0
    },
    soldCount: {
        type: Number,
        min: [0, "SoldCount cannot be negative"],
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('inventory', inventorySchema);
