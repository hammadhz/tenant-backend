// src/controllers/MenuController.js

import MenuService from "../services/MenuService";

class MenuController {
  async getMenu(req, res) {
    try {
      // tenant from query, middleware, or body
      const tenant = req.query.tenant || req.tenant || req.body.tenant;
      if (!tenant) return res.status(400).json({ error: "tenant required" });

      const items = await MenuService.getMenuByTenant(tenant);
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  async createMenuItem(req, res) {
    try {
      const tenant = req.body.tenant || req.query.tenant || req.tenant;
      if (!tenant) return res.status(400).json({ error: "tenant required" });
      const item = await MenuService.createMenuItem({ ...req.body, tenant });
      res.status(201).json(item);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
}

export default new MenuController();
