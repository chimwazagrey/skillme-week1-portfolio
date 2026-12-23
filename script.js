
const projects = [
    {
        title: "Personal Developer Portfolio",
        description: "A professional website showcasing my background, technical skills and projects.",
        tags: ["HTML", "CSS"],
        link: "#"
    },
    {
        title: "Rapids Adventures",
        description: "A website presenting rafting adventures, activities and business information.",
        tags: ["HTML", "CSS"],
        link: "#"
    },
    {
        title: "Student Support Information Website",
        description: "A planned platform making university, education and employment information easier to access.",
        tags: ["JavaScript"],
        link: "#"
    }
];

function renderProjects() {
    const projectContainer = document.getElementById("projectContainer");

    projectContainer.innerHTML = "";

    projects.forEach(function(project) {
        const projectCard = document.createElement("div");

        projectCard.classList.add("project-card");

        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p>Technologies: ${project.tags.join(", ")}</p>
            <a href="${project.link}">View Project</a>
        `;

        projectContainer.appendChild(projectCard);
    });
}

renderProjects();

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const filter = button.getAttribute("data-filter");

        const filteredProjects = projects.filter(function(project) {

            if (filter === "all") {
                return true;
            }

            return project.tags.includes(filter);
        });

        renderFilteredProjects(filteredProjects);
    });
});

function renderFilteredProjects(filteredProjects) {
    const projectContainer = document.getElementById("projectContainer");

    projectContainer.innerHTML = "";

    filteredProjects.forEach(function(project) {
        const projectCard = document.createElement("div");

        projectCard.classList.add("project-card");

        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p>Technologies: ${project.tags.join(", ")}</p>
            <a href="${project.link}">View Project</a>
        `;

        projectContainer.appendChild(projectCard);
    });
}

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function() {
    mainNav.classList.toggle("open");
});