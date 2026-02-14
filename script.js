import { View, Text, Button } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Divisor de Times ⚽</Text>

      <Button
        title="Dividir Times"
        onPress={() => alert('Funcionou!')}
      />
    </View>
  );
}

// Função para dividir jogadores em dois times
function dividirTimes(jogadores) {
  let timeA = [];
  let timeB = [];

  jogadores.forEach((jogador, index) => {
    index % 2 === 0
      ? timeA.push(jogador)
      : timeB.push(jogador);
  });

  return { timeA, timeB };
}
