import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [agua, setAgua] = useState<number>(0);

  const [darkMode, setDarkMode] = useState<boolean>(false);

  const meta = 2500;

  const metaAtingida = agua >= meta;

  function adicionarAgua(): void {
    setAgua(agua + 250);
  }

  function removerAgua(): void {
    if (agua >= 250) {
      setAgua(agua - 250);
    }
  }

  function resetar(): void {
    setAgua(0);
  }

  return (

    <View
      style={[ styles.container, darkMode ? styles.darkContainer : styles.lightContainer ]}>

      <View style={[styles.box, metaAtingida && styles.metaBox ]}>

        <Text style={[styles.titulo, darkMode ? styles.darkText : styles.lightText ]}>
          💧Controle de Água💧
        </Text>

        <Text style={[ styles.diaria, darkMode ? styles.darkText : styles.lightText ]} >
          Meta diária: {meta} ml
        </Text>

        <Text style={[ styles.status, metaAtingida ? styles.metaAtingidaTexto : styles.metaNaoAtingidaTexto ]} >
          {metaAtingida ? 'Meta atingida!' : 'Continue bebendo água'}
        </Text>

        <Text style={[ styles.valor, darkMode ? styles.darkText : styles.lightText ]}>
          {agua} ml
        </Text>

        <TouchableOpacity style={[ styles.buttonbeber, darkMode ? styles.darkButtonbeber : styles.lightButtonbeber ]}
          onPress={adicionarAgua} >
          <Text style={styles.text}> Beber Água </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[ styles.buttonremover, darkMode ? styles.darkButtonremover : styles.lightButtonremover ]}
          onPress={removerAgua} >

          <Text style={styles.text}> Remover Água</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[ styles.button1, darkMode ? styles.darkButton1 : styles.lightButton1 ]}
          onPress={resetar} >

          <Text style={styles.text}> Resetar Água </Text>
        </TouchableOpacity>

       
        <TouchableOpacity style={[ styles.button2, darkMode ? styles.darkButton2 : styles.lightButton2 ]}
          onPress={() => setDarkMode(!darkMode)} >

          <Text style={styles.text}> Trocar Tema </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    padding: 10,
  },

  valor: {
    fontSize: 25,
    fontWeight: 'bold',
  },

  diaria: {
    fontWeight: 'bold',
    fontSize: 18,
  },

  status: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  metaAtingidaTexto: {
    color: '#79009e',
  },

  metaNaoAtingidaTexto: {
    color: '#2e0241',
  },

  buttonbeber: {
    paddingVertical: 12,
    paddingHorizontal: 55,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonremover: {
    paddingVertical: 12,
    paddingHorizontal: 45,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  button1: {
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  button2: {
    paddingVertical: 12,
    paddingHorizontal: 53,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  lightButtonbeber: {
    backgroundColor: '#8e31d0',
  },

  lightButtonremover: {
    backgroundColor: '#8e31d0',
  },

  lightButton1: {
    backgroundColor: '#9500ff',
  },

  lightButton2: {
    backgroundColor: '#4e0f7b',
  },

  darkButtonbeber: {
    backgroundColor: '#5a0d91',
  },

  darkButtonremover: {
    backgroundColor: '#5a0d91',
  },

  darkButton1: {
    backgroundColor: '#7000c0',
  },

  darkButton2: {
    backgroundColor: '#2d0648',
  },

  box: {
    backgroundColor: '#ddaffd',
    padding: 20,
    borderRadius: 40,
    borderColor: '#000',
    gap: 10,
    alignItems: 'center',
  },

  metaBox: {
    backgroundColor: '#843bb9',
  },

  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  darkContainer: {
    backgroundColor: '#42195e',
  },

  lightContainer: {
    backgroundColor: '#ecd5fc',
  },

  darkText: {
    color: '#FFFFFF',
  },

  lightText: {
    color: '#000000',
  },

});