
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MemberAvatarProps {
  name: string;
  color: string;
}

const MemberAvatar: React.FC<MemberAvatarProps> = ({ name, color }) => {
  return (
    <View style={[styles.avatar, { backgroundColor: color }]}>
      <Text style={styles.avatarText}>{name.charAt(0)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default MemberAvatar;
