import { StyleSheet } from 'react-native';
import { colores } from '../constants/Colors';

export const globalStyles = StyleSheet.create({

  contenedorCalculadora: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: colores.contenedor,
  },

  
  Display: {
    backgroundColor: colores.display,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    height: 150,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

resultadoContainer: {
  minHeight: 30,
  justifyContent: 'flex-end',
  alignItems: 'flex-end',
  width: '100%',
},

operacionContainer: {
  flex: 1,
  justifyContent: 'flex-end',
  alignItems: 'flex-end',
  width: '100%',
},


verTexto: {
  fontSize: 60,
  fontWeight: 'bold',
  color: colores.texto,
  textAlign: 'right',
  flex: 1,
  flexShrink: 1,
},


  verResultado: {
    fontSize: 40,
    color: colores.resultado,
    marginTop: 5,
  },


  fila: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },

  filaBotones: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },

  boton: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 40,
    margin: 8,
    fontSize: 30,
    backgroundColor: colores.colorBoton,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },


  botonC: {
    backgroundColor: colores.botonC,
  },

  botonBorrar: {
    backgroundColor: colores.botonBorrar,
  },

  botonPorcentaje: {
    backgroundColor: colores.botonesOperador,
  },

  botonOperacion: {
    backgroundColor: colores.botonesOperador,
  },

  botonCalcular: {
    backgroundColor: colores.primario,
    borderRadius: 20,
  },
});