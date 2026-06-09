let developers = [];
let isCardView = true;

const output = document.getElementById("output");
const searchInput = document.getElementById("searchInput");
const devCount = document.getElementById("devCount");

// Load JSON
fetch("developers.json")
  .then(res => res.json())
  .then(data => {
    developers = data;
    renderDevelopers(developers);
  });

// Render function
function renderDevelopers(list) {
  output.innerHTML = "";

  devCount.textContent = list.length;

  if (isCardView) {
    list.forEach(dev => {
      output.innerHTML += `
        <div class="col-md-4 mb-3">
          <div class="card p-3">
            <img src="${dev.avatar}" width="60">
            <h5>${dev.name}</h5>
            <p>${dev.role}</p>
            <p>${dev.skills.join(", ")}</p>

            <button onclick="toggleHire(${dev.id})" class="btn btn-sm btn-warning">
              ${dev.availableForHire ? "Available" : "Not Available"}
            </button>
          </div>
        </div>
      `;
    });
  } else {
    let table = `
      <table class="table table-bordered">
        <tr>
          <th>Name</th><th>Role</th><th>Skills</th><th>Status</th>
        </tr>
    `;

    list.forEach(dev => {
      table += `
        <tr>
          <td>${dev.name}</td>
          <td>${dev.role}</td>
          <td>${dev.skills.join(", ")}</td>
          <td>
            <button onclick="toggleHire(${dev.id})" class="btn btn-sm btn-warning">
              ${dev.availableForHire ? "Available" : "Not Available"}
            </button>
          </td>
        </tr>
      `;
    });

    table += `</table>`;
    output.innerHTML = table;
  }
}

// Search
searchInput.addEventListener("input", e => {
  const value = e.target.value.toLowerCase();

  const filtered = developers.filter(d =>
    d.name.toLowerCase().includes(value) ||
    d.role.toLowerCase().includes(value) ||
    d.skills.join(" ").toLowerCase().includes(value)
  );

  renderDevelopers(filtered);
});

// Toggle view
document.getElementById("toggleView").addEventListener("click", () => {
  isCardView = !isCardView;
  renderDevelopers(developers);
});

// Toggle hire status
function toggleHire(id) {
  developers = developers.map(dev => {
    if (dev.id === id) {
      dev.availableForHire = !dev.availableForHire;
    }
    return dev;
  });

  renderDevelopers(developers);
}

// Add developer
document.getElementById("devForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const skills = document.getElementById("skills").value.split(",");

  const newDev = {
    id: Date.now(),
    name,
    role,
    skills,
    avatar: "https://placehold.co/100x100",
    availableForHire: true
  };

  developers.push(newDev);
  renderDevelopers(developers);

  e.target.reset();
});