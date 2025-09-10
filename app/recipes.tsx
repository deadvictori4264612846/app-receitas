import { View, Text, Button, FlatList, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

type Receita = {
  id: string;
  nome: string;
};

export default function RecipesScreen() {
  const receitas: Receita[] = [
    { id: '1', nome: 'Bolo de Chocolate' },
    { id: '2', nome: 'Bolo de moraungo' },
    { id: '3', nome: 'Bem casado' },
  ];

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 15 }}>Minhas Receitas</Text>

      <FlatList
        data={receitas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: '/recipeDetail',
              params: { id: item.id, nome: item.nome },
            }}
            asChild
          >
            <TouchableOpacity
              style={{
                padding: 15,
                marginBottom: 10,
                backgroundColor: '#eee',
                borderRadius: 8,
              }}
            >
              <Text>{item.nome}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />

      <Link href="/newRecipe" asChild>
        <Button title="Adicionar Nova Receita" />
      </Link>
    </View>
  );
}