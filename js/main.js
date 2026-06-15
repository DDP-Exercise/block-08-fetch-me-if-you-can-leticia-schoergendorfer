"use strict";

/*******************************************************
 *    Asynchronotrigger - 100p
 *
 *    This is your last assignment. Finish this to proof that
 *    you are a grown up now, who doesn't need to be held by
 *    the hand.
 *
 *    Create a users-class. Fetch the users, create Instances.
 *    - https://jsonplaceholder.typicode.com/users
 *
 *    Create a posts-class. Fetch the posts. create Instances.
 *    Assign them to the users (see userId in the posts).
 *    - https://jsonplaceholder.typicode.com/posts
 *
 *    Print the shit. Beautifully:
 *    List the 10 users. On click, expand them with their posts.
 *    Each Post should also have a Button to "load comments".
 *    Yes, you are correct. This is the perfect usecase for
 *    event-delegation! You can get the comments to a post from either
 *    - https://jsonplaceholder.typicode.com/posts/1/comments
 *    or
 *    - https://jsonplaceholder.typicode.com/comments?postId=1
 *    where "1" stands for the posts ID of course.
 *
 *    I believe in...
 *    You - 2026-06-09
 *  *******************************************************/

import User from "./class.user.js";
import Post from "./class.post.js";

const app = document.querySelector("#app");
const users = [];
const posts = [];

async function startApp() {
    try {
        app.innerHTML = "<p>Lade User und Posts...</p>";

        const userData = await fetchData("https://jsonplaceholder.typicode.com/users");
        const postData = await fetchData("https://jsonplaceholder.typicode.com/posts");

        createUsers(userData);
        createPosts(postData);
        assignPostsToUsers(postData);
        printUsers();
    } catch (error) {
        app.innerHTML = `<p class="error">Beim Laden ist ein Fehler passiert: ${error.message}</p>`;
    }
}

async function fetchData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Fehler beim Laden von: " + url);
    }

    const data = await response.json();
    return data;
}

function createUsers(userData) {
    for (let user of userData) {
        const newUser = new User(
            user.id,
            user.name,
            user.username,
            user.email,
            user.website
        );

        users.push(newUser);
    }
}

function createPosts(postData) {
    for (let post of postData) {
        const newPost = new Post(
            post.id,
            post.title,
            post.body
        );

        posts.push(newPost);
    }
}

function assignPostsToUsers(postData) {
    for (let postDataItem of postData) {
        const user = users.find(user => user.id === postDataItem.userId);
        const post = posts.find(post => post.id === postDataItem.id);

        if (user && post) {
            user.addPost(post);
        }
    }
}

function printUsers() {
    let html = "";

    for (let user of users) {
        html += user.print();
    }

    app.innerHTML = html;
}

function printPosts(userId) {
    const user = users.find(user => user.id === userId);
    const postContainer = document.querySelector(`#posts-${userId}`);

    if (!user || !postContainer) {
        return;
    }

    if (!postContainer.classList.contains("hidden")) {
        postContainer.classList.add("hidden");
        postContainer.innerHTML = "";
        return;
    }

    let html = "";

    for (let post of user.posts) {
        html += post.print();
    }

    postContainer.innerHTML = html;
    postContainer.classList.remove("hidden");
}

async function loadComments(postId) {
    const post = posts.find(post => post.id === postId);
    const commentsContainer = document.querySelector(`#comments-${postId}`);

    if (!post || !commentsContainer) {
        return;
    }

    if (post.comments.length > 0) {
        commentsContainer.innerHTML = post.printComments();
        return;
    }

    try {
        commentsContainer.innerHTML = "<p>Lade Kommentare...</p>";

        const commentData = await fetchData(
            `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
        );

        post.setComments(commentData);
        commentsContainer.innerHTML = post.printComments();
    } catch (error) {
        commentsContainer.innerHTML = `<p class="error">Kommentare konnten nicht geladen werden: ${error.message}</p>`;
    }
}

app.addEventListener("click", function(event) {
    if (event.target.classList.contains("show-posts-btn")) {
        const userId = Number(event.target.dataset.userId);
        printPosts(userId);
    }

    if (event.target.classList.contains("load-comments-btn")) {
        const postId = Number(event.target.dataset.postId);
        loadComments(postId);
    }
});

startApp();
