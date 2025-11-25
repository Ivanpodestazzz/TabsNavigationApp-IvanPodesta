import { Text, View } from 'react-native';

export default function Profile() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>
        Mi Perfil - Ivan Podesta
      </Text>

      <Text style={{ marginTop: 10, fontSize: 18 }}>
        Email: podesstalo1@gmail.com
      </Text>

      <Text style={{ marginTop: 10, fontSize: 18 }}>
        Carrera: Ingeniería en Informática "enfasis analisis de sistemas"
      </Text>
    </View>
  );
}
