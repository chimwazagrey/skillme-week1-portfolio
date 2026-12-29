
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

// Week 2: Hamburger menu

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function() {
    mainNav.classList.toggle("open");
});

// Week 3: Fetch GitHub repositories

async function loadRepos() {
    const repoContainer = document.getElementById("repoContainer");
    const repoStatus = document.getElementById("repoStatus");

    try {
        repoStatus.textContent = "Loading repositories...";

        const response = await fetch(
            "https://api.github.com/users/chimwazagrey/repos?per_page=100"
        );

        if (!response.ok) {
            throw new Error("Could not load GitHub repositories.");
        }

        const repos = await response.json();

        repoContainer.innerHTML = "";

        if (repos.length === 0) {
            repoStatus.textContent = "No public repositories found.";
            return;
        }

        repos.forEach(function(repo) {
            const repoCard = document.createElement("div");

            repoCard.classList.add("repo-card");

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description provided.";

            const language = document.createElement("p");
            language.textContent =
                "Language: " + (repo.language || "Not specified");

            const stars = document.createElement("p");
            stars.textContent = "Stars: " + repo.stargazers_count;

            const link = document.createElement("a");
            link.textContent = "View Repository";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            repoCard.appendChild(title);
            repoCard.appendChild(description);
            repoCard.appendChild(language);
            repoCard.appendChild(stars);
            repoCard.appendChild(link);

            repoContainer.appendChild(repoCard);
        });

        repoStatus.textContent =
            "Showing " + repos.length + " public repositories.";

    } catch (error) {
        repoStatus.textContent =
            "Error loading repositories. Please try again later.";

        console.error(error);
    }
}

loadRepos();

// Week 3: Dark mode

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "Switch to Light Mode";
}

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "Switch to Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "Switch to Dark Mode";
    }
});
