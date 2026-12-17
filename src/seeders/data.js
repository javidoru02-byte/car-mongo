const types = [
  { name: "sport", description: "Fast cars with powerful engines and sharp handling" },
  { name: "family", description: "Spacious and safe cars for everyday family trips" },
  { name: "city", description: "Compact cars that are easy to park and cheap to run" },
  { name: "offroad", description: "Cars with high clearance for bad roads and nature" },
  { name: "truck", description: "Pickups and vans for carrying cargo" },
  { name: "luxury", description: "Premium comfort, materials and equipment" },
];

const cars = [
  { brand: "porsche", model: "911 Carrera", year: 2023, color: "silver", engine_type: "petrol", bodywork_type: "coupe", gear_type: "robot", new: true, logo: "1796941407256.png", type: "sport" },
  { brand: "bmw", model: "M4", year: 2022, color: "blue", engine_type: "petrol", bodywork_type: "coupe", gear_type: "automatic", new: false, type: "sport" },
  { brand: "ford", model: "Mustang", year: 2019, color: "red", engine_type: "petrol", bodywork_type: "convertible", gear_type: "manual", new: false, type: "sport" },
  { brand: "toyota", model: "Camry", year: 2021, color: "white", engine_type: "hybrid", bodywork_type: "sedan", gear_type: "cvt", new: false, type: "family" },
  { brand: "skoda", model: "Octavia Combi", year: 2020, color: "grey", engine_type: "diesel", bodywork_type: "wagon", gear_type: "robot", new: false, type: "family" },
  { brand: "volkswagen", model: "Touran", year: 2018, color: "black", engine_type: "diesel", bodywork_type: "van", gear_type: "manual", new: false, type: "family" },
  { brand: "renault", model: "Clio", year: 2024, color: "orange", engine_type: "petrol", bodywork_type: "hatchback", gear_type: "manual", new: true, type: "city" },
  { brand: "fiat", model: "500e", year: 2023, color: "white", engine_type: "electric", bodywork_type: "hatchback", gear_type: "automatic", new: true, type: "city" },
  { brand: "toyota", model: "Yaris", year: 2017, color: "red", engine_type: "gas", bodywork_type: "hatchback", gear_type: "cvt", new: false, type: "city" },
  { brand: "jeep", model: "Wrangler", year: 2021, color: "green", engine_type: "petrol", bodywork_type: "suv", gear_type: "automatic", new: false, type: "offroad" },
  { brand: "toyota", model: "Land Cruiser 300", year: 2024, color: "black", engine_type: "diesel", bodywork_type: "suv", gear_type: "automatic", new: true, type: "offroad" },
  { brand: "ford", model: "Ranger", year: 2022, color: "grey", engine_type: "diesel", bodywork_type: "pickup", gear_type: "manual", new: false, type: "truck" },
  { brand: "mercedes", model: "Sprinter", year: 2020, color: "white", engine_type: "diesel", bodywork_type: "van", gear_type: "manual", new: false, type: "truck" },
  { brand: "mercedes", model: "S 580", year: 2023, color: "black", engine_type: "hybrid", bodywork_type: "sedan", gear_type: "automatic", new: true, type: "luxury" },
  { brand: "bmw", model: "i7", year: 2024, color: "blue", engine_type: "electric", bodywork_type: "sedan", gear_type: "automatic", new: true, type: "luxury" },
];

module.exports = { types, cars };
