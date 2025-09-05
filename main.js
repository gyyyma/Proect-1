import { v4 as uuidv4 } from 'uuid';

let posts = [];

export class User {
  constructor(username) {
    this.id = uuidv4();
    this.username = username;
    this.posts = [];
  }
  createPost(content) {
    const post = new Post(this.username, content);
    posts.push(post);
    this.posts.push(post.id);
  }
  deletePost(postId) {
    posts = posts.filter((p) => p.id !== postId);
    this.posts = this.posts.filter((id) => id !== postId);
  }
}

export class Post {
  constructor(username, content) {
    this.id = uuidv4();
    this.username = username;
    this.content = content;
    this.timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  }
}

// Example usage: create some posts
const user1 = new User('User1');
const user2 = new User('User2');

user1.createPost('Hello, this is a message like in Telegram.');
user2.createPost('Hi! Nice to see you here.');
user1.createPost("Yes, let's chat!");

// Function to render posts dynamically
function renderPosts() {
  const container = document.querySelector('.chat-container');
  container.innerHTML = '';
  posts.forEach((post) => {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    if (post.username === user1.username) {
      messageDiv.classList.add('left');
    } else {
      messageDiv.classList.add('right');
    }

    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('avatar');
    const avatarImg = document.createElement('img');
    avatarImg.src = post.username === user1.username ? './images/avatar1.png' : './images/avatar2.png';
    avatarImg.alt = post.username;
    avatarDiv.appendChild(avatarImg);

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');

    const usernameDiv = document.createElement('div');
    usernameDiv.classList.add('username');
    usernameDiv.textContent = post.username;

    const timestampDiv = document.createElement('div');
    timestampDiv.classList.add('timestamp');
    timestampDiv.textContent = post.timestamp;

    const textDiv = document.createElement('div');
    textDiv.classList.add('text');
    textDiv.textContent = post.content;

    contentDiv.appendChild(usernameDiv);
    contentDiv.appendChild(timestampDiv);
    contentDiv.appendChild(textDiv);

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);

    container.appendChild(messageDiv);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderPosts();
});


