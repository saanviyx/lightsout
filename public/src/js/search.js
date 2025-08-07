// Function to search for a user
async function searchUser() {
    const searchInput = document.getElementById('searchInput').value.trim();
    if(!searchInput) {
        showMessage("Enter username to search");
    }
    try {
        const response = await fetch(`/searchUser/${searchInput}`);
        if (!response.ok) {
            throw new Error('User not found');
        }
        const userData = await response.json();
        const userInfo = document.getElementById('userInfo');
        userInfo.innerHTML = `
            <h2>@${userData.username}  |  Followers: ${userData.followers}  |  Following: ${userData.following}</h2>
            <button id="followBtn" onclick="followUser('${userData.username}')">Follow</button>
        `;

        // Display user's posts
        // displayUserPosts(searchInput);
        displayUserProfile(userData);
    } 
    catch (error) {
        console.error('Error searching user:', error);
    }
}

function displayUserProfile(userData) {
    const searchResultDiv = document.getElementById('searchResult');
    searchResultDiv.innerHTML = ''; // Clear previous search results

    const userDiv = document.createElement('div');
    userDiv.classList.add('user-container');

    const profileImage = document.createElement('img');
    profileImage.src = 'src/images/user_icon2.jpg'; // Replace with actual image path
    profileImage.alt = 'Profile Image';
    profileImage.id = 'followUserIcon'; // Set id for the image

    const viewUserButton = document.createElement('button');
    viewUserButton.classList.add('user-button');
    viewUserButton.textContent = userData.username;
    viewUserButton.style.backgroundColor = 'white'; // Example background color
    viewUserButton.style.color = 'black'; 
    viewUserButton.style.textAlign = 'center';
    viewUserButton.style.height = '2rem';
    viewUserButton.onclick = () => displayUserPosts(userData.username);
    const lineBreak = document.createElement('br');

    userDiv.appendChild(profileImage);
    userDiv.appendChild(lineBreak);
    userDiv.appendChild(viewUserButton);
    searchResultDiv.appendChild(userDiv);
}

// Function to follow a user
async function followUser(username) {
    let username2 = sessionStorage.getItem('loggedInUsername');
    try {
        const response = await fetch('/followUser', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, username2 })
        });
        if (!response.ok) {
            throw new Error('Error following user');
        }
        showMessage(`@${username} followed successfully!`);
        saveNotification(username);
        let followingCountElement = document.getElementById('followingCount');
        let followingCountValue = parseInt(followingCountElement.textContent); // Convert the string to a number using parseInt
        let incrementedValue = followingCountValue + 1;
        followingCountElement.textContent = incrementedValue;
    } 
    catch (error) {
        console.error('Error following user:', error);
    }

    const notificationData = {
        currentUser: 'M00911275',
        sentUser: 'scuderiaFerrari',
        content: '@M00911275 has started following @scuderiaFerrari.',
      };  
}

// Function to display user's posts
async function displayUserPosts(username) {
    try {
        const response = await fetch(`/getUserPosts/${username}`);
        if (!response.ok) {
            throw new Error('Error fetching posts');
        }
        const userPosts = await response.json();
        const postsContainer = document.getElementById('userPosts');
        closeModal('searchModal');
        showUserPosts();

        if (userPosts.length > 0) {
            userPosts.forEach(post => {
                const postContainer = document.createElement('div');
                postContainer.className = 'feed-container';

                const postItem = document.createElement('div');
                postItem.className = 'feed-item';

                // Post image
                const postImage = document.createElement('img');
                postImage.src = post.imagePath;
                postImage.alt = 'Post Image';

                // Buttons
                const likeButton = document.createElement('button');
                likeButton.className = 'icon-button';
                //likeButton.onclick = likePost;
                likeButton.innerHTML = '<img src="src/images/heart_icon.png" alt="Like" style="width: 30px; height: 30px;">';

                const commentButton = document.createElement('button');
                commentButton.className = 'icon-button';
                //commentButton.onclick = commentPost;
                commentButton.innerHTML = '<img src="src/images/comment_icon.png" alt="Comment" style="width: 25px; height: 25px;">';

                const shareButton = document.createElement('button');
                shareButton.className = 'icon-button';
                //shareButton.onclick = sharePost;
                shareButton.innerHTML = '<img src="src/images/share_icon.png" alt="Share" style="width: 25px; height: 25px;">';

                // Username and caption
                const usernameElement = document.createElement('h4');
                usernameElement.textContent = post.username;

                const captionElement = document.createElement('p');
                captionElement.textContent = post.caption;

                // Append elements
                postItem.appendChild(postImage);
                postItem.appendChild(likeButton);
                postItem.appendChild(commentButton);
                postItem.appendChild(shareButton);
                postItem.appendChild(usernameElement);
                postItem.appendChild(captionElement);

                postContainer.appendChild(postItem);
                postsContainer.appendChild(postContainer);
            });
        } else {
            showMessage("No posts found for this user");
        }
    } 
    catch (error) {
        console.error('Error fetching user posts:', error);
    }
}

async function saveNotification(username) {
    const curUser = sessionStorage.getItem('loggedInUsername');
    const notificationData = {
        currentUser: curUser,
        sentUser: username,
        content: `@${curUser} has started following @${username}.`,
      };
    try {
        const response = await fetch('/saveNotification', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(notificationData),
        });
      
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
      
        const data = await response.json();
        console.log('Notification saved:', data);
        // Handle success, update UI, etc.
      } catch (error) {
        console.error('Error saving notification:', error);
        // Handle error, show error message to user, etc.
      }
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

function showUserPosts() {
    // Hide the main feed
    document.getElementById('posts').style.display = 'none';
    // Show the selected user's posts (replace 'selectedUserPosts' with the ID or class of the container)
    document.getElementById('selectedUserPosts').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}