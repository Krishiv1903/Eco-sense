const mongoose = require("mongoose");
const Cities = require("../models/cities");
require("dotenv").config({ path: "../.env" });

main()
  .then(() => {
    console.log("Connection Successful with Database 📊!");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(process.env.MONGO_KEY);
}

const citiesData = [
  new Cities({
    cityName: "Amritsar",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Barnala",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Batala",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Bathinda",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Ludhiana",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Mohali",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Patiala",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Pathankot",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Rupnagar",
    supportEmail: "bedasaha789@gmail.com",
  }),
  new Cities({
    cityName: "Jalandhar",
    supportEmail: "bedasaha789@gmail.com",
  }),
];

Cities.insertMany(citiesData)
  .then((res) => {
    console.log("Data Added");
  })
  .catch((err) => {
    console.log(err);
  });
