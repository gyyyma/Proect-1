import { User, Post } from '../main.js';

describe('User', () => {
  test('should create a user with id and username', () => {
    const user = new User('TestUser');
    expect(user.username).toBe('TestUser');
    expect(user.id).toBeDefined();
    expect(user.posts).toEqual([]);
  });

  test('should create a post', () => {
    const user = new User('TestUser');
    user.createPost('Test content');
    expect(user.posts.length).toBe(1);
    expect(user.posts[0]).toBeDefined();
  });

  test('should delete a post', () => {
    const user = new User('TestUser');
    user.createPost('Test content');
    const postId = user.posts[0];
    user.deletePost(postId);
    expect(user.posts.length).toBe(0);
  });
});

describe('Post', () => {
  test('should create a post with properties', () => {
    const post = new Post('TestUser', 'Test content');
    expect(post.username).toBe('TestUser');
    expect(post.content).toBe('Test content');
    expect(post.id).toBeDefined();
    expect(post.timestamp).toBeDefined();
  });
});
