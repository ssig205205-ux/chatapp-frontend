Chatter — Real-Time Chat Application

Chatter is a React-based real-time messaging frontend built with React and Vite. It connects to an Express.js backend using REST APIs and Socket.IO.

The application supports user authentication, private conversations, group chats, friend searching, online status, user blocking, QR-based contact lookup, and profile management.

Features

- User registration and login
- JWT cookie-based authentication
- Private messaging
- Group conversations
- Friend search by email
- Create and manage groups
- Add group members
- Online user status
- Block and unblock users
- Pin frequently used chats and groups
- QR code generation and scanning
- Responsive chat interface
- Real-time message updates through Socket.IO

Tech Stack

Technology| Purpose
React 19| UI development
Vite| Development server and production build
React Router 7| Page routing
React Context API| Shared application state
Fetch API| Backend REST communication
Socket.IO Client| Real-time messaging and online status
Lucide React| Icons
Avvvatars React| Generated user avatars
Framer Motion| UI animation library
HTML5 QR Code| QR scanning
React QR Code| QR code generation
CSS| Application styling

Project Structure

chatapp-frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── FBody.jsx
│   │   ├── FHeader.jsx
│   │   ├── Gbody.jsx
│   │   ├── Gheader.jsx
│   │   ├── addBody.jsx
│   │   ├── addHeader.jsx
│   │   ├── chatBox.jsx
│   │   ├── chatHeader.jsx
│   │   ├── chatpageloading.jsx
│   │   ├── groupContainer.jsx
│   │   ├── header.jsx
│   │   ├── loading.jsx
│   │   ├── msgPart.jsx
│   │   ├── msgSender.jsx
│   │   ├── navBar.jsx
│   │   ├── roomContainer.jsx
│   │   └── RouteTracker.jsx
│   │
│   ├── contexts/
│   │   ├── authContext.jsx
│   │   ├── onlineContext.jsx
│   │   ├── routeContext.jsx
│   │   ├── qrContext.jsx
│   │   └── functionContext.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── ChatPages.jsx
│   ├── Singup&Login.jsx
│   ├── friendFinder.jsx
│   ├── groupMaker.jsx
│   ├── groupPage.jsx
│   ├── mainPage.jsx
│   ├── memberAdder.jsx
│   ├── profile.jsx
│   ├── qrPage.jsx
│   ├── qrScanner.jsx
│   ├── socket.js
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md

Application Architecture

The frontend uses a component-based structure and separates application state, page components, reusable UI components, and backend communication.

                   React Application
                          │
                 ┌────────┴────────┐
                 │                │
           React Router      Context API
                 │                │
          ┌──────┴──────┐    ┌────┴──────────┐
          │             │    │              │
      Auth Pages    Chat Pages  Auth State  Online State
          │             │
          └──────┬──────┘
                 │
          ┌──────┴───────┐
          │              │
       REST API      Socket.IO
          │              │
          └──────┬───────┘
                 │
          Express Backend
                 │
              MongoDB

The frontend handles rendering, user interactions, and client-side state. The backend handles authentication validation, authorization, database operations, and message processing.

Application Entry Point

"src/main.jsx"

The entry point initializes React and wraps the application in its required providers.

Provider structure:

<StrictMode>
  <BrowserRouter>
    <AuthProvider>
      <OnlineUserProvider>
        <RouteProvider>
          <QrContextProvider>
            <FContext>
              <App />
            </FContext>
          </QrContextProvider>
        </RouteProvider>
      </OnlineUserProvider>
    </AuthProvider>
  </BrowserRouter>
</StrictMode>

Each provider makes shared state or functions available to its child components.

"src/App.jsx"

The main application component:

- Defines application routes
- Fetches current user information
- Connects Socket.IO
- Tracks online users
- Listens for online/offline status events
- Displays the bottom navigation when appropriate

Routing

Routes are configured in "src/App.jsx" using React Router.

Route| Component| Purpose
"/"| "MainPage"| Private chat list
"/chatPages/:user2Name/:roomId/:otherUserId"| "ChatPages"| Conversation page
"/SignUp"| "Singup"| Registration
"/Login"| "Login"| Login
"/FFinder"| "Friend_Finder"| Find and add contacts
"/Group"| "GroupPage"| Group conversation list
"/GroupMaker"| "GroupMaker"| Create a group
"/Profile"| "Profile"| User profile and logout
"/addMember/:groupId"| "AddMember"| Add group members
"/QrPage"| "QrPage"| Display QR code
"/Scanner"| "QrScanner"| Scan QR code

Authentication

Chatter uses JWT-based authentication through an HTTP-only cookie.

The frontend does not directly store or manage the JWT token. Instead, the browser sends the authentication cookie to the backend when requests include credentials.

Authentication Context

File: "src/contexts/authContext.jsx"

"AuthProvider" maintains the current user and loading state.

It exposes:

- "user" — current authentication response and user information
- "setUser" — updates the user state
- "getMe" — fetches the current authenticated user

On initial application load, "getMe()" sends a request to the backend.

const response = await fetch(
  `${import.meta.env.VITE_BACKEND_URL}/me`,
  {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  }
);

const userData = await response.json();
setUser(userData);

The browser includes eligible cookies with the request.

If the backend returns HTTP 401, the authentication context navigates to the login page.

Login Flow

User enters email and password
             │
             ▼
       Login Component
             │
             ▼
     POST /api/login
             │
             ▼
     Backend validates user
             │
             ▼
     Backend creates JWT
             │
             ▼
  Backend sets HTTP-only cookie
             │
             ▼
     Frontend receives response
             │
             ▼
     setUser(result.user)
             │
             ▼
          getMe()
             │
             ▼
       Navigate to "/"

The login request is sent using Fetch:

const response = await fetch(
  `${import.meta.env.VITE_BACKEND_URL}/login`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  }
);

Signup Flow

The signup component collects:

- Name
- Email
- Password
- Confirm password

It checks whether the password and confirmation match before sending the request.

The frontend sends:

fetch(`${apiUrl}/signup`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name,
    email,
    password,
  }),
});

If registration succeeds, the user is redirected to "/Login".

Token and Cookie Handling

The JWT is managed by the backend and browser cookie system.

The frontend uses:

credentials: "include"

for requests that need cookie-based authentication.

This allows the browser to include the authentication cookie in eligible cross-origin requests when the cookie, CORS, and browser security settings permit it.

The token is not manually extracted by React and is not placed in localStorage.

Logout

File: "src/profile.jsx"

The profile component sends a logout request:

fetch(`${import.meta.env.VITE_BACKEND_URL}/Logout`, {
  method: "POST",
  credentials: "include",
});

The backend clears the authentication cookie. The frontend then navigates to the login page.

Context State Management

AuthContext

Manages the current user and authentication initialization.

OnlineUserProvider

Stores online user information shared across chat list and conversation components.

RouteProvider

Tracks the current application route and controls navigation UI visibility.

QrContextProvider

Shares QR-related data between the QR scanner and friend search components.

FContext

Provides shared application functions used by components for operations such as room updates, blocking, local pinned-room storage, and group management.

Private Chat System

RoomContainer

File: "src/components/roomContainer.jsx"

The room container:

1. Reads the current user from "AuthContext".
2. Requests the user's private rooms.
3. Fetches the user's block list.
4. Listens for "room-update" Socket.IO events.
5. Updates the conversation list.
6. Determines the other participant's name and ID.
7. Checks online status.
8. Displays pinned rooms before other rooms.

ChatBox

File: "src/components/chatBox.jsx"

Each chat box represents a private conversation or group.

It displays:

- Conversation name
- Latest message
- Online status
- Avatar
- Pinned indicator

Its toolbar supports pinning, deleting private chats, blocking/unblocking users, and leaving groups.

Clicking a chat navigates to the conversation route.

Conversation Page

File: "src/ChatPages.jsx"

The conversation page reads these route parameters:

- "user2Name"
- "roomId"
- "otherUserId"

It fetches previous messages from the backend, joins the Socket.IO room, listens for incoming messages, and renders the message list.

Loading Message History

fetch(
  `${import.meta.env.VITE_BACKEND_URL}/getMessages/${roomId}`,
  {
    credentials: "include",
  }
);

The response is stored in React state and displayed through "MsgPart".

Socket Room

When a conversation opens:

socket.emit("joinRoom", roomId);

The component listens for:

socket.on("receive-message", handleReceiveMessage);

Incoming messages are filtered by "roomId" before being added to the current conversation state.

When the component unmounts, it removes its listener and emits "leaveRoom".

Message Sending

File: "src/components/msgSender.jsx"

The message sender manages the input text and handles form submission or Enter key input.

After submission, it updates "messageData" in "ChatPages".

The conversation component emits:

socket.emit("send-message", {
  roomId,
  senderId: id,
  message: messageData,
});

The backend processes the message and broadcasts the corresponding incoming message event.

The frontend then updates the message list when it receives the message.

Group Chat System

GroupContainer

File: "src/components/groupContainer.jsx"

The group container fetches groups from the backend and listens for "group-update" events.

It displays group names, latest messages, and pinned groups.

GroupMaker

Files:

- "src/groupMaker.jsx"
- "src/components/Gbody.jsx"

The group creation page lets the user enter a group name and select friends as members.

The frontend sends the group name and selected member IDs to the backend.

Add Member

Files:

- "src/memberAdder.jsx"
- "src/components/addBody.jsx"

These components provide the interface for adding users to an existing group.

Friend Search

Files:

- "src/friendFinder.jsx"
- "src/components/FBody.jsx"

The friend search page lets users search for another account by email.

When a user is found, the frontend displays the result and allows the current user to create a private room.

The QR scanner can also populate the search email automatically through "QrContext".

Online Status

File: "src/App.jsx"

The main application connects to Socket.IO and listens for:

- "onlineStatus"
- "sendOnlinedUsers"
- "statusOffline"

Online user information is stored in "OnlineUserProvider" and used by chat list components to display participant presence.

Socket.IO Configuration

File: "src/socket.js"

import { io } from "socket.io-client";

export const socket = io(
  `${import.meta.env.VITE_SOCKET_URL}`,
  {
    withCredentials: true,
    transports: ["websocket"],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  }
);

The frontend:

- Connects to the configured Socket.IO server
- Includes credentials during connection
- Uses WebSocket transport
- Enables automatic reconnection
- Retries connection indefinitely
- Uses increasing retry delays up to five seconds

The backend must validate the user's cookie during Socket.IO connection and authorize room/message actions.

Environment Variables

Create a ".env" file in the project root.

Local Development

VITE_BACKEND_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000

Production

VITE_BACKEND_URL=https://chatapp-backend-lsr6.onrender.com/api
VITE_SOCKET_URL=https://chatapp-backend-lsr6.onrender.com

"VITE_BACKEND_URL" is used for REST API requests.

"VITE_SOCKET_URL" is used for the Socket.IO connection.

Do not place JWT secrets, database passwords, or other private backend credentials in Vite environment variables. Variables prefixed with "VITE_" are available to frontend code.

Installation

Clone the repository:

git clone https://github.com/ssig205205-ux/chatapp-frontend.git
cd chatapp-frontend

Install dependencies:

npm install

Create the ".env" file and configure the backend URLs.

Run the development server:

npm run dev

Build

Create a production build:

npm run build

Preview the build locally:

npm run preview

Run ESLint:

npm run lint

Deployment

The frontend is configured for Vercel deployment.

The "vercel.json" file rewrites application routes to "index.html", allowing React Router to handle client-side navigation.

Production deployment requires the correct backend and Socket.IO environment variables and a backend CORS configuration that allows the deployed frontend origin.

Security Notes

- Authentication tokens should remain in HTTP-only cookies.
- Password validation and hashing must be handled securely by the backend.
- Backend routes must independently validate the authenticated user.
- Room IDs and user IDs supplied by the frontend must not be trusted without backend authorization.
- HTTPS should be used in production.
- Cross-origin cookie authentication requires compatible CORS and cookie settings.
- The frontend should never expose JWT secrets or database credentials.

Project Responsibilities

The frontend handles:

- User interface and navigation
- Form input and client-side validation
- Authentication state display
- Chat and group list rendering
- Message input and display
- Online status UI
- REST and Socket.IO client communication

The backend handles:

- User authentication and JWT creation
- Cookie configuration and validation
- Password hashing
- Database operations
- Room and group authorization
- Message persistence and delivery
- Block rules and membership checks
