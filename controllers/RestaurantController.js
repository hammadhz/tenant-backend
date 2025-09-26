import RestaurantService from "../services/RestaurantService.js";

class RestaurantController {
  async createRestaurant(req, res) {
    const { name, slug, themeColor } = req.body;
    if (!name || !slug) {
      return res.status(400).json({ error: "name and slug required" });
    }
    try {
      const restaurant = await RestaurantService.create({
        name,
        slug,
        themeColor,
      });
      res.status(201).json(restaurant);
    } catch (err) {
      if (err.message === "slug-taken") {
        return res.status(409).json({ error: "slug already taken" });
      }
      res.status(500).json({ error: err.message || "server error" });
    }
  }

  async getRestaurant(req, res) {
    try {
      const { slug } = req.params;
      const restaurant = await RestaurantService.findBySlug(slug);
      if (!restaurant) {
        return res.status(404).json({ error: "not found" });
      }
      res.json(restaurant);
    } catch (err) {
      res.status(500).json({ error: "server error" });
    }
  }

  async listRestaurants(req, res) {
    try {
      const restaurants = await RestaurantService.list();
      res.json(restaurants);
    } catch (err) {
      res.status(500).json({ error: "server error" });
    }
  }
}

export default new RestaurantController();
