import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function Apresentacao() {
  return (
    <View style={styles.container}>

      {/* Logo */}
      <Image
        source={require('../../assets/images/main-logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      {/* Descrição */}
      <Text style={styles.description}>
        O Intercanal Play é a sua plataforma completa de entretenimento digital,
        reunindo canais, conteúdos exclusivos e uma experiência moderna para você
        assistir quando e onde quiser.
      </Text>

      {/* Botão */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Começar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  logo: {
    width: 180,
    height: 180,
    marginBottom: 1,
  },

  title: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  description: {  
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});