import { useState } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams();

  const [nom, setNom] = useState('');
  const [telephone, setTelephone] = useState('');
  const [message, setMessage] = useState('');

  return (
    <View style={styles.container}>

      <Text style={styles.avatar}>👤</Text>
      <Text style={styles.title}>Mon profil</Text>
      <Text style={styles.role}>Rôle : {role || 'Utilisateur'}</Text>

      <Text>Nom complet</Text>

      <TextInput
        style={styles.input}
        placeholder="Votre nom"
        value={nom}
        onChangeText={setNom}
      />

      <Text>Numéro de téléphone</Text>

      <TextInput
        style={styles.input}
        placeholder="Votre téléphone"
        keyboardType="phone-pad"
        value={telephone}
        onChangeText={setTelephone}
      />

      <Pressable
        style={styles.button}
        onPress={() => setMessage(
          'Modification simulée réussie.'
        )}
      >
        <Text style={styles.buttonText}>Modifier le profil</Text>
      </Pressable>

      <Text style={styles.message}>{message}</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.replace({
          pathname: '/home',
          params: { role }
        })}
      >
        <Text style={styles.buttonText}>Retour à l'accueil</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 50,
    backgroundColor: '#F5F7FA',
  },
  avatar: {
    fontSize: 65,
    textAlign: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  role: {
    textAlign: 'center',
    marginVertical: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    padding: 12,
    marginTop: 8,
    marginBottom: 15,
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
  message: {
    color: 'green',
    textAlign: 'center',
    marginTop: 10,
  },
});