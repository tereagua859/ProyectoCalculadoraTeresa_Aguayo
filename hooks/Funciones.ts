import { useState } from 'react';
import { Alert, LayoutAnimation, Platform } from 'react-native';


// Habilitar LayoutAnimation en Android
if (Platform.OS === 'android') {
  // UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

// Función para animar el layout
const animarLayout = () => {
  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
};

const calcular = (expresion: string): number | string => {
  let tokens = expresion.trim().split(' ');
  if (['+', '-', '*', '/'].includes(tokens[tokens.length - 1])) {
    tokens.pop();
  }

  const numeros: number[] = [];
  const ops: string[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token === '') continue;
    if (!isNaN(parseFloat(token))) {
      numeros.push(parseFloat(token));
    } else if (['+', '-', '*', '/'].includes(token)) {
      while (ops.length > 0 && precedencia(ops[ops.length - 1]) >= precedencia(token)) {
        aplicarOperacion(numeros, ops);
      }
      ops.push(token);
    } else {
        return 'Error de sintaxis';
    }
  }

  while (ops.length > 0) {
    aplicarOperacion(numeros, ops);
  }

  if (numeros.length === 1 && !isNaN(numeros[0])) {
    return numeros[0];
  } else {
    return 'Error de sintaxis';
  }
};

const precedencia = (op: string): number => {
  if (op === '+' || op === '-') {
    return 1;
  }
  if (op === '*' || op === '/') {
    return 2;
  }
  return 0;
};

const aplicarOperacion = (numeros: number[], ops: string[]) => {
  const op = ops.pop();
  const derecha = numeros.pop();
  const izquierda = numeros.pop();

  if (izquierda === undefined || derecha === undefined || op === undefined) {
      return;
  }

  switch (op) {
    case '+':
      numeros.push(izquierda + derecha);
      break;
    case '-':
      numeros.push(izquierda - derecha);
      break;
    case '*':
      numeros.push(izquierda * derecha);
      break;
    case '/':
      if (derecha === 0) {
        numeros.push(NaN); // Indicate division by zero
      } else {
        numeros.push(izquierda / derecha);
      }
      break;
  }
};


// Función principal
export const usoCalculadora = () => {
  const [display, setDisplay] = useState<string>('0');
  const [resultado, setResultado] = useState<string>('');

  // Función para limitar la cantidad de números
  const funcionNumero = (n: number) => {
    animarLayout();
    const numeroActual = display.replace(/\D/g, '');
    if (numeroActual.length >= 50) {
      return;
    }
    setDisplay(prev => (prev === '0' ? String(n) : prev + n));
  };

  

  // Función para limpiar la pantalla
  const funcionLimpiar = () => {
    animarLayout();
    setDisplay('0');
    setResultado('');
  };

  // Función para agregar operadores
  const funcionOperadores = (op: string) => {
    animarLayout();
    setDisplay(prev => {
      const ultimoCaracter = prev.trim().slice(-1);
      if (['+', '-', '*', '/'].includes(ultimoCaracter)) {
        return prev;
      }
      return prev + ' ' + op + ' ';
    });
  };

  // Función para calcular el resultado
  const funcionCalcular = () => {
    animarLayout();
    const resultadoFinal = calcular(display);
    if (resultadoFinal === 'Error de sintaxis') {
        setResultado('Error de sintaxis');
    } else if (isNaN(resultadoFinal as number)) {
        setResultado('Error: División por cero');
    } else {
        let resultadoString = String(resultadoFinal);
        if (typeof resultadoFinal === 'number' && !Number.isInteger(resultadoFinal)) {
            resultadoString = resultadoFinal.toFixed(2);
        }
        if (resultadoString.length > 15) {
            resultadoString = resultadoString.substring(0, 15);
        }
        setResultado(resultadoString);
    }
  };

  return {
    display,
    resultado,
    funcionNumero,
    funcionLimpiar,
    funcionOperadores,
    funcionCalcular,
  };
};