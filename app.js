require("dotenv").config();
const axios = require("axios");
const chalk = require("chalk");

const args = process.argv;
const cityIndex = args.indexOf("--city");
const city = cityIndex !== -1 ? args[cityIndex + 1] : args[2];

if (!city || city === "--city") {
  console.log(chalk.red("Shkruaj qytetin: node app.js Prishtina"));
  process.exit();
}

const API_KEY = process.env.API_KEY;

// forecast API
const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

axios.get(url)
.then(res => {
  const data = res.data;

  console.log(chalk.blue.bold("\n🌍 Qyteti:"), data.city.name);
  console.log(chalk.yellow.bold("\n📅 Forecast:\n"));

  for (let i = 0; i < 5; i++) {
    const item = data.list[i];

    console.log(
      chalk.cyan("🕒 " + item.dt_txt),
      chalk.yellow("🌡 " + item.main.temp + "°C"),
      chalk.green("☁️ " + item.weather[0].description)
    );
  }
})
.catch(err => {
  console.log(chalk.red("❌ Gabim!"));
  if (err.response) {
    console.log(chalk.yellow(err.response.data.message));
  }
});