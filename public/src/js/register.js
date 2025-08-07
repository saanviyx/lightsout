// Function to register a user
function register() {
    // Get form inputs
    const name = document.getElementById('name').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rePassword = document.getElementById('rePassword').value;
    const registerForm = document.getElementById('registerModal');
    var check = 0;
    if (registerUser(name, username, email, password, rePassword)) {
        check = 1;
    }
    registerForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        if (check == 1) {
            fetch('/M00911275/Register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name: name,
                    username: username,
                    email: email,
                    password: password,
                    posts: 0,
                    followers: 0,
                    following: 0 })
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then(data => {
                // Check the response from the server
                console.log(data);
                console.log(data.message);
                if (data.success==1) {
                    showMessage("Registration Successful");
                    toggleSectionVisibility();
                    displayHome();
                    sessionStorage.setItem("loggedInUsernamee", username);
                    updateUserDetails();
                    // Hide the registerForm
                    document.getElementById('registerModal').style.display = 'none';
                }
                else {
                    // Login Unsuccessful
                    showMessage("Registration Unsuccessful");
                }
            })
            .catch(error => {
                // Handle errors
                console.error('There was an error with the fetch operation:', error);
                showMessage("There was an error with the fetch operation. Please try again later.");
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

function registerUser(name, username, email, password,rePassword) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email !==null & !emailRegex.test(email)) {
        // Display an alert if the email is invalid
        showMessage('Invalid email address');
        return false;
    }
    else if (!name) {
        showMessage('Name not Entered');
        return false;
    }
    else if (!username) {
        showMessage('Username not Entered');
        return false;
    }
    else if (!email) {
        showMessage('Email not Entered');
        return false;
    }
    else if (!password) {
        showMessage('Password not Entered');
        return false;
    }
    else if (!rePassword) {
        showMessage('Password not Confirmed');
        return false;
    }
    // Validate password (assuming a minimum length of 6 characters)
    else if (password.length < 4) {
        // Display an alert if the password is too short
        showMessage('Password must be at least 4 characters long');
        return false;
    }
    // Check if the entered passwords match
    else if (name !== null & username !== null & email !== null & password !== null &
        rePassword !== null & password===rePassword) {
        // Construct user object
        const user = {
            name: name,
            username: username,
            email: email,
            password: password,
            posts: 0,
            followers: 0,
            following: 0
        };
        console.log(user);
        return true;
    }
    else if (password!==rePassword) {
        // Display an alert if passwords do not match
        showMessage('Passwords do not match');
        return false;
    }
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