import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams<{ role?: string }>();

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>🚌 AmanWay</Text>

      <Text style={styles.title}>Bienvenue !</Text>

      <Text style={styles.role}>
        Espace : {role || 'Utilisateur'}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push({
          pathname: '/profile',
          params: { role: role || 'Utilisateur' }
        })}
      >
        <Text style={styles.buttonText}>Mon profil</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.replace('/login')}
      >
        <Text style={styles.buttonText}>Déconnexion</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: '#F5F7FA',
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0F2742',
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  role: {
    fontSize: 18,
    marginVertical: 15,
  },
  button: {
    backgroundColor: '#0F2742',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});