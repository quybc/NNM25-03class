const inventoryRepository = require('../repositories/inventoryRepository');

class InventoryService {
    async createInventory(productId) {
        return await inventoryRepository.create({
            product: productId,
            stock: 0,
            reserved: 0,
            soldCount: 0
        });
    }

    async getAllInventories() {
        return await inventoryRepository.findAll();
    }

    async getInventoryById(id) {
        return await inventoryRepository.findById(id);
    }

    async addStock(productId, quantity) {
        const inventory = await inventoryRepository.findByProductId(productId);
        if (!inventory) throw new Error("Inventory not found for this product");

        inventory.stock += Number(quantity);
        return await inventory.save();
    }

    async removeStock(productId, quantity) {
        const inventory = await inventoryRepository.findByProductId(productId);
        if (!inventory) throw new Error("Inventory not found for this product");

        if (inventory.stock < quantity) throw new Error("Not enough stock");

        inventory.stock -= Number(quantity);
        return await inventory.save();
    }

    async reserveStock(productId, quantity) {
        const inventory = await inventoryRepository.findByProductId(productId);
        if (!inventory) throw new Error("Inventory not found for this product");

        if (inventory.stock < quantity) throw new Error("Not enough stock to reserve");

        inventory.stock -= Number(quantity);
        inventory.reserved += Number(quantity);
        return await inventory.save();
    }

    async sellStock(productId, quantity) {
        const inventory = await inventoryRepository.findByProductId(productId);
        if (!inventory) throw new Error("Inventory not found for this product");

        if (inventory.reserved < quantity) throw new Error("Not enough reserved stock to sell");

        inventory.reserved -= Number(quantity);
        inventory.soldCount += Number(quantity);
        return await inventory.save();
    }
}

module.exports = new InventoryService();
