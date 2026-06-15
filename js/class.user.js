"use strict";

/*******************************************************
 *  Users
 *
 *  See: https://jsonplaceholder.typicode.com/users
 *
 *  Your users should have:
 *      -id
 *      -name
 *      -username
 *      -email
 *      -website
 *
 *  You can skip address, phone and company.
 *
 *  users should also have posts[] (see main.js).
 *
 *  When printing a user, don't forget to make
 *      - href="mailto:.." for the email and
 *      - href=".." target="_blank" for the website.
 *  *******************************************************/

export default class User {
    constructor(id, name, username, email, website) {
        this.id = id;
        this.name = name;
        this.username = username;
        this.email = email;
        this.website = website;
        this.posts = [];
    }

    addPost(post) {
        this.posts.push(post);
    }

    print() {
        return `
            <article class="user-card" data-user-id="${this.id}">
                <div class="user-head">
                    <div>
                        <h2>${this.name}</h2>
                        <p>@${this.username}</p>
                    </div>
                    <button class="show-posts-btn" data-user-id="${this.id}">Posts anzeigen</button>
                </div>

                <p>
                    E-Mail:
                    <a href="mailto:${this.email}">${this.email}</a>
                </p>
                <p>
                    Website:
                    <a href="https://${this.website}" target="_blank">${this.website}</a>
                </p>

                <div class="posts hidden" id="posts-${this.id}"></div>
            </article>
        `;
    }
}
