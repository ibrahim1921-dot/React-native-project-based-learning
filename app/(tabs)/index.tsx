import {Text, StyleSheet, View,Pressable } from 'react-native';
import { Link, Stack} from 'expo-router';

export default function HomeScreen () {

  return(
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Home', headerShown: false }} />
      <Text style={styles.text}>Welcome to the Student App</Text>
      <Link href='/Students'  asChild>
        <Pressable>
          <Text style={styles.link}>View Students</Text>
        </Pressable>
      </Link>
    </View>
  )

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    fontSize: 24,
    fontWeight:'bold',
    color: '#000080',
  },

  link: {
    marginTop: 20,
    fontSize: 18,
    color: '#0000FF',
    textDecorationLine: 'underline',
  }
})