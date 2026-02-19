const jobInput = document.getElementById("jobInput");
const searchBtn = document.getElementById("searchBtn");
const jobsContainer = document.getElementById("jobs");

searchBtn.addEventListener("click", searchJobs);

async function searchJobs() {
    const query = jobInput.value.trim();

    if (!query) {
        alert("Enter job name");
        return;
    }

    jobsContainer.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch(
            "https://remotive.com/api/remote-jobs?search=" + encodeURIComponent(query)
        );

        const data = await response.json();

        if (!data.jobs || data.jobs.length === 0) {
            jobsContainer.innerHTML = "<p>No jobs found</p>";
            return;
        }

        jobsContainer.innerHTML = "";

        data.jobs.slice(0, 10).forEach(job => {
            const div = document.createElement("div");
            div.classList.add("job-card");

            div.innerHTML = `
                <h3>${job.title}</h3>
                <p><b>Company:</b> ${job.company_name}</p>
                <p><b>Location:</b> ${job.candidate_required_location}</p>
                <p><b>Salary:</b> ${job.salary || "Not mentioned"}</p>
                <a href="${job.url}" target="_blank">Apply</a>
            `;

            jobsContainer.appendChild(div);
        });

    } catch (error) {
        console.log(error);
        jobsContainer.innerHTML = "<p style='color:red;'>Error fetching data</p>";
    }
}
