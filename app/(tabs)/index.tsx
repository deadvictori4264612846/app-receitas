import { View, Text, Button } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Bem-vindo ao Receitas App!
      </Text>

      {/* Navegar para a lista de receitas */}
      <Link href="/recipes" asChild>
        <Button title="Ver Receitas" />
      </Link>
    </View>
  );
}