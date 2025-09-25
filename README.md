# URL Shortener


A simple and efficient URL shortener web application built with **Node.js**, **Express**, **MongoDB**, and **EJS**. This project converts long URLs into short, easy-to-share links and tracks visit history (timestamps and click counts).


---


## Features


- **Shorten URLs**: Convert any valid long URL into a unique, short ID (using `shortid`).
- **Redirection**: Short URL redirects to the original destination automatically.
- **Visit History Tracking**: Records a timestamp for every visit to a short URL and maintains click counts.
- **Web Interface**: Clean UI powered by **EJS** showing all generated short URLs, their targets, and statistics.


---


## Tech Stack


- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Templating Engine:** EJS
- **Key Packages:** `shortid`, `mongoose`, `nodemon`


---
