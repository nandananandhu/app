import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import axios from 'axios';

// IMPORTANT: Replace with your actual backend local IP address or deployed URL.
// Android emulator uses 10.0.2.2 to access localhost. iOS uses localhost. 
// For physical devices, use your machine's local IP on the network.
const API_URL = 'http://localhost:3000';

export default function LoanDisplay() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchCustomers = async () => {
    try {
      const response = await axios.get(`${API_URL}/customers`);
      if (response.data && response.data.success) {
        setCustomers(response.data.data);
      }
      setError(null);
    } catch (err) {
      console.error('Fetch error:', err.message);
      setError('Could not fetch loan records. Please ensure backend is running.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchCustomers();
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.accountNumber}>Account: {item.account_number}</Text>
        <Text style={styles.dueDate}>EMI Due: ${item.emi_due}</Text>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.row}>
          <Text style={styles.label}>Issue Date:</Text>
          <Text style={styles.value}>{new Date(item.issue_date).toLocaleDateString()}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Interest Rate:</Text>
          <Text style={styles.value}>{item.interest_rate}%</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Tenure:</Text>
          <Text style={styles.value}>{item.tenure} months</Text>
        </View>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4299e1" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
      
      <FlatList
        data={customers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          !error && <Text style={styles.emptyText}>No loan records found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#edf2f7',
    paddingBottom: 10,
    marginBottom: 10,
  },
  accountNumber: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#2d3748',
  },
  dueDate: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#e53e3e',
  },
  cardBody: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: '#718096',
    fontSize: 14,
  },
  value: {
    color: '#4a5568',
    fontWeight: '500',
    fontSize: 14,
  },
  errorContainer: {
    backgroundColor: '#fed7d7',
    padding: 15,
    margin: 15,
    borderRadius: 8,
  },
  errorText: {
    color: '#c53030',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#a0aec0',
    marginTop: 50,
  }
});
