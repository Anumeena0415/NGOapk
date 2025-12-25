import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'

const Notification = () => {
  const notifications = [
    {
      id: 1,
      title: 'Donation Received',
      message: 'A generous donation of ₹5,000 has been received from John Doe',
      time: '2 hours ago',
      type: 'success',
      read: false
    },
    {
      id: 2,
      title: 'Volunteer Meeting',
      message: 'Monthly volunteer meeting scheduled for Friday at 5 PM',
      time: '1 day ago',
      type: 'info',
      read: true
    },
    {
      id: 3,
      title: 'Campaign Update',
      message: 'Tree plantation drive has reached 80% of its goal',
      time: '2 days ago',
      type: 'success',
      read: true
    },
    {
      id: 4,
      title: 'Urgent Requirement',
      message: 'Emergency need for blankets in the shelter home',
      time: '3 days ago',
      type: 'alert',
      read: false
    },
    {
      id: 5,
      title: 'Event Reminder',
      message: 'Health checkup camp at village center tomorrow',
      time: '4 days ago',
      type: 'info',
      read: true
    },
    {
      id: 6,
      title: 'Thank You Note',
      message: 'Thank you for your continuous support to our cause',
      time: '1 week ago',
      type: 'info',
      read: true
    }
  ]

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* Notification List */}
      <ScrollView style={styles.notificationList} contentContainerStyle={{paddingBottom : 10}} showsVerticalScrollIndicator = {false}>
        {notifications.map((notification) => (
          <TouchableOpacity 
            key={notification.id} 
            style={[
              styles.notificationCard,
              styles.unreadNotification
            ]}
          >        
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
              <Text style={styles.notificationMessage}>{notification.message}</Text>
              <Text style={styles.notificationTime}>{notification.time}</Text>
            </View>
          </TouchableOpacity>
        ))}

        {notifications.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No notifications yet</Text>
            <Text style={styles.emptyStateSubText}>
              You're all caught up! New notifications will appear here.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

export default Notification

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    // borderBottomWidth: 1,
    // borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#28be99ff',
  },
  notificationList: {
    flex: 1,
    padding: 16,
    marginBottom : 15
  },
  notificationCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  unreadNotification: {
    borderLeftWidth: 3,
    borderLeftColor: '#28be99ff',
  },
  notificationIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
})