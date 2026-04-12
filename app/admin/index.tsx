import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  LogOut,
  Users,
  Monitor,
  List,
  Calendar,
  Bell,
  Activity,
  History,
  AlertTriangle,
  Zap,
  PieChart,
  ChevronRight,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const AdminDashboard = () => {
  const router = useRouter();

  const handleLogout = () => {
    router.replace('/login');
  };

  const showUnderConstruction = (title: string) => {
    const message = `Chức năng "${title}" đang được phát triển. Vui lòng quay lại sau!`;
    if (Platform.OS === 'web') {
      window.alert(message);
    } else {
      Alert.alert('Thông báo', message);
    }
  };

  const renderMenuItem = (
    title: string,
    icon: React.ReactNode,
    color: string,
    onPress: () => void
  ) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
        {React.cloneElement(icon as React.ReactElement, { color: color, size: 24 })}
      </View>
      <View style={styles.menuTextContainer}>
        <Text style={styles.menuTitle}>{title}</Text>
      </View>
      <ChevronRight size={20} color="#9ca3af" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Admin Dashboard</Text>
            <Text style={styles.subtitle}>Hệ thống quản lý bảo trì thiết bị CNTT</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>

        {/* System Admin Group */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Quản Trị Hệ Thống</Text>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'Quản lý người dùng',
              <Users />,
              '#3b82f6',
              () => router.push('/admin/users')
            )}
            {renderMenuItem(
              'Quản lý danh mục thiết bị',
              <List />,
              '#8b5cf6',
              () => showUnderConstruction('Quản lý danh mục thiết bị')
            )}
          </View>
        </View>

        {/* Equipment Management Group */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Quản Lý Thiết Bị</Text>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'Quản lý thiết bị CNTT',
              <Monitor />,
              '#10b981',
              () => showUnderConstruction('Quản lý thiết bị CNTT')
            )}
            {renderMenuItem(
              'Theo dõi sự cố thiết bị',
              <AlertTriangle />,
              '#f59e0b',
              () => showUnderConstruction('Theo dõi sự cố thiết bị')
            )}
          </View>
        </View>

        {/* Maintenance Coordination Group */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Điều Phối Bảo Trì</Text>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'Đặt lịch bảo trì phòng ngừa',
              <Calendar />,
              '#ec4899',
              () => showUnderConstruction('Đặt lịch bảo trì phòng ngừa')
            )}
            {renderMenuItem(
              'Quản lý tiến độ bảo trì',
              <Activity />,
              '#06b6d4',
              () => showUnderConstruction('Quản lý tiến độ bảo trì')
            )}
            {renderMenuItem(
              'Lịch sử bảo dưỡng',
              <History />,
              '#64748b',
              () => showUnderConstruction('Lịch sử bảo dưỡng')
            )}
          </View>
        </View>

        {/* Automation & Analytics Group */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Tự Động & Thống Kê</Text>
          <View style={styles.menuContainer}>
            {renderMenuItem(
              'Nhắc nhở tự động',
              <Bell />,
              '#f97316',
              () => showUnderConstruction('Nhắc nhở tự động')
            )}
            {renderMenuItem(
              'Cảnh báo sớm',
              <Zap />,
              '#eab308',
              () => showUnderConstruction('Cảnh báo sớm')
            )}
            {renderMenuItem(
              'Thống kê / Báo cáo',
              <PieChart />,
              '#ef4444',
              () => showUnderConstruction('Thống kê / Báo cáo')
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: Platform.OS === 'ios' ? 0 : 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
    fontWeight: '500',
  },
  logoutButton: {
    padding: 12,
    backgroundColor: '#fee2e2',
    borderRadius: 16,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748b',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menuContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
});

export default AdminDashboard;
