const btn = document.getElementById("showDetailsBtn");
const container = document.getElementById("studentDetails");

btn.addEventListener("click", () => {
  container.innerHTML = `
    <div class="panel">
      <h2>Student Details</h2>
      <p><strong>Name:</strong> Rahul Sharma</p>
      <p><strong>Course:</strong> MERN Stack</p>
      <p><strong>Duration:</strong> 6 Months</p>
    </div>
  `;
});