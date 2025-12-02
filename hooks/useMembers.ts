
import { useState, useEffect } from 'react';
import { saveData, loadData } from '../services/storage';
import { collection, onSnapshot, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';
import NetInfo from '@react-native-community/netinfo';

export interface Member {
  id: string;
  name: string;
  color: string;
}

const COLORS = ['#FFC107', '#4CAF50', '#2196F3', '#F44336', '#9C27B0'];

export const useMembers = () => {
  const [members, setMembers] = useState<Member[]>([]);

  useEffect(() => {
    const loadAndSyncData = async () => {
      const storedMembers = await loadData('members');
      if (storedMembers) {
        setMembers(storedMembers);
      }

      const unsubscribe = NetInfo.addEventListener(state => {
        if (state.isConnected) {
          const unsub = onSnapshot(collection(db, 'members'), (snapshot) => {
            const membersData: Member[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Member));
            setMembers(membersData);
            saveData('members', membersData);
          });
          return () => unsub();
        }
      });

      return () => unsubscribe();
    };
    loadAndSyncData();
  }, []);

  const addMember = async (name: string) => {
    const newMember = {
      name,
      color: COLORS[members.length % COLORS.length],
    };
    const state = await NetInfo.fetch();
    if (state.isConnected) {
        await addDoc(collection(db, 'members'), newMember);
    } else {
        const updatedMembers = [...members, { ...newMember, id: Date.now().toString() }];
        setMembers(updatedMembers);
        await saveData('members', updatedMembers);
    }
  };

  const deleteMember = async (id: string) => {
    const state = await NetInfo.fetch();
    if (state.isConnected) {
        await deleteDoc(doc(db, 'members', id));
    } else {
        const updatedMembers = members.filter(member => member.id !== id);
        setMembers(updatedMembers);
        await saveData('members', updatedMembers);
    }
  };

  return { members, addMember, deleteMember };
};
