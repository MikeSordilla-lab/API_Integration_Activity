# API Integration and Data Rendering — Activity Guide

A React Native (Expo) application that demonstrates how to **fetch data from a REST API** and **render it dynamically** inside a mobile app.

---

## What the App Does

The app connects to [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free public API used for learning and testing. It fetches a list of **10 fake users** and displays each one as a card showing:

- Full name & avatar initial
- Email address
- Phone number
- Website
- Company name

It also handles **loading** and **error** states gracefully.

---

## Screenshot Flow

```
App launches
    │
    ▼
useEffect fires → fetchUsers() called
    │
    ├── Loading spinner shown
    │
    ├── fetch("https://jsonplaceholder.typicode.com/users")
    │       │
    │       ├── Success → parse JSON → setUsers(data)
    │       │                              │
    │       │                              ▼
    │       │                       FlatList renders UserCards
    │       │
    │       └── Failure → setError(message)
    │                           │
    │                           ▼
    │                    Error screen + Retry button
    │
    └── setLoading(false) always runs (finally block)
```

---

## Key Concepts Covered

### 1. `useState` — Managing State

```js
const [users, setUsers] = useState([]); // Holds the fetched data
const [loading, setLoading] = useState(true); // Tracks loading status
const [error, setError] = useState(null); // Holds any error message
```

State is a value that, when changed, causes the component to **re-render** with the updated data. `useState` returns the current value and a setter function.

---

### 2. `useEffect` — Side Effects on Mount

```js
useEffect(() => {
  fetchUsers(); // Runs once when the component is rendered for the first time
}, []); // Empty [] means "run only on mount"
```

`useEffect` is used to trigger operations that happen **outside the normal render flow** — like API calls, timers, or subscriptions. The empty dependency array `[]` ensures it only runs once.

---

### 3. `fetch` — Calling a REST API

```js
const response = await fetch(API_URL);

if (!response.ok) {
  throw new Error(`HTTP error! status: ${response.status}`);
}

const data = await response.json();
setUsers(data);
```

| Step              | What happens                                  |
| ----------------- | --------------------------------------------- |
| `fetch(url)`      | Makes a GET request to the URL                |
| `await`           | Waits for the network response                |
| `response.ok`     | `true` if status is 200–299                   |
| `response.json()` | Parses the JSON body into a JavaScript object |
| `setUsers(data)`  | Stores the parsed data in state               |

---

### 4. `async / await` and `try / catch / finally`

```js
const fetchUsers = async () => {
  setLoading(true);
  setError(null);

  try {
    // Code that might fail
    const response = await fetch(API_URL);
    const data = await response.json();
    setUsers(data);
  } catch (err) {
    // Runs if anything in try throws
    setError(err.message);
  } finally {
    // Always runs, success OR failure
    setLoading(false);
  }
};
```

- **`async`** — marks the function as asynchronous (it returns a Promise)
- **`await`** — pauses execution until the Promise resolves
- **`try`** — "attempt this code"
- **`catch`** — "if it fails, do this instead"
- **`finally`** — "always do this regardless of outcome"

---

### 5. Conditional Rendering

```jsx
{
  loading && <ActivityIndicator />;
}
{
  /* Show spinner while loading */
}
{
  error && !loading && <ErrorView />;
}
{
  /* Show error if request failed */
}
{
  !loading && !error && <FlatList />;
}
{
  /* Show list if data loaded OK  */
}
```

React renders `null` (nothing) when a condition is `false`, allowing you to show/hide components based on state.

---

### 6. `FlatList` — Efficiently Rendering Lists

```jsx
<FlatList
  data={users} // Array of items
  keyExtractor={(item) => String(item.id)} // Unique key per item
  renderItem={({ item }) => <UserCard user={item} />} // How to render each item
  contentContainerStyle={styles.list}
/>
```

`FlatList` is optimized for long lists — it only renders items that are **currently visible** on screen (lazy/virtualized rendering), unlike mapping over an array inside a `ScrollView`.

---

### 7. Reusable Components

```jsx
function UserCard({ user }) {
  return (
    <View style={styles.card}>
      <Text>{user.name}</Text>
      <Text>{user.email}</Text>
      {/* ... */}
    </View>
  );
}
```

Breaking the UI into small, focused components (like `UserCard`) keeps code readable, reusable, and easy to test.

---

## Project Structure

```
API_Integration_Activity/
├── App.js          ← Main application file (all logic lives here)
├── app.json        ← Expo configuration (name, icon, splash, etc.)
├── index.js        ← Entry point — registers the root component
├── package.json    ← Project metadata and dependencies
└── assets/         ← App icon and splash screen images
```

---

## How to Run the App

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [Expo Go](https://expo.dev/client) app on your phone **OR** an Android/iOS emulator

### Steps

```bash
# 1. Navigate into the project folder
cd API_Integration_Activity

# 2. Install dependencies (only needed once)
npm install

# 3. Start the development server
npx expo start
```

After running `npx expo start`:

- **Phone**: Scan the QR code with the Expo Go app
- **Android emulator**: Press `a` in the terminal
- **iOS simulator**: Press `i` in the terminal
- **Web browser**: Press `w` in the terminal

---

## API Reference

**Endpoint used:** `GET https://jsonplaceholder.typicode.com/users`

**Sample response item:**

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": "Sincere@april.biz",
  "phone": "1-770-736-8031 x56442",
  "website": "hildegard.org",
  "company": {
    "name": "Romaguera-Crona"
  }
}
```

JSONPlaceholder is a free, no-auth-required REST API perfect for learning. It never stores real data.

---

## Extension Challenges

Once you have the base app working, try these enhancements:

1. **Search bar** — Filter the user list by name as you type
2. **Detail screen** — Tap a card to navigate to a full profile using React Navigation
3. **Pull-to-refresh** — Add the `onRefresh` and `refreshing` props to `FlatList`
4. **Different endpoint** — Swap users for posts (`/posts`) or todos (`/todos`) and re-render accordingly
5. **Real API** — Replace JSONPlaceholder with a real API like [OpenWeatherMap](https://openweathermap.org/api) or [PokéAPI](https://pokeapi.co/)

---

## Common Errors and Fixes

| Error                                             | Cause                          | Fix                                                         |
| ------------------------------------------------- | ------------------------------ | ----------------------------------------------------------- |
| `Network request failed`                          | No internet / wrong URL        | Check URL and internet connection                           |
| `undefined is not an object`                      | Accessing data before it loads | Use optional chaining (`user?.name`) or check loading state |
| `Each child in a list should have a unique "key"` | Missing `keyExtractor`         | Always provide a unique `keyExtractor` to `FlatList`        |
| White screen on launch                            | JS syntax error                | Check the terminal / Metro bundler for red error messages   |

---

## Concepts Summary Table

| Concept               | Purpose                                                 |
| --------------------- | ------------------------------------------------------- |
| `useState`            | Store and update values that affect what is rendered    |
| `useEffect`           | Run code after render (e.g., fetch data on mount)       |
| `fetch`               | Make HTTP requests to REST APIs                         |
| `async/await`         | Write asynchronous code in a readable, sequential style |
| `try/catch/finally`   | Handle errors gracefully                                |
| Conditional rendering | Show different UI based on loading/error/success state  |
| `FlatList`            | Efficiently render long dynamic lists                   |
| Component composition | Split UI into small, reusable pieces                    |
