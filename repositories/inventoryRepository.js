const Inventory = require('../schemas/inventories');

class InventoryRepository {
    async create(data) {
        return await Inventory.create(data);
    }

    async findAll() {
        return await Inventory.find().populate('product');
    }

    async findById(id) {
        return await Inventory.findById(id).populate('product');
    }

    async findByProductId(productId) {
        return await Inventory.findOne({ product: productId });
    }

    async updateByProductId(productId, updateData) {
        return await Inventory.findOneAndUpdate(
            { product: productId },
            updateData,
            { new: true, runValidators: true }
        );
    }
}

module.exports = new InventoryRepository();
