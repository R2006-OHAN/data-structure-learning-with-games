
function convert() {
    const text = document.getElementById("matrix").value.trim();

    const matrix = text.split("\n").map(row =>
        row.trim().split(/\s+/).map(Number)
    );

    const columns = matrix[0]?.length || 0;

    if (!matrix.length || columns === 0 ||
        matrix.some(row => row.length !== columns ||
            row.some(value => !Number.isFinite(value)))) {
        alert("Enter a valid rectangular matrix.");
        return;
    }

    const triplet = [
        [matrix.length, columns,
            matrix.flat().filter(value => value !== 0).length]
    ];

    matrix.forEach((row, i) => {
        row.forEach((value, j) => {
            if (value !== 0) {
                triplet.push([i, j, value]);
            }
        });
    });

    function createTable(data, headings) {
        let html = "<table><tr>";

        headings.forEach(h => html += "<th>" + h + "</th>");
        html += "</tr>";

        data.forEach(row => {
            html += "<tr>";
            row.forEach(value => html += "<td>" + value + "</td>");
            html += "</tr>";
        });

        return html + "</table>";
    }

    document.getElementById("original").innerHTML =
        createTable(matrix, matrix[0].map((_, i) => "Column " + i));

    document.getElementById("result").innerHTML =
        createTable(triplet, ["Row", "Column", "Value"]);
}

convert();
