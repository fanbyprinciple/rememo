
import { useState, useEffect } from 'react';
import { saveData, loadData } from '../services/storage';
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import NetInfo from '@react-native-community/netinfo';

export interface Task {
  id: string;
  text: string;
  deadline: string;
  completed: boolean;
}

export const useTasks = (memberId: string) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (!memberId) return;

    const loadAndSyncData = async () => {
      const storedTasks = await loadData(`tasks_${memberId}`);
      if (storedTasks) {
        setTasks(storedTasks);
      }

      const unsubscribe = NetInfo.addEventListener(state => {
        if (state.isConnected) {
          const unsub = onSnapshot(collection(db, 'members', memberId, 'tasks'), (snapshot) => {
            const tasksData: Task[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
            setTasks(tasksData);
            saveData(`tasks_${memberId}`, tasksData);
          });
          return () => unsub();
        }
      });

      return () => unsubscribe();
    };
    loadAndSyncData();
  }, [memberId]);

  const addTask = async (text: string, deadline: string) => {
    if (!memberId) return;
    const newTask = { text, deadline, completed: false };
    const state = await NetInfo.fetch();

    if (state.isConnected) {
        await addDoc(collection(db, 'members', memberId, 'tasks'), newTask);
    } else {
        const updatedTasks = [...tasks, { ...newTask, id: Date.now().toString() }];
        setTasks(updatedTasks);
        await saveData(`tasks_${memberId}`, updatedTasks);
    }
  };

  const deleteTask = async (id: string) => {
    if (!memberId) return;
    const state = await NetInfo.fetch();
    if (state.isConnected) {
        await deleteDoc(doc(db, 'members', memberId, 'tasks', id));
    } else {
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
        await saveData(`tasks_${memberId}`, updatedTasks);
    }
  };

  const toggleTask = async (id: string) => {
    if (!memberId) return;
    const task = tasks.find(t => t.id === id);
    if (task) {
        const state = await NetInfo.fetch();
        if (state.isConnected) {
            await updateDoc(doc(db, 'members', memberId, 'tasks', id), { completed: !task.completed });
        } else {
            const updatedTasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
            setTasks(updatedTasks);
            await saveData(`tasks_${memberId}`, updatedTasks);
        }
    }
  };

  const pendingTasks = tasks.filter((task) => !task.completed).length;

  return { tasks, addTask, deleteTask, toggleTask, pendingTasks };
};
