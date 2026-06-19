const form = document.getElementById("jobForm");
const table = document.getElementById("jobTable");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input");

    const title = inputs[0].value;
    const company = inputs[1].value;
    const location = inputs[2].value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${company}</td>
        <td>${title}</td>
        <td>${location}</td>
        <td>Applied</td>
    `;

    table.appendChild(row);

    form.reset();
});