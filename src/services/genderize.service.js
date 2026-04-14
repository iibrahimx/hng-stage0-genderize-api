async function fetchGenderPrediction(name) {
  const encodedName = encodeURIComponent(name);
  const url = `https://api.genderize.io/?name=${encodedName}`;

  let response;

  try {
    response = await fetch(url);
  } catch (networkError) {
    throw new Error(
      `Network error while contacting Genderize API: ${networkError.message}`,
    );
  }

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Genderize API returned ${response.status} ${response.statusText}: ${errorBody}`,
    );
  }

  const data = await response.json();
  return data;
}

module.exports = {
  fetchGenderPrediction,
};
