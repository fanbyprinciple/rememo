
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  Modal,
} from 'react-native';
import { useMembers, Member } from '../hooks/useMembers';
import MemberAvatar from '../components/MemberAvatar';
import TaskList from '../components/TaskList';
import { accentColor, primaryColor, backgroundColor } from '../constants/theme';

const App: React.FC = () => {
  const { members, addMember, deleteMember } = useMembers();
  const [newMemberName, setNewMemberName] = useState('');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const handleAddMember = () => {
    if (newMemberName.trim()) {
      addMember(newMemberName);
      setNewMemberName('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Family Task Manager</Text>
      </View>

      <View style={styles.addMemberContainer}>
        <TextInput
          style={styles.input}
          placeholder="New member name..."
          placeholderTextColor="#ccc"
          value={newMemberName}
          onChangeText={setNewMemberName}
        />
        <TouchableOpacity onPress={handleAddMember} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add Member</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => setSelectedMember(item)}>
            <View style={styles.memberContainer}>
              <MemberAvatar name={item.name} color={item.color} />
              <Text style={styles.memberName}>{item.name}</Text>
              <TouchableOpacity onPress={() => deleteMember(item.id)} style={styles.deleteButton}>
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />

      <Modal
        visible={selectedMember !== null}
        animationType="slide"
        onRequestClose={() => setSelectedMember(null)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{selectedMember?.name}'s Tasks</Text>
            <TouchableOpacity onPress={() => setSelectedMember(null)}>
                <Text style={styles.closeButton}>Close</Text>
            </TouchableOpacity>
          </View>
          {selectedMember && <TaskList memberId={selectedMember.id} />}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: backgroundColor,
    },
    header: {
        padding: 20,
        backgroundColor: primaryColor,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    addMemberContainer: {
        flexDirection: 'row',
        padding: 15,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    input: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 8,
        marginRight: 10,
        elevation: 2,
        color: '#333',
    },
    addButton: {
        backgroundColor: accentColor,
        padding: 12,
        borderRadius: 8,
        elevation: 2,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    memberContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 15,
        marginHorizontal: 15,
        marginVertical: 8,
        elevation: 3,
    },
    memberName: {
        flex: 1,
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
        color: '#333',
    },
    deleteButton: {
      backgroundColor: '#ff4d4d',
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 5,
    },
    deleteButtonText: {
        color: '#fff',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: backgroundColor,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: primaryColor,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    closeButton: {
        color: '#fff',
        fontSize: 16,
    },
});

export default App;
