const readline = require('readline');

// Prompt for conversion type and value and output result
async function temperatureConverter() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  // Wrap readline.question into a Promise to use async/await
  const ask = (q) => new Promise(resolve => rl.question(q, resolve));

  console.log("Temperature Converter");
  console.log("Options:");
  console.log("1 -> Celsius to Fahrenheit (°C → °F)");
  console.log("2 -> Fahrenheit to Celsius (°F → °C)");
  console.log("3 -> Celsius to Kelvin (°C → K)");
  console.log("4 -> Kelvin to Celsius (K → °C)");
  console.log("5 -> Fahrenheit to Kelvin (°F → K)");
  console.log("6 -> Kelvin to Fahrenheit (K → °F)");
  console.log();

  const choice = await ask("Select conversion (1–6): ");
  const valStr = await ask("Enter the temperature value: ");
  rl.close();

  const value = parseFloat(valStr);
  if (isNaN(value)) {
    console.log("Error: Invalid temperature number.");
    return;
  }

  let result, label;
  switch (choice.trim()) {
    case "1":
      result = (value * 9 / 5) + 32;
      label = "°F";
      break;
    case "2":
      result = (value - 32) * 5 / 9;
      label = "°C";
      break;
    case "3":
      result = value + 273.15;
      label = "K";
      break;
    case "4":
      result = value - 273.15;
      label = "°C";
      break;
    case "5":
      result = (value - 32) * 5 / 9 + 273.15;
      label = "K";
      break;
    case "6":
      result = (value - 273.15) * 9 / 5 + 32;
      label = "°F";
      break;
    default:
      console.log("Unknown conversion option.");
      return;
  }

  console.log(`Result: ${value} → ${result.toFixed(2)} ${label}`);
}

temperatureConverter();

