import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { students } from '@/constants/studentsNames';

export default function StudentDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const student = students.find((entry) => String(entry.id) === id);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: student ? student.name : 'Student' }} />
      {student ? (
        <>
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.meta}>Student ID: {student.id}</Text>
          <Text style={styles.meta}>Course: {student.course}</Text>
          <Text style={styles.meta}>Year: {student.year}</Text>
        </>
      ) : (
        <Text style={styles.meta}>Student not found.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  meta: {
    fontSize: 18,
    color: '#444',
  },
});
