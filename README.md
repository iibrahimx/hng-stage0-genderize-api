# HNG Stage 0 Genderize API

A simple Express API built for the HNG Stage 0 Backend task. The API exposes a `GET /api/classify` endpoint that accepts a `name` query parameter, calls the Genderize API, processes the response, and returns a cleaned and structured result.

---

## Live API

Add your deployed base URL here after deployment.

Example:

`https://your-service-name.onrender.com`

---

## Repository

[GitHub Repository](https://github.com/iibrahimx/hng-stage0-genderize-api)

---

## Endpoint

### `GET /api/classify?name=Ibrahim`

This endpoint:

- validates the `name` query parameter
- calls the Genderize API
- extracts `gender`, `probability`, and `count`
- renames `count` to `sample_size`
- computes `is_confident`
- generates `processed_at` dynamically in UTC ISO 8601 format

---

## Example Success Response

```json
{
  "status": "success",
  "data": {
    "name": "Ibrahim",
    "gender": "male",
    "probability": 0.98,
    "sample_size": 648542,
    "is_confident": true,
    "processed_at": "2026-04-14T11:50:30.272Z"
  }
}
```

---

## Example Error Response

```json
{
  "status": "error",
  "message": "The name query parameter is required"
}
```

---

## Validation Rules

- Missing name → 400 Bad Request
- Empty name → 400 Bad Request
- Non-string name → 422 Unprocessable Entity

---

## Edge Case Handling

If Genderize returns:

- gender: null
- or count: 0

the API returns:

```json
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
```

---

## Technologies Used

- Node.js
- Express
- CORS
- Native Fetch API

---

## How to Run Locally

### 1. Clone the repository:

```bash
git clone https://github.com/iibrahimx/hng-stage0-genderize-api.git
```

### 2. Open the project folder:

```bash
cd hng-stage0-genderize-api
```

### 3. Install dependencies:

```bash
npm install
```

### 5. Start the development server:

```bash
npm run dev
```

### 5. Open in your browser or API client:

```text
http://localhost:3000/api/classify?name=Ibrahim
```

---

## Decisions Made

- Used Node.js and Express because the task is small and this setup makes the request flow easy to understand.
- Kept the external API call inside a service file to separate upstream communication from request handling.
- Kept validation and response shaping in the controller because those are application-level responsibilities.
- Used a consistent success/error response structure for clarity and easier frontend integration.
- Enabled CORS globally so the grading script and browser-based clients can access the API.

---

## Trade-offs

- No caching was added because the task did not require it and correctness was the main priority.
- No automated tests were added in order to keep the project lightweight and focused on the required endpoint behavior.
- The API only includes the required route and a simple root health route.

---

## Author

Ibrahim
