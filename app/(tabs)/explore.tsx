import { Text, View } from 'react-native';

export default function Explore() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>
        Explorar - Ivan Podesta
      </Text>

      <Text style={{ marginTop: 10, fontSize: 18 }}>
        aca se puede explorar el contenido
      </Text>
    </View>
  );
}
