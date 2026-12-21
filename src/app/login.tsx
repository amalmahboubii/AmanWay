import { useState } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet
} from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();

  const [telephone, setTelephone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Parent');
  const [message, setMessage] = useState('');

  const roles = [
    'Parent',
    'Chauffeur',
    'Établissement',
    'Administrateur'
  ];

  const connexion = () => {
    if (!telephone.trim() || !password.trim()) {
      setMessage('Veuillez remplir tous les champs.');
      return;
    }

    router.replace({
      pathname: '/home',
      params: { role }
    });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>🚌 AmanWay</Text>
      <Text style={styles.title}>Connexion</Text>

      <TextInput
        style={styles.input}
        placeholder="Numéro de téléphone"
        keyboardType="phone-pad"
        value={telephone}
        onChangeText={setTelephone}
      />

      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.label}>Choisir un rôle (démo)</Text>

      {roles.map((item) => (
        <Pressable
          key={item}
          onPress={() => setRole(item)}
          style={[
            styles.roleButton,
            role === item && styles.active
          ]}
        >
          <Text>{item}</Text>
        </Pressable>
      ))}

      <Pressable style={styles.button} onPress={connexion}>
        <Text style={styles.buttonText}>Se connecter</Text>
      </Pressable>

      <Text style={styles.message}>{message}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F5F7FA',
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0F2742',
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  roleButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
  active: {
    backgroundColor: '#FFC107',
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
    color: '#B00020',
    textAlign: 'center',
    marginTop: 10,
  },
});