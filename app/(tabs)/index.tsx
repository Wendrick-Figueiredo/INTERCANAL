import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>

      {/* IMAGEM CENTRALIZADA */}
      <Image
        source={require('../../assets/images/incone.png')}
        style={styles.image}
        resizeMode="contain"
      />

      {/* CONTEÚDO POR CIMA */}
      <View style={styles.overlay}>

        <Text style={styles.title}>Bem-vindo 👋</Text>

        <TextInput
          placeholder="Usuário"
          placeholderTextColor="#ccc"
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#ccc"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // 👇 AGORA FUNCIONA width/height
  image: {
    position: 'absolute',
    width: 250,
    height: 250,
    opacity: 0.5, // deixa como fundo leve
  },

  overlay: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 30,
  },

  input: {
    width: '100%',
    height: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    paddingHorizontal: 15,
    color: '#fff',
    marginBottom: 15,
  },

  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});