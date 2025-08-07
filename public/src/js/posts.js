// Function to handle form submission for uploading content
function uploadContent() {
    // Get form data
    let caption = document.getElementById('caption').value;
    if (!caption) {
        showMessage('Please add a caption');
    }
    // Single file upload
    let imageFile = document.getElementById('myFile').files;
    if (imageFile.length !== 1) {
        showMessage('Please select file to upload');
    }
    // Fetch username from sessionStorage
    let username = sessionStorage.getItem("loggedInUsername");
    // Check if username is available in sessionStorage
    if (!username) {
        showMessage('Username not found in session. Please log in.');
        return;
    }
    const formData = new FormData();
    formData.append('username', username);
    formData.append('caption', caption);
    formData.append('myFile', imageFile[0]);
    const uploadDir = 'src/images/';
    const imagePath = uploadDir + imageFile[0].name;
    // Send data to the server using fetch and FormData
    fetch('/M00911275/Upload', {
        method: 'POST', 
        body: formData,
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        // Handle response from server (e.g., show success message, update UI, etc.)
        console.log('Upload successful:', data);
        createPost(username, caption, imagePath);
    })
    .catch(error => console.error('Error uploading content:', error));
}

// Function to create a new post
function createPost(username, postCaption, postPath) {
    const feedContainer = document.querySelector('.feed-container');
    feedContainer.innerHTML = `<style="margin-top: 3%;">`;
    const feedItem = document.createElement('div');
    feedItem.classList.add('feed-item');

    const usernameElement = document.createElement('h3');
    usernameElement.textContent = `@${username}`;
    feedItem.appendChild(usernameElement);

    const imageElement = document.createElement('img');
    imageElement.src = postPath;
    imageElement.alt = 'Post Image';
    feedItem.appendChild(imageElement);
    // Add line break before buttons
    const lineBreak = document.createElement('br');
    feedItem.appendChild(lineBreak);
    // Button for liking post
    const likeButton = document.createElement('button');
    likeButton.classList.add('icon-button');
    likeButton.innerHTML = `<img src="src/images/heart_icon.png" alt="Like" style="width: 30px; height: 30px;">`;
    //likeButton.addEventListener('click', likePost);
    feedItem.appendChild(likeButton);

    // Button for commenting post
    const commentButton = document.createElement('button');
    commentButton.classList.add('icon-button');
    commentButton.innerHTML = `<img src="src/images/comment_icon.png" alt="Comment" style="width: 25px; height: 25px;">`;
    //commentButton.addEventListener('click', commentPost);
    feedItem.appendChild(commentButton);

    // Button for sharing post
    const shareButton = document.createElement('button');
    shareButton.classList.add('icon-button');
    shareButton.innerHTML = `<img src="src/images/share_icon.png" alt="Share" style="width: 25px; height: 25px;">`;
    //shareButton.addEventListener('click', sharePost);
    feedItem.appendChild(shareButton);

    const posterName = document.createElement('h4');
    posterName.textContent = `${username}`; // Assuming fixed name for demo
    feedItem.appendChild(posterName);

    const caption = document.createElement('p');
    caption.textContent = postCaption;
    feedItem.appendChild(caption);

    feedContainer.appendChild(feedItem);
    let postsCountElement = document.getElementById('postsCount');
    console.log(postsCountElement);
    let postsCountValue = parseInt(postsCountElement.textContent); // Convert the string to a number using parseInt
    console.log(postsCountValue);
    let incrementedValue = postsCountValue + 1;
    postsCountElement.textContent = incrementedValue;
}

// Function to go back to the main feed
function showMainFeed() {
    // Hide the selected user's posts
    document.getElementById('selectedUserPosts').style.display = 'none';
    // Show the main feed
    document.getElementById('posts').style.display = 'block';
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