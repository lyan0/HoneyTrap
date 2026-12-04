</br></br>
# HoneyTrap
A simple honeypot project to detect and monitor attackers in real time.
</br></br></br>
## About
HoneyTrap simulates an admin login page and monitors login attempts. It uses Node.js to collect login information, such as usernames, IP addresses, and timestamps, and displays them on a monitoring dashboard in real time.
</br></br>
## Screenshots

### Login Page


![Login Screenshot](login.png)

</br>

### Monitor Dashboard

![Monitor Dashboard](monitor.png)

</br>

## Features

- Simulated admin login page.
- Login attempt monitoring.
- IP address tracking.
- Login timestamp recording.
- Real-time updates using SSE.
- Total attempts counter.
- Display of previous attempts.
</br>

## Technologies

- HTML
- CSS
- JavaScript
- Node.js
- HTTP Module
- Fetch API
- Server-Sent Events (SSE)
</br>

## Project Structure

```text
HoneyTrap/
  ├── server.js
  ├── login.html
  ├── monitor.html
  ├── README.md
  ├── .gitignore
  ├── login.png
  └── monitor.png
```

</br>

## How to Run

#### 1. Install "Node.js" (https://nodejs.org/).
#### 2. Clone the repository:
```bash
git clone https://github.com/lyan0/HoneyTrap.git
cd HoneyTrap
node server.js
```
#### 3. Open these pages:

- Login: "http://localhost:3000/login.html"
- Monitor: "http://localhost:3000/monitor.html"
</br>

## Future Improvements

- Track unique IP addresses.
- Identify countries using IP geolocation.
- Analyze login times and activity.
- Add charts and statistics.
- Store records in a database.
</br></br>
## Note

This project is for educational purposes and authorized testing only. Use dummy credentials and never collect real passwords.
