// Function to open modal by setting its display style to block
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}
  
// Function to close modal by setting its display style to none
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function openLoginModal() {
    document.getElementById("registerForm").querySelector(".close");
    document.getElementById('registerModal').style.display = 'none';
    document.getElementById('loginModal').style.display = 'block';
    document.getElementById('registerForm').addEventListener('submit', function(event) {
        event.preventDefault();
    });
    return false;
}

function openRegisterModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('registerModal').style.display = 'block';
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault();
    });

    return false;
}

function showMessage(message) {
    const messageContainer = document.getElementById('messageContainer');

    // Set the message content
    messageContainer.innerHTML = message;

    // Show the message container and overlay
    messageContainer.style.display = 'block';

    // Close the message after 3 seconds (adjust as needed)
    setTimeout(() => {
        hideMessage();
    }, 2000);
}

function hideMessage() {
    const messageContainer = document.getElementById('messageContainer');

    // Hide the message container and overlay
    messageContainer.style.display = 'none';
}

function toggleSectionVisibility(section) {
    var section = document.getElementById(`${section}`);
    if (section.style.display === 'none') {
        section.style.display = 'block'; // Show the section
    }
}