// Load the skills list from student.json
fetch("student.json")
  .then(response => response.json())
  .then(data => {
    const list = document.getElementById("skill-list");
    list.innerHTML = "";
    data.skills.forEach(skill => {
      const item = document.createElement("li");
      item.textContent = skill;
      list.appendChild(item);
    });
  })
  .catch(() => console.log("Open with a server or GitHub Pages to load student.json"));
