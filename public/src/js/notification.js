async function loadNotifications() {
    const modal = document.getElementById('notificationsModal');
    const notificationContainer = document.getElementById('notificationContainer');

    const response = await fetch('/getNotifications');
    if (!response.ok) {
        throw new Error('Failed to fetch notifications');
    }
    const notification = await response.json();

    // Clear previous updates
    notificationContainer.innerHTML = '';

    // Display each team update
    notification.forEach(notif => {
        const notifDiv = document.createElement('div');
        notifDiv.classList.add('notification');

        const notification = document.createElement('h4');
        notification.textContent = notif.content;

        notifDiv.appendChild(notification);
        notificationContainer.appendChild(notifDiv);
    });

    modal.style.display = 'block';
}