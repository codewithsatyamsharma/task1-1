const initialData = [
    { name: "TechNova", title: "Website Redesign", budget: 1200, status: "Active" },
    { name: "Urban Eats", title: "Food Delivery UI", budget: 850, status: "Completed" },
    { name: "FlowState", title: "SaaS Dashboard", budget: 2500, status: "Active" },
    { name: "Green Roots", title: "E-commerce SEO", budget: 500, status: "Pending" },
    { name: "Apex Gym", title: "Landing Page", budget: 600, status: "Completed" },
    { name: "Skyline Real Estate", title: "Property Portal", budget: 3200, status: "Active" },
    { name: "Pixel Portfolios", title: "Video Editing", budget: 300, status: "Active" },
    { name: "Data Dash", title: "Analytics Plugin", budget: 1500, status: "Completed" },
    { name: "Bloom Florals", title: "Shopify Setup", budget: 950, status: "Pending" },
    { name: "Swift Logistics", title: "Mobile App Wireframe", budget: 1800, status: "Active" }
];

let projects = JSON.parse(localStorage.getItem('myProjects')) || initialData;

function renderProjects(data = projects) {
    const grid = document.getElementById('project-grid');
    const totalRevenueElement = document.getElementById('total-revenue');
    
    grid.innerHTML = '';
    let total = 0;

    data.forEach((p, index) => {
        total += parseInt(p.budget);
        grid.innerHTML += `
            <div class="card">
                <span class="status-badge ${p.status}">${p.status}</span>
                <h3>${p.title}</h3>
                <p><strong>Client:</strong> ${p.name}</p>
                <p><strong>Budget:</strong> $${p.budget}</p>
                <div class="card-actions">
                    <button onclick="editProject(${index})">Edit</button>
                    <button onclick="deleteProject(${index})" style="color:red">Delete</button>
                </div>
            </div>
        `;
    });

    totalRevenueElement.innerText = `$${total}`;
    localStorage.setItem('myProjects', JSON.stringify(projects));
}

document.getElementById('project-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const index = document.getElementById('edit-index').value;
    const newProject = {
        name: document.getElementById('client-name').value,
        title: document.getElementById('project-title').value,
        budget: document.getElementById('budget').value,
        status: document.getElementById('status').value
    };

    if (index === "") {
        projects.push(newProject);
    } else {
        projects[index] = newProject;
    }
    
    toggleModal();
    renderProjects();
});

function deleteProject(index) {
    projects.splice(index, 1);
    renderProjects();
}

function editProject(index) {
    const p = projects[index];
    
    document.getElementById('edit-index').value = index;
    document.getElementById('client-name').value = p.name;
    document.getElementById('project-title').value = p.title;
    document.getElementById('budget').value = p.budget;
    document.getElementById('status').value = p.status;
    
    toggleModal();
}

function toggleModal() {
    const modal = document.getElementById('modal');
    const form = document.getElementById('project-form');
    
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
    
    if (modal.style.display === 'none') {
        form.reset();
        document.getElementById('edit-index').value = "";
    }
}

function filterProjects(status) {
    if (status === 'all') {
        renderProjects(projects);
    } else {
        const filtered = projects.filter(p => p.status === status);
        renderProjects(filtered);
    }
}

renderProjects();