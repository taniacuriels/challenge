const BASE_COLLECTION_URL = "https://partifyusa.com/collections";

const form = document.getElementById("vehicleForm");
const yearSelect = form.querySelector("#year");
const makeSelect = form.querySelector("#make");
const modelSelect = form.querySelector("#model");
const productTypeSelect = form.querySelector("#productType");

const placeholders = new Map([
    [makeSelect, "-Make-"],
    [modelSelect, "-Model-"],
    [productTypeSelect, "-Product Type-"]
]);

let catalogData = [];

// Disable year dropdown until catalog loads
yearSelect.disabled = true;

fetch("challenge-data.csv")
    .then((response) => response.text())
    .then((csvText) => {
        catalogData = parseCSV(csvText);
        populateDropdown(yearSelect, getUnique(catalogData, "Year"), "-Year-");
        yearSelect.disabled = false;
        resetDropdowns([makeSelect, modelSelect, productTypeSelect]);
    }).catch((error) => {
        console.error("Error loading catalog data:", error);
        alert("Failed to load catalog data. Please try again later.");
        yearSelect.disabled = true;
    });

//Parse CSV with simple comma splitting.
//Note: this parser assumes no commas within fields and that the first line contains headers. 
//For more complex CSV parsing, we should consider using a library like PapaParse.

function parseCSV(csvText) {
    const lines = csvText.trim().split("\n");
    const headers = lines[0].split(",");

    return lines.slice(1).map((line) => {
        const values = line.split(",");

        return headers.reduce((item, header, index) => {
            item[header.trim()] = values[index]?.trim() || "";
            return item;
        }, {});
    });
}


function resetDropdowns(dropdowns) {
    dropdowns.forEach((select) => {
        const placeholder = placeholders.get(select) || "-Select-";
        populateDropdown(select, [], placeholder);
        select.disabled = true;
    });
}

function getUnique(data, key) {
    return [...new Set(data.map((item) => item[key]))].sort();
}

function populateDropdown(select, options, placeholder) {
    select.innerHTML = "";

    select.appendChild(new Option(placeholder, ""));

    options.forEach((option) => {
        select.appendChild(new Option(option, option));
    });
}


//Note these event handlers can be simplified by creating a single function that takes the current dropdown and the next dropdown to populate, but for clarity and explicitness, we are keeping them separate here.
yearSelect.addEventListener("change", () => {
    if (!yearSelect.value) {
        resetDropdowns([makeSelect, modelSelect, productTypeSelect]);
        return;
    }
    const rows = catalogData.filter((row) => row.Year === yearSelect.value);

    populateDropdown(makeSelect, getUnique(rows, "Make"), "-Make-");
    makeSelect.disabled = false;
    resetDropdowns([modelSelect, productTypeSelect]);
});

makeSelect.addEventListener("change", () => {
    if (!makeSelect.value) {
        resetDropdowns([modelSelect, productTypeSelect]);
        return;
    }
    const rows = catalogData.filter((row) => {
        return row.Year === yearSelect.value && row.Make === makeSelect.value;
    });
    populateDropdown(modelSelect, getUnique(rows, "Model"), "-Model-");
    modelSelect.disabled = false;
    resetDropdowns([productTypeSelect]);
});

modelSelect.addEventListener("change", () => {
    if (!modelSelect.value) {
        resetDropdowns([productTypeSelect]);
        return;
    }
    const rows = catalogData.filter((row) => {
        return (
            row.Year === yearSelect.value &&
            row.Make === makeSelect.value &&
            row.Model === modelSelect.value
        );
    });
    populateDropdown(productTypeSelect, getUnique(rows, "Product Type"), "-Product Type-");
    productTypeSelect.disabled = false;
});

function slugify(text) {
    return text
        .toString()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-');
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!yearSelect.value || !makeSelect.value || !modelSelect.value || !productTypeSelect.value) {
        alert("Please select Year, Make, Model, and Product Type");
        return;
    }

    const matchingRow = catalogData.find((row) => {
        return (
            row.Year === yearSelect.value &&
            row.Make === makeSelect.value &&
            row.Model === modelSelect.value &&
            row["Product Type"] === productTypeSelect.value
        );
    });

    // Only build a collection URL after confirming this combination exists in the catalog.
    if (!matchingRow) {
        alert("Product combination not found in catalog");
        return;
    }

    const collectionPath = [
        yearSelect.value,
        makeSelect.value,
        modelSelect.value
    ].map(val => slugify(val)).join("-");

    const params = new URLSearchParams({
        "filter.p.product_type": productTypeSelect.value
    });

    window.location.href = `${BASE_COLLECTION_URL}/${collectionPath}?${params.toString()}`;

});