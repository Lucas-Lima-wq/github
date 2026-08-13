import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  Pressable, Image, Alert, ScrollView
} from 'react-native';
import api from './src/services/api';

export default function App() {
  const [usuario, setUsuario] = useState('');
  const [perfil, setPerfil] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function pesquisar() {
    if (!usuario.trim()) {
      Alert.alert('Atenção', 'Digite um usuário.');
      return;
    }

    try {
      setCarregando(true);
      const resposta = await api.get(usuario.trim());
      setPerfil(resposta.data);
    } catch {
      setPerfil(null);
      Alert.alert('Erro', 'Usuário não encontrado.');
    } finally {
      setCarregando(false);
    }
  }

  function limpar() {
    setUsuario('');
    setPerfil(null);
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('./assets/github-white-icon.png')}
          style={styles.logo}
        />
        <View>
          <Text style={styles.titulo}>GitHub</Text>
          <Text style={styles.subtitulo}>Encontre perfis do GitHub</Text>
        </View>
      </View>

      <Text style={styles.label}>Pesquisar usuário</Text>

      <View style={styles.busca}>
        <TextInput
          style={styles.input}
          placeholder="ex: torvalds"
          placeholderTextColor="#888"
          value={usuario}
          onChangeText={setUsuario}
          autoCapitalize="none"
          onSubmitEditing={pesquisar}
        />

        <Pressable style={styles.botao} onPress={pesquisar} disabled={carregando}>
          <Text style={styles.botaoTexto}>
            {carregando ? '...' : 'Buscar'}
          </Text>
        </Pressable>
      </View>

      {!perfil && !carregando && (
        <View style={styles.inicial}>
          <Text style={styles.tituloInicial}>Pesquise um perfil</Text>
          <Text style={styles.textoInicial}>
            Digite um usuário do GitHub para ver suas informações.
          </Text>
        </View>
      )}

      {perfil && (
        <View style={styles.card}>
          <View style={styles.perfil}>
            <Image source={{ uri: perfil.avatar_url }} style={styles.avatar} />

            <View>
              <Text style={styles.nome}>
                {perfil.name || 'Nome não informado'}
              </Text>
              <Text style={styles.login}>@{perfil.login}</Text>
              <Text style={styles.id}>ID #{perfil.id}</Text>
            </View>
          </View>

          <Text style={styles.secao}>Sobre</Text>
          <Text style={styles.texto}>
            {perfil.bio || 'Sem biografia.'}
          </Text>

          <View style={styles.estatisticas}>
            <View style={styles.numeroBox}>
              <Text style={styles.numero}>{perfil.followers}</Text>
              <Text>Seguidores</Text>
            </View>

            <View style={styles.numeroBox}>
              <Text style={styles.numero}>{perfil.following}</Text>
              <Text>Seguindo</Text>
            </View>

            <View style={styles.numeroBox}>
              <Text style={styles.numero}>{perfil.public_repos}</Text>
              <Text>Repos.</Text>
            </View>
          </View>

          <Text style={styles.info}>
            {perfil.location || 'Localização não informada'}
          </Text>

          <Text style={styles.info}>
            {perfil.company || 'Empresa não informada'}
          </Text>

          <Pressable style={styles.limpar} onPress={limpar}>
            <Text style={styles.botaoTexto}>Nova pesquisa</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: 'black',
  },
  container: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 35,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  titulo: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: 'white',
  },
  label: {
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  busca: {
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginRight: 8,
  },
  botao: {
    backgroundColor: '#222',
    paddingHorizontal: 18,
    borderRadius: 12,
    justifyContent: 'center',
  },
  botaoTexto: {
    color: 'white',
    fontWeight: 'bold',
  },
  inicial: {
    alignItems: 'center',
    marginTop: 50,
    padding: 20,
  },
  tituloInicial: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  textoInicial: {
    color: '#888',
    textAlign: 'center',
  },
  card: {
    marginTop: 28,
    padding: 20,
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: 20,
  },
  perfil: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    marginRight: 15,
  },
  nome: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
  },
  login: {
    color: 'white',
    marginTop: 4,
  },
  id: {
    color: '#aaa',
    marginTop: 5,
    fontSize: 12,
  },
  secao: {
    color: 'white',
    fontWeight: 'bold',
    marginTop: 22,
    marginBottom: 6,
  },
  texto: {
    color: 'white',
    lineHeight: 20,
  },
  estatisticas: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    borderRadius: 14,
    marginTop: 20,
    padding: 15,
  },
  numeroBox: {
    alignItems: 'center',
  },
  numero: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
  },
  info: {
    color: '#ccc',
    marginTop: 14,
  },
  limpar: {
    height: 45,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
});
