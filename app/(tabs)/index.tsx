import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Switch,
  StyleSheet,
} from 'react-native';

export default function Index() {
  const [isLoading, setIsLoading] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [text, setText] = useState('');

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const showAlert = () => {
    Alert.alert('Alerta', 'Você pressionou o botão!');
  };

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo ao AppOne!</Text>
        
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={styles.image}
        />
        
        <TextInput
          style={styles.textInput}
          onChangeText={setText}
          value={text}
          placeholder="Digite algo..."
        />
        
        <View style={styles.alert}>
          <Button title="Mostrar Alerta" onPress={showAlert}/>
        </View>
        
        <TouchableOpacity style={styles.customButton} onPress={simulateLoading}>
          <Text style={styles.customButtonText}>
            {isLoading ? 'Carregando...' : 'Simular Loading'}
          </Text>
        </TouchableOpacity>
        
        {isLoading && <ActivityIndicator size="large" color="#0000ff" />}
        
        <View style={styles.switchContainer}>
          <Text>Switch: {isEnabled ? 'ON' : 'OFF'}</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
            onValueChange={toggleSwitch}
            value={isEnabled}
          />
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  textInput: {
    height: 40,
    width: '100%',
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  customButton: {
    backgroundColor: '#2196f3',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    height: 45,
  },
  customButtonText: {
    color: 'white',
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  alert: {
    padding: 10,
    marginBottom: 20,
  }
});