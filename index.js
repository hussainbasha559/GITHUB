document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("username");
    const button = document.getElementById("mainsearch");
    const result = document.getElementById("result");

    button.addEventListener("click", async function () {
        const username = input.value.trim();

        if (username === "") {
            alert("Username should not be empty");
            return;
        }

        
        const regex = /^[a-zA-Z0-9-]+$/;
        if (!regex.test(username)) {
            alert("Invalid GitHub username");
            return;
        }

        result.innerHTML = "<p>Fetching profile...</p>";

        try {
            const response = await fetch(`https://api.github.com/users/${username}`);

            if (!response.ok) {
                throw new Error("User not found");
            }

            const data = await response.json();

            result.innerHTML = `
                <h3>${data.login}'s GitHub Profile</h3>
                <p><strong>Public Repos:</strong> ${data.public_repos}</p>
                <p><strong>Followers:</strong> ${data.followers}</p>
                <p><strong>Following:</strong> ${data.following}</p>
                <p><strong>Bio:</strong> ${data.bio || "No bio"}</p>
                <p><a href="${data.html_url}" target="_blank">Visit GitHub Profile</a></p>
            `;
        } catch (err) {
            result.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
        }
    });
});
