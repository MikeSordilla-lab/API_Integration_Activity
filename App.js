import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ─── Constants ────────────────────────────────────────────────────────────────
const API_URL = "https://jsonplaceholder.typicode.com/users";

// ─── UserCard Component ───────────────────────────────────────────────────────
function UserCard({ user }) {
  return (
    <View style={styles.card}>
      {/* Avatar circle using first letter of name */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.detail}>✉ {user.email}</Text>
        <Text style={styles.detail}>📞 {user.phone}</Text>
        <Text style={styles.detail}>🌐 {user.website}</Text>
        <Text style={styles.company}>🏢 {user.company.name}</Text>
      </View>
    </View>
  );
}

// ─── App (main screen) ────────────────────────────────────────────────────────
export default function App() {
  // State: the list of users returned from the API
  const [users, setUsers] = useState([]);

  // State: whether we are currently loading data
  const [loading, setLoading] = useState(true);

  // State: any error message if the request failed
  const [error, setError] = useState(null);

  // fetchUsers – calls the API and updates state
  const fetchUsers = async () => {
    // Reset state before every (re)fetch
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);

      // If the server responded with a non-2xx status, throw an error
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json(); // Parse JSON body
      setUsers(data); // Store data in state
    } catch (err) {
      setError(err.message); // Store the error message
    } finally {
      setLoading(false); // Always stop the spinner
    }
  };

  // useEffect – runs fetchUsers once when the component mounts
  useEffect(() => {
    fetchUsers();
  }, []); // Empty dependency array → runs only on mount

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>👥 User Directory</Text>
        <Text style={styles.headerSub}>Fetched from JSONPlaceholder API</Text>
      </View>

      {/* ── Loading Spinner ── */}
      {loading && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#4A90D9" />
          <Text style={styles.loadingText}>Loading users…</Text>
        </View>
      )}

      {/* ── Error Message ── */}
      {error && !loading && (
        <View style={styles.centered}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>Something went wrong:</Text>
          <Text style={styles.errorDetail}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={fetchUsers}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ── User List ── */}
      {!loading && !error && (
        <FlatList
          data={users}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <UserCard user={item} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF4FB",
  },

  // Header
  header: {
    backgroundColor: "#1E3A5F",
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  headerSub: {
    color: "#A8C4E0",
    fontSize: 12,
    marginTop: 4,
  },

  // Centered Loading / Error views
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    color: "#4A90D9",
    fontSize: 15,
  },

  // Error
  errorIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#C0392B",
  },
  errorDetail: {
    marginTop: 6,
    fontSize: 13,
    color: "#7F8C8D",
    textAlign: "center",
  },
  retryBtn: {
    marginTop: 18,
    backgroundColor: "#4A90D9",
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },

  // List
  list: {
    padding: 16,
    paddingBottom: 32,
  },

  // Card
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#1E3A5F",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    marginTop: 2,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
  cardBody: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E3A5F",
    marginBottom: 6,
  },
  detail: {
    fontSize: 13,
    color: "#555",
    marginBottom: 3,
  },
  company: {
    fontSize: 13,
    color: "#4A90D9",
    fontWeight: "600",
    marginTop: 4,
  },
});
