const inventoryService = require('../services/inventoryService');

class InventoryController {
    async getAll(req, res) {
        try {
            const data = await inventoryService.getAllInventories();
            res.status(200).json({
                success: true,
                message: "Fetched all inventories",
                data
            });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async getById(req, res) {
        try {
            const data = await inventoryService.getInventoryById(req.params.id);
            if (!data) return res.status(404).json({ success: false, message: "Inventory not found" });
            res.status(200).json({
                success: true,
                message: "Fetched inventory detail",
                data
            });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async addStock(req, res) {
        try {
            const { product, quantity } = req.body;
            const data = await inventoryService.addStock(product, quantity);
            res.status(200).json({
                success: true,
                message: "Stock added successfully",
                data
            });
        } catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }

    async removeStock(req, res) {
        try {
            const { product, quantity } = req.body;
            const data = await inventoryService.removeStock(product, quantity);
            res.status(200).json({
                success: true,
                message: "Stock removed successfully",
                data
            });
        } catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }

    async reserve(req, res) {
        try {
            const { product, quantity } = req.body;
            const data = await inventoryService.reserveStock(product, quantity);
            res.status(200).json({
                success: true,
                message: "Stock reserved successfully",
                data
            });
        } catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }

    async sold(req, res) {
        try {
            const { product, quantity } = req.body;
            const data = await inventoryService.sellStock(product, quantity);
            res.status(200).json({
                success: true,
                message: "Stock sold successfully",
                data
            });
        } catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }
}

module.exports = new InventoryController();
