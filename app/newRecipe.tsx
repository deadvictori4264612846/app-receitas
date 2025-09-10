import { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { Link } from 'expo-router';

export default function NewRecipeScreen() {
  const [nome, setNome] = useState('');

  function salvarReceita() {
    if (!nome.trim()) {
      Alert.alert('Erro', 'Digite o nome da receita.');
      return;
    }


    Alert.alert('Sucesso', `Receita "${nome}" adicionada!`);

    setNome(''); 
  }

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Adicionar Nova Receita
      </Text>

      <TextInput
        placeholder="Digite o nome da receita"
        value={nome}
        onChangeText={setNome}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginBottom: 20,
          borderRadius: 8,
        }}
      />

      <Button title="Salvar Receita" onPress={salvarReceita} />

      <View style={{ marginTop: 20 }}>
        <Link href="/recipes" asChild>
          <Button title="Voltar para Receitas" />
        </Link>
      </View>
    </View>
  );
}