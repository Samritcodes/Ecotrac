const mongoose = require('mongoose');

const EMISSION_FACTORS = {
  // Transport (per km)
  car_petrol: 0.21,
  car_diesel: 0.17,
  car_electric: 0.05,
  motorcycle: 0.11,
  bus: 0.089,
  train: 0.041,
  flight_short: 0.255,
  flight_long: 0.195,
  bicycle: 0,
  walking: 0,
  // Food (per meal)
  beef: 3.0,
  pork: 1.2,
  chicken: 0.7,
  fish: 0.6,
  vegetarian: 0.3,
  vegan: 0.15,
  // Energy (per kWh)
  electricity: 0.233,
  natural_gas: 0.203,
  // Shopping (per item)
  clothing: 5.0,
  electronics: 70.0,
  online_shopping: 0.5,
};

const activitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, enum: ['transport', 'food', 'energy', 'shopping'], required: true },
  type: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  carbonKg: { type: Number, required: true },
  note: { type: String, default: '' },
  date: { type: Date, default: Date.now },
  pointsEarned: { type: Number, default: 0 }
});

module.exports = mongoose.model('Activity', activitySchema);
module.exports.EMISSION_FACTORS = EMISSION_FACTORS;
