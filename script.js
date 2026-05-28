function normalizeUnits(manifest) {
  const newManifest = { ...manifest };

  if (newManifest.unit === "lb") {
    newManifest.weight = newManifest.weight * 0.45;
    newManifest.unit = "kg";
  }

  return newManifest;
}

function validateManifest(manifest) {
  const errors = {};

  if (manifest.containerId === undefined || manifest.containerId === "") {
    errors.containerId = "Missing";
  } else if (
    !Number.isInteger(Number(manifest.containerId)) ||
    Number(manifest.containerId) <= 0
  ) {
    errors.containerId = "Invalid";
  }

  if (manifest.destination === undefined || manifest.destination.trim() === "") {
    errors.destination = "Missing";
  }

  if (
    manifest.weight === undefined ||
    Number.isNaN(manifest.weight) ||
    manifest.weight <= 0
  ) {
    errors.weight = "Invalid";
  }

  if (manifest.unit !== "kg" && manifest.unit !== "lb") {
    errors.unit = "Invalid";
  }

  if (typeof manifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  }

  return errors;
}

function checkManifest() {

  const manifest = {
    containerId: document.getElementById("containerId").value,
    destination: document.getElementById("destination").value,
    weight: Number(document.getElementById("weight").value),
    unit: document.getElementById("unit").value,
    hazmat: document.getElementById("hazmat").value === "true"
  };

  const errors = validateManifest(manifest);
  const output = document.getElementById("output");

  if (Object.keys(errors).length === 0) {

    const normalized = normalizeUnits(manifest);

    output.innerHTML = `
      <p style="color:lightgreen;">Validation success: ${manifest.containerId}</p>
      <p>Total weight: ${normalized.weight} kg</p>
    `;

  } else {

    output.innerHTML = `
      <p style="color:red;">Validation error: ${manifest.containerId}</p>
      <pre>${JSON.stringify(errors, null, 2)}</pre>
    `;
  }
}
