import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Alert} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useState,useEffect } from 'react';
import * as Location from 'expo-location';

export default function App() {

  const [address, setAddress] = useState('');
  const [location, setLocation] = useState(null);
  const [region, setRegion] = useState(null);


  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required.');
        return;
      }

      let pos = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = pos.coords;

      setLocation({ latitude, longitude });
      setRegion({
        latitude,
        longitude,
        latitudeDelta: 0.0322,
        longitudeDelta: 0.0221,
      });
    })();
  }, []);

  const findAddress = async () => {
    try {
      const response = await fetch(
        `https://geocode.maps.co/search?q=${encodeURIComponent(address)}&api_key=68cc2b7485386686786024rzv3ba1f0`
      );

      const data = await response.json();

      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);

        setLocation({latitude: lat, longitude: lon});
        setRegion({
          ...region,
          latitude: lat,
          longitude: lon,
        });
      } else {
        alert('Address not found');
      }
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <View style={styles.container}>
       <MapView
        style={styles.map}
        region={
          region || {
            latitude: 60.200692,
            longitude: 24.934302,
            latitudeDelta: 0.0322,
            longitudeDelta: 0.0221,
          }
        }
      >
        {location && <Marker coordinate={location} />}
      </MapView>
      <TextInput
        style={styles.input}
        placeholder="Type an address"
        value={address}
        onChangeText={setAddress}
      />
      <Button
      title="SHOW"
      onPress={findAddress}
      />
      <StatusBar style="auto" />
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
  map: {
    width: '100%',
    height: '80%',
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    padding: 8,
    margin: 10,
    width: '90%',
  }
});
