import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { LogOut, Monitor, PlusCircle, Clock, CheckCircle } from 'lucide-react-native';

const UserDashboard = () => {
  const router = useRouter();

  const handleLogout = () => {
    router.replace('/login');
  };

  const tasks = [
    { id: 1, title: 'Laptop Dell XPS 15', status: 'Đang xử lý', icon: <Clock size={24} color="#f59e0b" />, bgColor: '#fef3c7' },
    { id: 2, title: 'Màn hình Dell Ultrasharp', status: 'Hoàn thành', icon: <CheckCircle size={24} color="#10b981" />, bgColor: '#d1fae5' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Xin chào, Nhâm Viên</Text>
            <Text style={styles.subtitle}>Thiết bị CNTT của bạn</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionCard}>
            <Monitor size={32} color="#3b82f6" style={{ marginBottom: 12 }} />
            <Text style={styles.actionTitle}>Thiết Bị Của Tôi</Text>
            <Text style={styles.actionSubtitle}>Xem trạng thái sử dụng</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <PlusCircle size={32} color="#10b981" style={{ marginBottom: 12 }} />
            <Text style={styles.actionTitle}>Yêu Cầu Mới</Text>
            <Text style={styles.actionSubtitle}>Tạo lịch bảo trì</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lịch Sử Bảo Trì</Text>
          {tasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <View style={[styles.iconContainer, { backgroundColor: task.bgColor }]}>
                {task.icon}
              </View>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskStatus}>{task.status}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  container: {
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  logoutButton: {
    padding: 10,
    backgroundColor: '#fee2e2',
    borderRadius: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 32,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    alignItems: 'center',
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 16,
  },
  taskCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  taskStatus: {
    fontSize: 14,
    color: '#6b7280',
  }
});

export default UserDashboard;
