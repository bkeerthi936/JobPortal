// Search Jobs Function
function searchJobs() {
    let inputs = document.querySelectorAll(".search-box input");

    let keyword = inputs[0].value.toLowerCase();
    let location = inputs[1].value.toLowerCase();

    let jobCards = document.querySelectorAll(".job-card");

    jobCards.forEach(function(card) {
        let details = card.innerText.toLowerCase();

        if (details.includes(keyword) && details.includes(location)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Check whether the search button exists
let searchButton = document.querySelector(".search-box button");

if (searchButton) {
    searchButton.addEventListener("click", searchJobs);
}
// Registration Functionality
let registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("regEmail").value;
        let phone = document.getElementById("phone").value;
        let password = document.getElementById("regPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        let role = document.getElementById("regRole").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let user = {
            name: name,
            email: email,
            phone: phone,
            password: password,
            role: role
        };

        localStorage.setItem("jobConnectUser", JSON.stringify(user));

        alert("Registration successful! Please login.");

        window.location.href = "login.html";
    });
}
// Login Functionality
let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let role = document.getElementById("role").value;

        let savedUser = JSON.parse(
            localStorage.getItem("jobConnectUser")
        );

        if (!savedUser) {
            alert("Please register first!");
            return;
        }

        if (
            email === savedUser.email &&
            password === savedUser.password &&
            role === savedUser.role
        ) {
            alert("Login successful! Welcome " + savedUser.name);
            window.location.href = "index.html";
        } else {
            alert("Invalid email, password, or account type!");
        }
    });
}
// Job Posting Functionality
let jobForm = document.getElementById("jobForm");

if (jobForm) {
    jobForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let job = {
            title: document.getElementById("jobTitle").value,
            company: document.getElementById("company").value,
            description: document.getElementById("description").value,
            requirements: document.getElementById("requirements").value,
            location: document.getElementById("jobLocation").value,
            type: document.getElementById("jobType").value,
            deadline: document.getElementById("deadline").value
        };

        let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

        jobs.push(job);

        localStorage.setItem("jobs", JSON.stringify(jobs));

        alert("Job posted successfully!");

        jobForm.reset();
    });
}
// Display Posted Jobs
let jobListings = document.getElementById("jobListings");

if (jobListings) {
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    if (jobs.length === 0) {
        jobListings.innerHTML = "<p>No jobs available yet.</p>";
    } else {
        jobListings.innerHTML = "";

        jobs.forEach(function(job, index) {
            let card = document.createElement("div");
            card.className = "job-card";

            card.innerHTML = `
                <h3>${job.title}</h3>
                <p><strong>Company:</strong> ${job.company}</p>
                <p><strong>Description:</strong> ${job.description}</p>
                <p><strong>Requirements:</strong> ${job.requirements}</p>
                <p><strong>Location:</strong> ${job.location}</p>
                <p><strong>Job Type:</strong> ${job.type}</p>
                <p><strong>Deadline:</strong> ${job.deadline}</p>
                <button onclick="applyJob(${index})">Apply Now</button>
            `;

            jobListings.appendChild(card);
        });
    }
}
// Apply for a Job
function applyJob(index) {
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    let user = JSON.parse(localStorage.getItem("jobConnectUser"));

    if (!user) {
        alert("Please login before applying!");
        window.location.href = "login.html";
        return;
    }

    if (user.role !== "seeker") {
        alert("Only job seekers can apply!");
        return;
    }

    let application = {
        jobTitle: jobs[index].title,
        company: jobs[index].company,
        applicant: user.name,
        email: user.email,
        status: "Pending"
    };

    applications.push(application);

    localStorage.setItem("applications", JSON.stringify(applications));

    alert("Application submitted successfully!");
}
// Display My Applications
let myApplications = document.getElementById("myApplications");

if (myApplications) {
    let applications = JSON.parse(
        localStorage.getItem("applications")
    ) || [];

    let user = JSON.parse(
        localStorage.getItem("jobConnectUser")
    );

    myApplications.innerHTML = "";

    if (!user) {
        myApplications.innerHTML = "<p>Please login first.</p>";
    } else {
        let userApplications = applications.filter(
            app => app.email === user.email
        );

        if (userApplications.length === 0) {
            myApplications.innerHTML =
                "<p>You have not applied for any jobs yet.</p>";
        } else {
            userApplications.forEach(function(app) {
                let card = document.createElement("div");
                card.className = "job-card";

                card.innerHTML = `
                    <h3>${app.jobTitle}</h3>
                    <p><strong>Company:</strong> ${app.company}</p>
                    <p><strong>Applicant:</strong> ${app.applicant}</p>
                    <p><strong>Status:</strong> ${app.status}</p>
                `;

                myApplications.appendChild(card);
            });
        }
    }
}
// Display Applications for Employers
let employerApplications = document.getElementById("employerApplications");

if (employerApplications) {
    let applications = JSON.parse(
        localStorage.getItem("applications")
    ) || [];

    employerApplications.innerHTML = "";

    if (applications.length === 0) {
        employerApplications.innerHTML =
            "<p>No applications received yet.</p>";
    } else {
        applications.forEach(function(app, index) {
            let card = document.createElement("div");
            card.className = "job-card";

            card.innerHTML = `
                <h3>${app.jobTitle}</h3>
                <p><strong>Company:</strong> ${app.company}</p>
                <p><strong>Applicant:</strong> ${app.applicant}</p>
                <p><strong>Email:</strong> ${app.email}</p>
                <p><strong>Status:</strong> ${app.status}</p>

                <button onclick="updateApplicationStatus(${index}, 'Accepted')">
                    Accept
                </button>

                <button onclick="updateApplicationStatus(${index}, 'Rejected')">
                    Reject
                </button>
            `;

            employerApplications.appendChild(card);
        });
    }
}

// Update Application Status
function updateApplicationStatus(index, status) {
    let applications = JSON.parse(
        localStorage.getItem("applications")
    ) || [];

    applications[index].status = status;

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    alert("Application status updated!");

    location.reload();
}
// Display Jobs for Management
let manageJobs = document.getElementById("manageJobs");

if (manageJobs) {
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    manageJobs.innerHTML = "";

    if (jobs.length === 0) {
        manageJobs.innerHTML = "<p>No jobs posted yet.</p>";
    } else {
        jobs.forEach(function(job, index) {
            let card = document.createElement("div");
            card.className = "job-card";

            card.innerHTML = `
                <h3>${job.title}</h3>
                <p><strong>Company:</strong> ${job.company}</p>
                <p><strong>Location:</strong> ${job.location}</p>
                <p><strong>Status:</strong> ${job.status || "Open"}</p>

                <button onclick="editJob(${index})">Edit</button>

                <button onclick="deleteJob(${index})">Delete</button>

                <button onclick="markJobFilled(${index})">
                    Mark as Filled
                </button>
            `;

            manageJobs.appendChild(card);
        });
    }
}

// Delete Job
function deleteJob(index) {
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    if (confirm("Are you sure you want to delete this job?")) {
        jobs.splice(index, 1);
        localStorage.setItem("jobs", JSON.stringify(jobs));
        alert("Job deleted successfully!");
        location.reload();
    }
}

// Mark Job as Filled
function markJobFilled(index) {
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    jobs[index].status = "Filled";

    localStorage.setItem("jobs", JSON.stringify(jobs));

    alert("Job marked as filled!");
    location.reload();
}

// Edit Job
function editJob(index) {
    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    let newTitle = prompt("Enter new job title:", jobs[index].title);

    if (newTitle && newTitle.trim() !== "") {
        jobs[index].title = newTitle.trim();

        localStorage.setItem("jobs", JSON.stringify(jobs));

        alert("Job updated successfully!");
        location.reload();
    }
}
// Filter Jobs
function filterJobs() {
    let keyword = document.getElementById("jobSearch")
        .value.toLowerCase();

    let location = document.getElementById("locationSearch")
        .value.toLowerCase();

    let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

    let jobListings = document.getElementById("jobListings");

    jobListings.innerHTML = "";

    let filteredJobs = jobs.filter(function(job) {
        return (
            (job.title.toLowerCase().includes(keyword) ||
             job.company.toLowerCase().includes(keyword)) &&
            job.location.toLowerCase().includes(location)
        );
    });

    if (filteredJobs.length === 0) {
        jobListings.innerHTML = "<p>No matching jobs found.</p>";
        return;
    }

    filteredJobs.forEach(function(job) {
        let card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <p><strong>Job Type:</strong> ${job.type}</p>
            <p><strong>Status:</strong> ${job.status || "Open"}</p>
            <button onclick="applyJob(${jobs.indexOf(job)})">
                Apply Now
            </button>
        `;

        jobListings.appendChild(card);
    });
}
// Save User Profile
let profileForm = document.getElementById("profileForm");

if (profileForm) {
    let user = JSON.parse(localStorage.getItem("jobConnectUser"));

    if (user) {
        document.getElementById("profileName").value = user.name;
        document.getElementById("profileEmail").value = user.email;
        document.getElementById("profilePhone").value = user.phone;
    }

    profileForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let profile = {
            name: document.getElementById("profileName").value,
            email: document.getElementById("profileEmail").value,
            phone: document.getElementById("profilePhone").value,
            skills: document.getElementById("skills").value,
            experience: document.getElementById("experience").value,
            education: document.getElementById("education").value
        };

        localStorage.setItem("jobConnectProfile", JSON.stringify(profile));

        alert("Profile saved successfully!");
    });
}
// Contact Form Functionality
let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let contact = {
            name: document.getElementById("contactName").value,
            email: document.getElementById("contactEmail").value,
            subject: document.getElementById("contactSubject").value,
            message: document.getElementById("contactMessage").value
        };

        let messages = JSON.parse(
            localStorage.getItem("contactMessages")
        ) || [];

        messages.push(contact);

        localStorage.setItem(
            "contactMessages",
            JSON.stringify(messages)
        );

        alert("Your message has been submitted successfully!");

        contactForm.reset();
    });
}