const { sendError, sendSuccess } = require("../utils/response");
const { fetchGenderPrediction } = require("../services/genderize.service");

async function classifyName(req, res) {
  const { name } = req.query;

  if (name === undefined) {
    return sendError(res, 400, "The name query parameter is required");
  }

  if (typeof name !== "string") {
    return sendError(res, 422, "The name query parameter must be a string");
  }

  const trimmedName = name.trim();

  if (trimmedName.length === 0) {
    return sendError(res, 400, "The name query parameter cannot be empty");
  }

  try {
    const genderizeData = await fetchGenderPrediction(trimmedName);

    const { gender, probability, count } = genderizeData;

    if (gender === null || count === 0) {
      return sendError(
        res,
        422,
        "No prediction available for the provided name",
      );
    }

    const sampleSize = count;
    const isConfident = probability >= 0.7 && sampleSize >= 100;
    const processedAt = new Date().toISOString();

    const processedData = {
      name: trimmedName,
      gender,
      probability,
      sample_size: sampleSize,
      is_confident: isConfident,
      processed_at: processedAt,
    };

    return sendSuccess(res, 200, processedData);
  } catch (error) {
    console.error("Genderize fetch error:", error.message);

    return sendError(
      res,
      502,
      "Failed to retrieve prediction from Genderize API",
    );
  }
}

module.exports = {
  classifyName,
};
