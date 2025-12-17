// Prompt the user to enter froyo flavors
const userInput = prompt(
  "Enter a list of froyo flavors separated by commas:"
);

// Convert the input string into an array
const flavorsArray = userInput.split(",");

// Function that counts how many times each flavor appears
function countFlavors(flavors) {
  const flavorCounts = {};

  for (let i = 0; i < flavors.length; i++) {
    const flavor = flavors[i].trim();

    if (flavorCounts[flavor]) {
      flavorCounts[flavor]++;
    } else {
      flavorCounts[flavor] = 1;
    }
  }

  return flavorCounts;
}

// Store the returned object
const froyoOrder = countFlavors(flavorsArray);

// Log the results to the console
console.log("Froyo Order Summary:");
console.log(froyoOrder);




