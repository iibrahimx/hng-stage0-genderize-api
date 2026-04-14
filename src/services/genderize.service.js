async function fetchGenderPrediction(name) {
  const encodedName = encodeURIComponent(name);
  const url = `https://api.genderize.io/?name=${encodedName}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch data from Genderize API");
  }

  const data = await response.json();

  return data;
}

module.exports = {
  fetchGenderPrediction,
};
