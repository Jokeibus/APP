import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './index.styles';

export default function App() {
  const [jogador, setJogador] = useState('');
  const [jogadores, setJogadores] = useState<string[]>([]);
  const [timeA, setTimeA] = useState<string[]>([]);
  const [timeB, setTimeB] = useState<string[]>([]);

  function adicionarJogador() {
    if (jogador.trim() === '') return;

    setJogadores([...jogadores, jogador]);
    setJogador('');
  }

  function dividirTimes() {
    let a: string[] = [];
    let b: string[] = [];

    jogadores.forEach((nome, index) => {
      index % 2 === 0 ? a.push(nome) : b.push(nome);
    });

    setTimeA(a);
    setTimeB(b);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Divisor de Times ⚽</Text>

      <TextInput
        placeholder="Nome do jogador"
        placeholderTextColor="#999"
        value={jogador}
        onChangeText={setJogador}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={adicionarJogador}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={dividirTimes}>
        <Text style={styles.buttonText}>Dividir Times</Text>
      </TouchableOpacity>

      <Text style={styles.subtitle}>Time A:</Text>
      {timeA.map((j, i) => (
        <Text key={i} style={styles.player}>{j}</Text>
      ))}

      <Text style={styles.subtitle}>Time B:</Text>
      {timeB.map((j, i) => (
        <Text key={i} style={styles.player}>{j}</Text>
      ))}
    </View>
  );
}
