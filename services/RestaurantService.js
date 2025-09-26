import Restaurant from "../models/Restaurant.js";

class RestaurantService {
  async create({ name, slug, themeColor }) {
    const exists = await Restaurant.findOne({ slug });
    if (exists) {
      throw new Error("slug-taken");
    }
    const restaurant = new Restaurant({ name, slug, themeColor });
    return restaurant.save();
  }

  async findBySlug(slug) {
    return Restaurant.findOne({ slug });
  }

  async list() {
    return Restaurant.find({});
  }
}

export default new RestaurantService();
