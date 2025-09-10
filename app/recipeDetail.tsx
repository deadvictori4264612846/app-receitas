import { View, Text, Button } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';

export default function RecipeDetailScreen() {
  const { id, nome } = useLocalSearchParams<{ id: string; nome: string }>();

  return (
    <View style={{ flex: 1, padding: 32, justifyContent: 'center' }}>
      <Text style={{ fontSize: 32, marginBottom: 18 }}>
        Detalhes da Receita
      </Text> Bolo Macio com cobertura cristalizada e crocante.

      <Text style={{ fontSize: 14, marginBottom: 10 }}>
        ID: {id}
      </Text> 
      <Text style={{ fontSize: 18, marginBottom: 20 }}>
        Nome: {nome}
      </Text>    
      Receita: Pegue a massa pronta e bata na batedeira com 5 ovos, leite, margarina e uma pitada de sal. Bata até a massa ficar homgênea, unte a forma e deixe assar a 180 graus por 50min. 

      <Link href="/recipes" asChild>
        <Button title="Voltar para Receitas" />
      </Link>
    </View>
  );
}