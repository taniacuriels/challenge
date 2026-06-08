# Challenge - Tania Curiel Salazar


## Running the Project

This project is a static frontend application. No install or build step is required.

Make sure these files are in the same project folder:

- `index.html`
- `styles.css`
- `app.js`
- `challenge-data.csv`

### Option 1: Run with Python

If Python is installed, run this command from the project folder:

```bash
python3 -m http.server 8000
```

Then open this URL in your browser:

```text
http://localhost:8000
```

### Option 2: Run with npx serve

If Node.js is installed, run this command from the project folder:

```bash
npx serve .
```

If `serve` is not already installed, `npx` may ask to install it. Type `y` and press Enter.

Then open the local URL shown in the terminal, usually:

```text
http://localhost:3000
```

## Overview

The goal of this solution is to provide a simple and user-friendly way for customers to find the correct product collection by selecting:

* Year
* Make
* Model
* Product Type

The form dynamically filters available options based on previous selections and then redirects the user to the appropriate collection page.

## Design Decisions

For the challenge, I chose a data-driven approach using the provided CSV file.

The application:

1. Loads the catalog data from the CSV file.
2. Extracts unique values for each dropdown.
3. Filters available options based on the user's selections.
4. Validates that all required selections are made.
5. Ensures users can only select valid catalog combinations through progressive filtering.
6. Builds the Partify collection URL using the selected vehicle values and Shopify's product type filter.

This approach keeps the catalog options driven entirely by data while keeping the URL-building logic isolated in JavaScript.

## Why This Approach

Using a CSV file keeps the solution lightweight, easy to review, and self-contained for the purposes of the challenge.

The form logic is separated into reusable utility functions such as:

* CSV parsing
* Dropdown population
* Dropdown reset handling
* Unique value extraction
* URL generation

This improves readability, maintainability, and keeps the implementation straightforward.

## URL Structure

The selected Year, Make, and Model are converted into a Shopify collection path.

Example:

```text
2012 + RAM + 1500
```

becomes:

```text
https://partifyusa.com/collections/2012-RAM-1500
```

The selected Product Type is added using Shopify's product type filter parameter.

Example:

```text
Front Bumper
```

becomes:

```text
?filter.p.product_type=Front+Bumper
```

Final URL example:

```text
https://partifyusa.com/collections/2012-RAM-1500?filter.p.product_type=Front+Bumper
```

## Scalability Considerations

While a CSV works well for a coding challenge or a small dataset, it becomes less efficient as the catalog grows.

As the catalog expands, downloading and parsing the entire dataset in the browser increases payload size, memory usage, and processing time. A production implementation would move the catalog lookup behind an API so the client only requests the data needed for the current selection.

### Current Flow

```text
Frontend → CSV → Browser Filtering
```

### Scalable Production Flow

```text
Frontend → API → Catalog Database/Search Service
```

Example endpoints:

```http
GET /api/vehicles/years

GET /api/vehicles/makes?year=2012

GET /api/vehicles/models?year=2012&make=RAM

GET /api/product-types?year=2012&make=RAM&model=1500
```

Benefits include:

* Reduced browser memory usage
* Faster page load times
* Ability to support very large catalogs
* Centralized catalog management
* Easier validation and data quality controls
* Improved caching opportunities
* Reduced client-side processing
* No need to download the entire catalog to the browser

## User Experience Considerations

The form uses progressive filtering:

1. Year selection enables Make.
2. Make selection enables Model.
3. Model selection enables Product Type.

This prevents invalid combinations and guides users through the selection process.

Additional production enhancements could include:

* Loading indicators
* API response caching
* Error handling and retry logic
* Searchable dropdowns for large datasets
* Enhanced validation messaging

## Accessibility Considerations

The solution primarily relies on semantic HTML and native form controls, which provide built-in keyboard and screen-reader support with minimal ARIA requirements.

The form uses:

* Associated labels for each field
* Native select elements
* Standard form submission behavior
* Keyboard-accessible controls

Using native controls allows the form to remain accessible while keeping the implementation simple and maintainable.

## Future Improvements

Potential production enhancements include:

* Replacing CSV lookups with API-driven data retrieval
* Adding loading and error states
* Adding automated tests for filtering and URL generation
* Introducing searchable/autocomplete dropdowns for large catalogs
* Caching frequently requested lookup data
* Supporting analytics to identify unsuccessful searches and catalog gaps

## Conclusion

The current solution prioritizes simplicity, readability, and adaptability while remaining data-driven. New catalog entries can be added to the dataset without requiring frontend code changes.

For larger catalogs, the same user experience can be preserved while replacing the CSV data source with API-driven lookups backed by a database or search service.
