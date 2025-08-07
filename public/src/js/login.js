function login() {
    // Get form inputs
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const loginForm = document.getElementById('loginModal');
    var check = 0;
    if (loginUser(username, password)) {
        check = 1;
    }
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        if (check == 1) {
            fetch('/M00911275/Login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({username: username, password: password })
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then(data => {
                // Check the response from the server
                if (data.success==-1) {
                    // Login Unsuccessful
                    showMessage("Invalid Username or Password");
                }
                else if (data.success==1) {
                    // Login successful
                    displayHome();
                    toggleSectionVisibility();
                    showMessage("Login Successful");
                    sessionStorage.setItem("loggedInUsername", data.username);
                    // Call the updateUserDetails function when the page loads or when needed
                    updateUserDetails();
                    // Update the displayed username and email immediately
                    let usernameElement = document.querySelector('#login-username');
                    let passwordElement = document.querySelector('#login-password');
                    if (data.username) {
                        usernameElement.textContent = data.username;
                    }
                    if (data.password) {
                        passwordElement.textContent = data.password;
                    }
                    // Hide the loginForm
                    document.getElementById('loginModal').style.display = 'none';
                }
            })
            .catch(error => {
                // Handle errors
                //console.error('There was an error with the fetch operation:', error);
                if (data.success!==1) {
                    showMessage("There was an error with the fetch operation. Please try again later.");
                }
            });
            // Close modal when clicking outside the modal
            window.onclick = function(event) {
                if (event.target.className === 'modal') {
                    // Close the modal if the click is outside the modal (optional)
                    event.target.style.display = 'none';
                }
            }
            return false
        }
    });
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

function toggleSectionVisibility() {
    const section1 = document.getElementById('featureNav');
    if (section1) {
        section1.style.visibility = 'visible';
    }

    const section2 = document.getElementById('posts');
    if (section2) {
        section2.style.visibility = 'visible';
        document.body.style.overflow = 'auto';
    }

    const section3 = document.getElementById('userSection');
    if (section3) {
        section3.style.visibility = 'visible';
    }

    const section4 = document.getElementById('userAccount');
    if (section4) {
        section4.style.visibility = 'visible';
    }

    const section5 = document.getElementById('calendar');
    if (section5) {
        section5.style.visibility = 'visible';
    }
}

function loginUser(username, password) {
    if (!username) {
        showMessage('Username is not entered');
        return false;
    }
    else if (!password) {
        showMessage('Password is not entered');
        return false;
    }
    else {
        return true;
    }
}

function logOut() {
    fetch('/M00911275/Logout', {
        method: 'GET'
    })
    .then(async response => {
        if (response.ok) {
            showMessage("Logout Successful");
            sessionStorage.clear();
            let delayres = await delay(1500);
            window.location.href = '/index.html';
        }
        return response.json();
    })
}

// Function to fetch user details from the server
async function fetchUserDetails(username) {
    try {
        const response = await fetch(`M00911275/Users/${username}`); // Assuming the endpoint is /user/:username
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const userData = await response.json();
        return userData;
    } catch (error) {
        console.error('Error fetching user details:', error);
    }
}

// Function to update the user details on the UI
async function updateUserDetails() {
    const usernameElement = document.getElementById('userName');
    const postsCountElement = document.getElementById('postsCount');
    const followersCountElement = document.getElementById('followersCount');
    const followingCountElement = document.getElementById('followingCount');

    let username = sessionStorage.getItem("loggedInUsername");

    const userData = await fetchUserDetails(username);

    if (userData) {
        usernameElement.textContent = userData.username;
        postsCountElement.textContent = userData.postsCount;
        followersCountElement.textContent = userData.followersCount;
        followingCountElement.textContent = userData.followingCount;
    }
}

// Function to display user posts under HomePosts container
async function displayHomePosts(usernames) {
    try {
        const response = await fetch(`/getHomeUserPosts/${usernames.join(',')}`);
        if (!response.ok) {
            throw new Error('Error fetching posts');
        }
        const posts = await response.json();
        
        const homePostsContainer = document.getElementById('HomePosts');

        if (posts.length > 0) {
            posts.forEach(post => {
                const postContainer = document.createElement('div');
                postContainer.className = 'feed-container';
                postContainer.innerHTML = '<style="margin-top: 3%;">';
                    
                const postItem = document.createElement('div');
                postItem.classList.add('feed-item');

                const usernameElement2 = document.createElement('h3');
                usernameElement2.textContent = `@${post.username}`;

                const postImage = document.createElement('img');
                postImage.src = post.imagePath; // Assuming imagePath is part of the post object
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
                captionElement.textContent = post.caption; // Assuming caption is part of the post object
                
                // Append elements
                postItem.appendChild(usernameElement2);
                postItem.appendChild(postImage);
                postItem.appendChild(likeButton);
                postItem.appendChild(commentButton);
                postItem.appendChild(shareButton);
                postItem.appendChild(usernameElement);
                postItem.appendChild(captionElement);

                postContainer.appendChild(postItem);
                homePostsContainer.appendChild(postContainer);
            });
        }
    }
    catch (error) {
        console.error('Error fetching user posts:', error);
    }
}

function displayHome() {
    const usernames = ["mercedesamgf1", "scuderiaFerrari", "rbRacing"];
    displayHomePosts(usernames);
}

const delay = (delayInms) => {
    return new Promise(resolve => setTimeout(resolve, delayInms));
  };