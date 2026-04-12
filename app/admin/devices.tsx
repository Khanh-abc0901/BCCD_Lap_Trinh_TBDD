import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Modal,
  TextInput,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit2,
  Trash2,
  X,
  Calendar,
  Shield,
  Monitor,
  Tag,
} from 'lucide-react-native';
import { useDevices, Device, DeviceStatus } from '../../context/DeviceContext';

const DEVICES_STATUSES: DeviceStatus[] = ['Hoạt động', 'Bảo trì', 'Hỏng', 'Thanh lý'];

const AdminDeviceManagement = () => {
  const router = useRouter();
  const { devices, addDevice, updateDevice, deleteDevice } = useDevices();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<DeviceStatus | 'All'>('All');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingDevice, setEditingDevice] = useState<Device | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [model, setModel] = useState('');
  const [serial, setSerial] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [warrantyExpiry, setWarrantyExpiry] = useState('');
  const [status, setStatus] = useState<DeviceStatus>('Hoạt động');

  const filteredDevices = useMemo(() => {
    return devices.filter((device) => {
      const matchesSearch =
        device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        device.serial.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterStatus === 'All' || device.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [devices, searchQuery, filterStatus]);

  const openAddModal = () => {
    setEditingDevice(null);
    setName('');
    setModel('');
    setSerial('');
    setPurchaseDate(new Date().toISOString().split('T')[0]);
    setWarrantyExpiry(new Date().toISOString().split('T')[0]);
    setStatus('Hoạt động');
    setModalVisible(true);
  };

  const openEditModal = (device: Device) => {
    setEditingDevice(device);
    setName(device.name);
    setModel(device.model);
    setSerial(device.serial);
    setPurchaseDate(device.purchaseDate);
    setWarrantyExpiry(device.warrantyExpiry);
    setStatus(device.status);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!name || !model || !serial) {
      const msg = 'Vui lòng nhập đầy đủ Tên, Model và Serial thiết bị.';
      if (Platform.OS === 'web') window.alert(msg);
      else Alert.alert('Lỗi', msg);
      return;
    }

    if (editingDevice) {
      updateDevice(editingDevice.id, {
        name,
        model,
        serial,
        purchaseDate,
        warrantyExpiry,
        status,
      });
    } else {
      addDevice({ name, model, serial, purchaseDate, warrantyExpiry, status });
    }
    setModalVisible(false);
  };

  const handleDelete = (id: string, deviceName: string) => {
    const confirmMsg = `Bạn có chắc muốn xóa thiết bị "${deviceName}"?`;
    if (Platform.OS === 'web') {
      if (window.confirm(confirmMsg)) deleteDevice(id);
    } else {
      Alert.alert('Xác nhận', confirmMsg, [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: () => deleteDevice(id) },
      ]);
    }
  };

  const getStatusColor = (status: DeviceStatus) => {
    switch (status) {
      case 'Hoạt động': return '#10b981';
      case 'Bảo trì': return '#f59e0b';
      case 'Hỏng': return '#ef4444';
      case 'Thanh lý': return '#6b7280';
      default: return '#3b82f6';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quản Lý Thiết Bị</Text>
        <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
          <Plus size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Search & Filter */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search size={20} color="#94a3b8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm theo tên hoặc số Serial..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterList}>
          <TouchableOpacity
            style={[styles.filterChip, filterStatus === 'All' && styles.filterChipActive]}
            onPress={() => setFilterStatus('All')}
          >
            <Text style={[styles.filterText, filterStatus === 'All' && styles.filterTextActive]}>Tất cả</Text>
          </TouchableOpacity>
          {DEVICES_STATUSES.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.filterChip, filterStatus === s && styles.filterChipActive]}
              onPress={() => setFilterStatus(s)}
            >
              <Text style={[styles.filterText, filterStatus === s && styles.filterTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Device List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredDevices.map((device) => (
          <View key={device.id} style={styles.deviceCard}>
            <View style={styles.cardHeader}>
              <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(device.status) }]} />
              <Text style={styles.deviceName}>{device.name}</Text>
              <TouchableOpacity onPress={() => openEditModal(device)}>
                <Edit2 size={18} color="#3b82f6" />
              </TouchableOpacity>
            </View>

            <View style={styles.cardBody}>
              <View style={styles.infoRow}>
                <Monitor size={14} color="#64748b" />
                <Text style={styles.infoLabel}>Model:</Text>
                <Text style={styles.infoValue}>{device.model}</Text>
              </View>
              <View style={styles.infoRow}>
                <Tag size={14} color="#64748b" />
                <Text style={styles.infoLabel}>Serial:</Text>
                <Text style={styles.infoValue}>{device.serial}</Text>
              </View>
              <View style={styles.infoRow}>
                <Calendar size={14} color="#64748b" />
                <Text style={styles.infoLabel}>Bảo hành:</Text>
                <Text style={styles.infoValue}>{device.warrantyExpiry}</Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={[styles.statusBadge, { color: getStatusColor(device.status), backgroundColor: getStatusColor(device.status) + '15' }]}>
                {device.status}
              </Text>
              <TouchableOpacity onPress={() => handleDelete(device.id, device.name)}>
                <Trash2 size={18} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        {filteredDevices.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Không tìm thấy thiết bị nào.</Text>
          </View>
        )}
      </ScrollView>

      {/* CRUD Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingDevice ? 'Sửa thiết bị' : 'Thêm thiết bị mới'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <ScrollView>
              <Text style={styles.inputLabel}>Tên thiết bị</Text>
              <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Ví dụ: Laptop Dell XPS 13" />

              <Text style={styles.inputLabel}>Model</Text>
              <TextInput style={styles.input} value={model} onChangeText={setModel} placeholder="Ví dụ: XPS-13-9310" />

              <Text style={styles.inputLabel}>Số Serial</Text>
              <TextInput style={styles.input} value={serial} onChangeText={setSerial} placeholder="Ví dụ: SN-9988-77" />

              <View style={styles.row}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.inputLabel}>Ngày mua</Text>
                  <TextInput style={styles.input} value={purchaseDate} onChangeText={setPurchaseDate} placeholder="YYYY-MM-DD" />
                </View>
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={styles.inputLabel}>Hết hạn BH</Text>
                  <TextInput style={styles.input} value={warrantyExpiry} onChangeText={setWarrantyExpiry} placeholder="YYYY-MM-DD" />
                </View>
              </View>

              <Text style={styles.inputLabel}>Trạng thái hoạt động</Text>
              <View style={styles.statusGrid}>
                {DEVICES_STATUSES.map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={[styles.statusBtn, status === s && { backgroundColor: getStatusColor(s) }]}
                    onPress={() => setStatus(s)}
                  >
                    <Text style={[styles.statusBtnText, status === s && { color: '#ffffff' }]}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Lưu thiết bị</Text>
              </TouchableOpacity>
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1e293b' },
  backButton: { padding: 4 },
  addButton: {
    backgroundColor: '#3b82f6',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchSection: { padding: 16, backgroundColor: '#ffffff' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16, color: '#1e293b' },
  filterList: { marginTop: 12 },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    marginRight: 8,
  },
  filterChipActive: { backgroundColor: '#1e293b' },
  filterText: { color: '#64748b', fontWeight: '600' },
  filterTextActive: { color: '#ffffff' },
  listContainer: { padding: 16 },
  deviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  statusIndicator: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  deviceName: { flex: 1, fontSize: 16, fontWeight: '700', color: '#1e293b' },
  cardBody: { paddingLeft: 16, gap: 4, marginBottom: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoLabel: { fontSize: 13, color: '#64748b', width: 60 },
  infoValue: { fontSize: 13, color: '#334155', fontWeight: '500' },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  statusBadge: { fontSize: 12, fontWeight: '700', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  emptyState: { padding: 40, alignItems: 'center' },
  emptyText: { color: '#94a3b8', fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#1e293b' },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8 },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  row: { flexDirection: 'row', marginBottom: 16 },
  statusGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  statusBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#e2e8f0' },
  statusBtnText: { fontSize: 13, fontWeight: '600', color: '#64748b' },
  saveBtn: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  saveBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});

export default AdminDeviceManagement;
