const showResultsBtn = document.getElementById("showResultsBtn");
const resultContainer = document.getElementById("resultContainer");
const resultHeading = document.querySelector(".result-heading");

showResultsBtn.addEventListener("click", () => {
  const studentNames = document.getElementsByClassName("student-name");
  const rows = document.getElementsByTagName("tr");
  const markCells = document.querySelectorAll(".student-marks");

  let totalMarks = 0;
  let highestMarks = -Infinity;

  markCells.forEach((cell) => {
    const score = Number(cell.textContent);
    totalMarks += score;
    if (score > highestMarks) highestMarks = score;
  });

  const totalStudents = studentNames.length;
  const averageMarks = (totalMarks / totalStudents).toFixed(1);

  resultHeading.textContent = `Student Results (${rows.length - 1} Records Analyzed)`;

  resultContainer.innerHTML = `
    <div class="panel">
      <p><strong>Total Students:</strong> ${totalStudents}</p>
      <p><strong>Average Marks:</strong> ${averageMarks}</p>
      <p><strong>Highest Marks:</strong> ${highestMarks}</p>
    </div>
  `;
});