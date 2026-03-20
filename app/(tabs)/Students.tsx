import {View, Text, StyleSheet, Pressable} from 'react-native';
import { Link, Stack } from 'expo-router';
import { students } from '@/constants/studentsNames';
export default function StudentListScreen() {

  

  //function to render each student item


  return (
    <View>
      <Stack.Screen options={{headerShown: true, title: 'Students' }} />
      <Text style={styles.heading}>Students List</Text>
      {students.map((student) => (
        <Link
          asChild
          key={student.id}
          href={{ pathname: '/student/[id]', params: { id: student.id } }}>
          <Pressable style={styles.link}>
            <Text style={styles.studentItem}>{student.name}</Text>
            <Text style={styles.arrow}>{'>'}</Text>
          </Pressable>
        </Link>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  // container: {
  //   flex: 1,
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 30,
    textAlign: 'center',
    color: '#000080',

  },

  studentItem: {
    
    
    fontSize: 18,
    color: '#0000FF',
    marginBottom: 10,
    marginLeft: 20,
  },

  link: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  arrow: {
    fontSize: 18,
    color: '#0000FF',
    fontWeight: '600',
  },
})