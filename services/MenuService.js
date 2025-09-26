import MenuItem from "../models/MenuItem.js";

class MenuService {
  async getMenuByTenant(subdomain) {
    return MenuItem.find({ tenant: subdomain }).sort({ createdAt: 1 });
  }

  async createMenuItem(data) {
    return MenuItem.create(data);
  }

  async seedSampleForTenant(subdomain) {
    const existing = await MenuItem.findOne({ tenant: subdomain });
    if (existing) return;
    return MenuItem.create([
      {
        tenant: subdomain,
        name: "Margherita Pizza",
        description: "Classic",
        price: 9.99,
      },
      {
        tenant: subdomain,
        name: "French Fries",
        description: "Crispy",
        price: 3.5,
      },
    ]);
  }
}

export default new MenuService();
