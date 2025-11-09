// === Setup UI Containers ===
const wrapper = document.createElement("div");
wrapper.style.display = "flex";
wrapper.style.justifyContent = "start";
wrapper.style.alignItems = "center";
wrapper.style.minHeight = "100vh";
wrapper.style.flexDirection = "column";
document.body.appendChild(wrapper);

const form = document.createElement("form");
form.id = "dynamicForm";
form.style.maxWidth = "600px";
form.style.width = "100%";
form.style.padding = "20px";
form.style.border = "1px solid #ccc";
form.style.borderRadius = "10px";
form.style.background = "#f9f9f9";
wrapper.appendChild(form);

const tableContainer = document.createElement("div");
tableContainer.id = "tableContainer";
tableContainer.style.marginTop = "30px";

const filterContainer = document.createElement("div");
filterContainer.style.display = "flex";
filterContainer.style.flexWrap = "wrap";
filterContainer.style.gap = "20px";
filterContainer.style.margin = "40px 0 20px 0";

// === Filter Elements ===
const createSelectFilter = (placeholder, options) => {
  const select = document.createElement("select");
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = placeholder;
  select.appendChild(defaultOption);

  options.forEach((opt) => {
    const option = document.createElement("option");
    option.value = opt;
    option.textContent = opt;
    select.appendChild(option);
  });

  return select;
};

const countryfilter = createSelectFilter("Filter by Country", [
  "India", "USA", "Germany", "Sri Lanka", "Bangaladesh", "Afganishthan",
  "Australia", "Pakistan", "England", "Newzealand"
]);

const statefilter = createSelectFilter("Filter by State", [
  "kerala", "tamilnadu", "kartaka", "andra", "goa", "mathya Pradesh"
]);

const genderfilter = createSelectFilter("Filter by Gender", [
  "Male", "Female", "others"
]);

const ageminfilter = document.createElement("input");
ageminfilter.type = "number";
ageminfilter.placeholder = "AGE (Minimum)";

const agemaxfilter = document.createElement("input");
agemaxfilter.type = "number";
agemaxfilter.placeholder = "AGE (Maximum)";

const emplyeefilter = createSelectFilter("Filter by Employee", [
  "Yes", "No"
]);

const searchbtn = document.createElement("button");
searchbtn.type = "button";
searchbtn.textContent = "Search";
searchbtn.style.padding = "10px 20px";

// Add all filters to container
[
  countryfilter, statefilter, genderfilter,
  ageminfilter, agemaxfilter, emplyeefilter, searchbtn
].forEach(el => filterContainer.appendChild(el));

wrapper.appendChild(filterContainer);
wrapper.appendChild(tableContainer);

// === Form Schema ===
const fields = [
  { label: "Full Name", type: "text", name: "fullName", required: true },
  { label: "Email", type: "email", name: "email", required: true },
  { label: "Age", type: "number", name: "age", required: true },
  {
    label: "Gender", type: "radio", name: "gender", options: ["Male", "Female", "others"], required: true
  },
  {
    label: "Hobbies", type: "checkbox", name: "hobbies", options: ["Reading", "Traveling", "Gaming"]
  },
  {
    label: "Country", type: "select", name: "country", options: [
      "India", "USA", "Germany", "Sri Lanka", "Bangaladesh", "Afganishthan",
      "Australia", "Pakistan", "England", "Newzealand"
    ], required: true
  },
  {
    label: "State", type: "text", name: "state", required: true,
    condition: { field: "country", value: [
      "India", "USA", "Germany", "Sri Lanka", "Bangaladesh", "Afganishthan",
      "Australia", "Pakistan", "England", "Newzealand"
    ]}
  },
  {
    label: "Company Name", type: "text", name: "companyName", required: true,
    condition: { field: "employed", value: "Yes" }
  },
  {
    label: "Are you employed?", type: "select", name: "employed", options: ["Yes", "No"], required: true
  },
  {
    label: "Experience (Years)", type: "number", name: "experience",
    requiredIf: { field: "employed", value: "Yes" }
  },
  { label: "Bio", type: "textarea", name: "bio" }
];

// === Dynamic Form Generation ===
const fieldmap = {};

function createField(field) {
  const wrapper = document.createElement("div");
  wrapper.dataset.name = field.name;
  wrapper.style.marginBottom = "12px";

  const label = document.createElement("label");
  label.innerHTML = field.label + (field.required || field.requiredIf
    ? ' <span style="color:red">*</span>' : "");
  label.style.fontWeight = "bold";
  label.style.display = "block";
  label.style.marginBottom = "5px";
  wrapper.appendChild(label);

  let input;
  if (field.type === "select") {
    input = document.createElement("select");
    input.name = field.name;
    input.style.width = "100%";
    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "Select";
    input.appendChild(defaultOpt);
    field.options.forEach((opt) => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent = opt;
      input.appendChild(option);
    });
  } else if (field.type === "radio" || field.type === "checkbox") {
    input = document.createElement("div");
    field.options.forEach((opt) => {
      const optLabel = document.createElement("label");
      const optInput = document.createElement("input");
      optInput.type = field.type;
      optInput.name = field.name + (field.type === "checkbox" ? "[]" : "");
      optInput.value = opt;
      optInput.style.marginRight = "5px";
      optLabel.appendChild(optInput);
      optLabel.append(" " + opt + " ");
      optLabel.style.marginRight = "10px";
      input.appendChild(optLabel);
    });
  } else if (field.type === "textarea") {
    input = document.createElement("textarea");
    input.name = field.name;
    input.rows = 4;
    input.style.width = "100%";
    input.style.padding = "6px";
  } else {
    input = document.createElement("input");
    input.type = field.type;
    input.name = field.name;
    input.style.width = "100%";
    input.style.padding = "6px";
  }

  wrapper.appendChild(input);

  const error = document.createElement("div");
  error.style.color = "red";
  error.style.marginTop = "4px";
  wrapper.appendChild(error);

  if (field.condition || field.requiredIf) {
    wrapper.style.display = "none";
  }

  form.appendChild(wrapper);
  fieldmap[field.name] = { field, wrapper, input };
}

function getValue(input, type) {
  if (type === "checkbox") {
    return [...input.querySelectorAll("input:checked")].map(i => i.value);
  }
  if (type === "radio") {
    const checked = input.querySelector("input:checked");
    return checked ? checked.value : "";
  }
  return input.value.trim();
}

function handleConditionals() {
  for (const key in fieldmap) {
    const { field, wrapper } = fieldmap[key];
    if (field.condition) {
      const control = fieldmap[field.condition.field].input;
      const val = getValue(control, fieldmap[field.condition.field].field.type);
      const matchValues = Array.isArray(field.condition.value)
        ? field.condition.value : [field.condition.value];
      wrapper.style.display = matchValues.includes(val) ? "block" : "none";
    }
    if (field.requiredIf) {
      const control = fieldmap[field.requiredIf.field].input;
      const val = getValue(control, fieldmap[field.requiredIf.field].field.type);
      wrapper.style.display = val === field.requiredIf.value ? "block" : "none";
    }
  }
}

function validateField({ field, input, wrapper }) {
  const error = wrapper.lastChild;
  const value = getValue(input, field.type);
  error.textContent = "";
  input.style.border = "";

  if (wrapper.style.display !== "none") {
    const isEmpty = value === "" || (Array.isArray(value) && value.length === 0);
    const isRequired = field.required ||
      (field.requiredIf &&
        getValue(fieldmap[field.requiredIf.field].input,
                 fieldmap[field.requiredIf.field].field.type) === field.requiredIf.value);

    if (isRequired && isEmpty) {
      error.textContent = `${field.label} is required.`;
      if (input.tagName !== "DIV") input.style.border = "2px solid red";
      return false;
    }

    if (field.type === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error.textContent = "Invalid email format.";
        input.style.border = "2px solid red";
        return false;
      }
    }
  }

  return true;
}

function collectData() {
  const result = {};
  let valid = true;

  for (const key in fieldmap) {
    const { field, input, wrapper } = fieldmap[key];
    const isValid = validateField({ field, input, wrapper });
    if (!isValid) valid = false;
    if (wrapper.style.display !== "none") {
      result[field.name] = getValue(input, field.type);
    }
  }

  return valid ? result : null;
}

function renderTable() {
  tableContainer.innerHTML = "";

  const queryParams = new URLSearchParams();
  if (countryfilter.value) queryParams.append("country", countryfilter.value);
  if (statefilter.value) queryParams.append("state", statefilter.value);
  if (genderfilter.value) queryParams.append("gender", genderfilter.value);
  if (ageminfilter.value) queryParams.append("minAge", ageminfilter.value);
  if (agemaxfilter.value) queryParams.append("maxAge", agemaxfilter.value);
  if (emplyeefilter.value) queryParams.append("employed", emplyeefilter.value);

  fetch("http://localhost:5000/data?" + queryParams.toString())
    .then(res => res.json())
    .then(data => {
      if (!data.length) {
        tableContainer.innerText = "No data found.";
        return;
      }

      const table = document.createElement("table");
      table.style.borderCollapse = "collapse";
      table.style.width = "100%";

      const thead = document.createElement("thead");
      const trHead = document.createElement("tr");

      Object.keys(data[0]).forEach((key) => {
        if (key === "_id" || key === "__v") return;
        const th = document.createElement("th");
        th.textContent = key;
        th.style.border = "1px solid black";
        th.style.padding = "5px";
        th.style.backgroundColor = "#f2f2f2";
        trHead.appendChild(th);
      });

      thead.appendChild(trHead);
      table.appendChild(thead);

      const tbody = document.createElement("tbody");
      data.forEach((item) => {
        const tr = document.createElement("tr");
        Object.entries(item).forEach(([key, val]) => {
          if (key === "_id" || key === "__v") return;
          const td = document.createElement("td");
          td.textContent = Array.isArray(val) ? val.join(", ") : val;
          td.style.border = "1px solid black";
          td.style.padding = "5px";
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      tableContainer.appendChild(table);
    })
    .catch(() => {
      tableContainer.innerText = "Failed to load data.";
    });
}

// === Final Initialization ===
fields.forEach(createField);
handleConditionals();
form.addEventListener("change", handleConditionals);

// Submit and Reset Buttons
const btnWrap = document.createElement("div");
btnWrap.style.display = "flex";
btnWrap.style.gap = "10px";

const submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.textContent = "Submit";
submitBtn.style.padding = "10px 20px";

const resetBtn = document.createElement("button");
resetBtn.type = "button";
resetBtn.textContent = "Reset";
resetBtn.style.padding = "10px 20px";
resetBtn.onclick = () => {
  form.reset();
  handleConditionals();
  Object.values(fieldmap).forEach(({ input, wrapper }) => {
    wrapper.lastChild.textContent = "";
    if (input.tagName !== "DIV") input.style.border = "";
  });
};

btnWrap.appendChild(submitBtn);
btnWrap.appendChild(resetBtn);
form.appendChild(btnWrap);

// Submit handler
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const data = collectData();
  if (data) {
    fetch("http://localhost:5000/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(res => res.json())
      .then(() => {
        alert("Form submitted successfully!");
        form.reset();
        handleConditionals();
        renderTable();
      })
      .catch(() => alert("Submission failed"));
  }
});

// Filters
[countryfilter, statefilter, genderfilter, ageminfilter, agemaxfilter, emplyeefilter, searchbtn].forEach(input =>
  input.addEventListener("change", renderTable)
);

// Initial Table Load
renderTable();
