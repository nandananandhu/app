import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import LoanDisplay from './screens/LoanDisplay';
import PaymentForm from './screens/PaymentForm';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('loanDetails');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Loan Manager</Text>
      </View>

      <View style={styles.content}>
        {currentScreen === 'loanDetails' ? <LoanDisplay /> : <PaymentForm />}
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, currentScreen === 'loanDetails' && styles.activeTab]} 
          onPress={() => setCurrentScreen('loanDetails')}
        >
          <Text style={[styles.tabText, currentScreen === 'loanDetails' && styles.activeTabText]}>Loan Details</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, currentScreen === 'payment' && styles.activeTab]} 
          onPress={() => setCurrentScreen('payment')}
        >
          <Text style={[styles.tabText, currentScreen === 'payment' && styles.activeTabText]}>Pay EMI</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#eaedf2',
    alignItems: 'center',
    paddingTop: 50, // for devices without safe area view compatibility
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3748',
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#eaedf2',
    paddingBottom: 20, // safe area padding
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderTopWidth: 3,
    borderTopColor: '#4299e1',
  },
  tabText: {
    color: '#a0aec0',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#4299e1',
  }
});
