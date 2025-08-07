async function loadTeamUpdates() {
    const modal = document.getElementById('teamUpdatesModal');
    const updateList = document.getElementById('updateList');
    const updateContainer = document.getElementById('updateContainer');

    const response = await fetch('/getTeamUpdate');
    if (!response.ok) {
        throw new Error('Failed to fetch team update');
    }
    const teamUpdates = await response.json();

    // Clear previous updates
    updateContainer.innerHTML = '';

    // Display each team update
    teamUpdates.forEach(update => {
        const updateDiv = document.createElement('div');
        updateDiv.classList.add('update');

        const teamNameHeading = document.createElement('h2');
        teamNameHeading.textContent = update.team_name;

        const updateContent = document.createElement('h3');
        updateContent.textContent = update.update;

        updateDiv.appendChild(teamNameHeading);
        updateDiv.appendChild(updateContent);
        updateContainer.appendChild(updateDiv);
    });

    modal.style.display = 'block';
}