# WhatsApp Template Analytics API Documentation

This document provides an overview of the new Template Analytics APIs implemented in the backend. These endpoints allow the frontend to fetch detailed performance insights for WhatsApp templates directly from the Meta Cloud API.

## Base URL
`http://localhost:5000/api/v1`

## Endpoints

### 1. Get Analytics Overview (All Templates)
Fetches aggregated analytics data for the WhatsApp Business Account. You can filter by date range and granularity.

- **URL:** `/templates/analytics/overview`
- **Method:** `GET`
- **Query Parameters:**
  - `start` (Required): Start timestamp (Unix epoch seconds) or Date string.
  - `end` (Required): End timestamp (Unix epoch seconds) or Date string.
  - `granularity`: Data aggregation level. Options: `HALF_HOUR`, `DAY`, `MONTH`. Default: `DAY`.
  - `metric_types`: Comma-separated list of metrics. Options: `SENT`, `DELIVERED`, `READ`, `CLICKED`.

**Example Request:**
```http
GET /api/v1/templates/analytics/overview?start=1700000000&end=1702592000&granularity=DAY&metric_types=SENT,DELIVERED,READ
```

### 2. Get Specific Template Analytics
Fetches analytics data for a specific template by its ID.

- **URL:** `/templates/:id/analytics`
- **Method:** `GET`
- **URL Parameters:**
  - `id`: The ID of the template.
- **Query Parameters:**
  - `start` (Required): Start timestamp (Unix epoch seconds).
  - `end` (Required): End timestamp (Unix epoch seconds).
  - `granularity`: Data aggregation level. Options: `HALF_HOUR`, `DAY`, `MONTH`. Default: `DAY`.
  - `metric_types`: Comma-separated list of metrics. Options: `SENT`, `DELIVERED`, `READ`, `CLICKED`.

**Example Request:**
```http
GET /api/v1/templates/123456789/analytics?start=1700000000&end=1702592000&granularity=DAY
```

## Response Format

Both endpoints return a consistent JSON response structure:

```json
{
  "success": true,
  "data": {
    "data": [
      {
        "template_id": "123456789",
        "stats": [
          {
            "metric": "SENT",
            "granularity": "DAY",
            "data_points": [
              {
                "start": 1700000000,
                "end": 1700086400,
                "value": 150
              }
            ]
          }
        ]
      }
    ],
    "paging": { ... }
  }
}
```

## Testing Examples

You can test these endpoints using `curl`. Ensure your backend server is running (`npm run dev`).

### Test Script (Bash)
Here is a simple bash script to test the APIs. Save this as `test_analytics.sh` and run it (Git Bash or similar on Windows).

```bash
#!/bin/bash

BASE_URL="http://localhost:5000/api/v1"
START_TIME=$(date +%s -d "30 days ago")
END_TIME=$(date +%s)
TEMPLATE_ID="YOUR_VALID_TEMPLATE_ID" # Replace with a real ID if testing specific endpoint

echo "Testing Analytics Overview..."
curl -X GET "$BASE_URL/templates/analytics/overview?start=$START_TIME&end=$END_TIME&granularity=DAY&metric_types=SENT,DELIVERED" \
     -H "Content-Type: application/json"

echo -e "\n\nTesting Specific Template Analytics..."
curl -X GET "$BASE_URL/templates/$TEMPLATE_ID/analytics?start=$START_TIME&end=$END_TIME&granularity=DAY" \
     -H "Content-Type: application/json"
```

### Frontend Implementation Guide

1.  **Service Layer:** update your frontend API service (e.g., `TemplateService.ts`) to include these two new methods.
2.  **Date Handling:** Ensure JavaScript `Date` objects are converted to Unix timestamps (seconds) before sending as `start` and `end` parameters.
    ```typescript
    const startTimestamp = Math.floor(date.getTime() / 1000);
    ```
3.  **Visualization:** Use the `data_points` array to populate charts (e.g., Recharts, Chart.js). Map `start` times to the X-axis and `value` to the Y-axis.
