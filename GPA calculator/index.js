function addRow() {
  const tablebody = document.querySelector("#gradeTable tbody");
  const newrow = document.createElement("tr");

  newrow.innerHTML = `
    <td><input type="text" placeholder="Enter code" /></td>
    <td><input type="number" placeholder="Units" /></td>
    <td><input type="number" oninput="detectGrade(this)" placeholder="0 - 100" /></td>
    <td class="grade">—</td>
    <td><button class="remove-btn" onclick="removeRow(this)">Remove</button></td>
  `;

  tablebody.appendChild(newrow);
}

function removeRow(button) {
  button.closest("tr").remove();
}

function detectDept(input) {
  const deptElem = document.querySelector('.dept');
  const matric = input.value.trim();

  if (/[^0-9]/.test(matric)) {
    alert('Matric number should only contain numbers!');
    input.value = '';
    deptElem.value = '—';
    return;
  }

  if (matric.length < 4) {
    deptElem.value = '—';
    return;
  }

  const deptCode = matric.slice(4, 6);
  const depmap = {
    "01": "Chemical Engineering",
    "02": "Civil Engineering",
    "03": "Electrical Engineering",
    "04": "Mechanical Engineering",
    "05": "Biomedical Engineering",
    "06": "Metallurgical & Materials Engineering",
    "07": "Systems Engineering",
    "08": "Computer Engineering",
    "09": "Petroleum Engineering",
    "10": "Surveying & Geoinformatics"
  };

  deptElem.value = depmap[deptCode] || 'Unknown Department';
}

function detectGrade(input) {
  const row = input.parentElement.parentElement;
  const gradeCell = row.querySelector(".grade");

  const score = parseFloat(input.value);

  if (isNaN(score)) {
    alert("Score should be a number");
    gradeCell.textContent = "—";
    return;
  }

  if (score > 100 || score < 0) {
    alert("Score must be between 0 and 100");
    input.value = "";
    gradeCell.textContent = "—";
    return;
  }

  if (score >= 70) gradeCell.textContent = "A";
  else if (score >= 60) gradeCell.textContent = "B";
  else if (score >= 50) gradeCell.textContent = "C";
  else if (score >= 45) gradeCell.textContent = "D";
  else if (score >= 40) gradeCell.textContent = "E";
  else gradeCell.textContent = "F";
}

function calculateGPA() {
  const rows = document.querySelectorAll("#gradeTable tbody tr");
  let totalPoints = 0;
  let totalUnits = 0;

  const gradeToPoint = {
    A: 5, B: 4, C: 3, D: 2, E: 1, F: 0
  };

  rows.forEach(row => {
    const grade = row.querySelector(".grade").textContent;
    const units = parseFloat(row.querySelector("td:nth-child(2) input").value);





    if (gradeToPoint[grade] !== undefined && !isNaN(units)) {
      totalPoints += gradeToPoint[grade] * units;
      totalUnits += units;
    }
  });

  const gpa = totalUnits > 0 ? (totalPoints / totalUnits).toFixed(2) : "—";
  document.getElementById("gpaValue").textContent = gpa;
}
