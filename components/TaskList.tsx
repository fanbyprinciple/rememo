
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Platform } from 'react-native';
import { useTasks, Task } from '../hooks/useTasks';
import DateTimePicker from '@react-native-community/datetimepicker';
import { accentColor, primaryColor, backgroundColor } from '../constants/theme';

interface TaskListProps {
  memberId: string;
}

const TaskList: React.FC<TaskListProps> = ({ memberId }) => {
  const { tasks, addTask, deleteTask, toggleTask, pendingTasks } = useTasks(memberId);
  const [newTask, setNewTask] = useState('');
  const [deadline, setDeadline] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleAddTask = () => {
    if (newTask.trim()) {
      addTask(newTask, deadline.toISOString().split('T')[0]);
      setNewTask('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.pendingTasks}>{pendingTasks} pending tasks</Text>
      {tasks.map((task) => (
        <View key={task.id} style={styles.taskContainer}>
            <TouchableOpacity onPress={() => toggleTask(task.id)} style={styles.checkbox}>
                {task.completed && <View style={styles.checkboxInner} />}
            </TouchableOpacity>
          <View style={styles.taskDetails}>
            <Text style={[styles.taskText, task.completed && styles.completedTask]}>
              {task.text}
            </Text>
            <Text style={styles.taskDeadline}>{task.deadline}</Text>
          </View>
          <TouchableOpacity onPress={() => deleteTask(task.id)} style={styles.deleteButton}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      ))}
      <View style={styles.addTaskContainer}>
        <TextInput
          style={styles.input}
          placeholder="New task..."
          placeholderTextColor="#ccc"
          value={newTask}
          onChangeText={setNewTask}
        />
        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerButton}>
          <Text style={styles.datePickerButtonText}>{deadline.toISOString().split('T')[0]}</Text>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={deadline}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) {
                    setDeadline(selectedDate);
                }
            }}
          />
        )}
        <TouchableOpacity onPress={handleAddTask} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: backgroundColor,
    },
    pendingTasks: {
        fontSize: 16,
        color: '#888',
        marginBottom: 15,
        fontWeight: 'bold',
    },
    taskContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 15,
        elevation: 3,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: accentColor,
        marginRight: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxInner: {
        width: 14,
        height: 14,
        backgroundColor: accentColor,
        borderRadius: 7,
    },
    taskDetails: {
      flex: 1,
    },
    taskText: {
        fontSize: 16,
        color: '#333',
    },
    completedTask: {
        textDecorationLine: 'line-through',
        color: '#aaa',
    },
    taskDeadline: {
      fontSize: 12,
      color: '#888',
      marginTop: 4,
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
    addTaskContainer: {
        flexDirection: 'row',
        marginTop: 15,
        alignItems: 'center',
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
    datePickerButton: {
      backgroundColor: '#fff',
      padding: 12,
      borderRadius: 8,
      marginRight: 10,
      elevation: 2,
    },
    datePickerButtonText: {
        color: accentColor,
        fontWeight: 'bold',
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
});

export default TaskList;
