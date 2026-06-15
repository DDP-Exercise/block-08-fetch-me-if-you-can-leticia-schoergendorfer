"use strict";

/*******************************************************
 *  Posts
 *
 *  See: https://jsonplaceholder.typicode.com/posts
 *
 *  Your posts should have:
 *      -id
 *      -title
 *      -body
 *
 *  You can skip the userId, your users know their posts (see class.user.js)
 *
 *  posts should also have comments[] (see main.js).
 *
 *  When printing a post, don't forget to make a button that
 *  loads the comments for the post. Once they are loaded, print them.
 *  *******************************************************/

export default class Post {
    constructor(id, title, body) {
        this.id = id;
        this.title = title;
        this.body = body;
        this.comments = [];
    }

    setComments(comments) {
        this.comments = comments;
    }

    print() {
        return `
            <article class="post-card" data-post-id="${this.id}">
                <h3>${this.title}</h3>
                <p>${this.body}</p>
                <button class="load-comments-btn" data-post-id="${this.id}">Kommentare laden</button>
                <div class="comments" id="comments-${this.id}"></div>
            </article>
        `;
    }

    printComments() {
        let html = "<h4>Kommentare</h4>";

        for (let comment of this.comments) {
            html += `
                <div class="comment">
                    <strong>${comment.name}</strong>
                    <p>${comment.body}</p>
                    <a href="mailto:${comment.email}">${comment.email}</a>
                </div>
            `;
        }

        return html;
    }
}
