import { useState, useEffect } from 'react';
import { FlatList, Text, View } from 'react-native';
import estilo from './components/estiloApp';


const request = async (callback) => {
  const response = await fetch('https://swapi.dev/api/people/');
  const parsed = await response.json();
  callback(parsed.results);
}

export default function App() {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    request(setRegistros);
  }, [])

  return (
    <View style={styles.container}>
      <View>
      <Text style={estilo.superior}>
        Open up App.js to start working on your app!
        </Text>
      </View>

      <FlatList
      data={registros}
      keyExtractor={(item) => item.name.toString()}
      renderItem={({item}) =>
      <Text style={estilo.item}>
        <Text>Nome: {item.name}{'/n'}</Text>
        <Text>Peso: {item.name}{'/n'}</Text>
      </Text>
      }/> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
