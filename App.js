// First Section (Imports):

// JS Library imports:
// 1. Importing React to use JSX:
//import * as React from 'react';
// To use useState in the application:
import React, { useState } from 'react';
// 2. Importing React Native Core Components:
import {
  Text,
  View,
  StyleSheet,
  Pressable,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
// 3. Importing Gesture Handler API - Handles complex gestures:
import 'react-native-gesture-handler';
// 4. Importing Expo Status Bar:
import { StatusBar } from 'expo-status-bar';
// 5. Importing Navigation Container - Screen Navigation:
import { NavigationContainer } from '@react-navigation/native';
// 6. Importing Stack Navigation - Screen Navigation:
import { createStackNavigator } from '@react-navigation/stack';
// 7. Importing { Card } from '@rneui/themed':
import { Card } from '@rneui/themed';
// 8. Importing MapView from 'react-native-maps':
import MapView from 'react-native-maps';
// 9. Allows the implementation of audio playback and recording in RN application:
import { Audio } from 'expo-av';
// 10. Provides an API that allows the implementation of text to speach:
import * as Speech from 'expo-speech';

// Second Section (Variables):
// Create a variable each function can use:

let playerName = '';

// Third Section (Functions):

// Created a function to be called to play sounds:
// Each sound has its own function.

function playSound() {
  (async () => {
    try {
      await Audio.setIsEnabledAsync(true);
      // Create sound object:
      const sound = new Audio.Sound();
      await sound.loadAsync(require('./assets/wildWesternWhistlingDuel.flac'));
      // To make it loop:
      // await sound.setIsLoopingAsync(true);
      // To set volume:
      await sound.setVolumeAsync(1);
      // To make sound start playing:
      await sound.playAsync(true);
      // To unload it from memory:
      // await sound.unloadAsync();
    } catch {
      console.error(error);
    }
  })();
}

// Speach function:
const speak = () => {
  const thingToSay =
    'Hi! Come see Gaby at the Flying X Ranch in Marana, Arizona.';
  Speech.speak(thingToSay);
};

// Alert Function:

function Alert() {
  alert('What you are about to see is Mind Blowing...Proceed with CAUTION.');
}

// Each page will have its own function:

// Landing Page:

function LandingPage({ navigation }) {
  const [sound, setSound] = React.useState();

  async function playSound() {
    console.log('Loading Sound');
    const { sound } = await Audio.Sound.createAsync(
      require('./assets/wildWesternWhistlingDuel.flac')
    );
    setSound(sound);

    console.log('Playing Sound');
    await sound.playAsync();
  }

  React.useEffect(() => {
    return sound
      ? () => {
          console.log('Unloading Sound');
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);
  // Pressable will play a sound file on press:
  return (
    <SafeAreaView style={styles.containerOne}>
      <View style={styles.containerTwo}>
        <ImageBackground
          source={require('./assets/wanted.jpg')}
          resizeMode="cover"
          style={styles.backgroundImage}>
          <Pressable onPress={playSound} style={styles.buttonFour}>
            <Text style={styles.buttonText}>WHISTLE</Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Welcome')}
            style={styles.buttonFour}>
            <Text style={styles.buttonText}>READY?</Text>
          </Pressable>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

// Welcome Page:

function WelcomePage({ navigation }) {
  const [userName, setUserName] = useState('');
  playerName = userName;
  // Pressable will play a sound file on press:
  return (
    <SafeAreaView style={styles.containerFour}>
      <View style={styles.containerTwo}>
        <Text style={styles.paragraph}>Hello! What is your name?</Text>
        <TextInput
          style={styles.input}
          value={userName}
          onChangeText={(userName) => setUserName(userName)}
          placeholder={'Your Name Here'}
        />
        <Text>Confirming Name:</Text>
        <Text>{userName}</Text>
        <Pressable
          onPress={() => navigation.navigate('Opening')}
          style={styles.buttonThree}>
          <Text style={styles.buttonText}>START</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

// Opening Page:

function OpeningPage({ navigation }) {
  return (
    // SafeAreaView, renders content within a safe area (within screen size).
    // Then utilizes a RN Core Component View, equivalent of an HTML Div, used as a container:
    // Then utilizes a RN Core Component ImageBackground, to use an image as a background.
    // Then utilizes a RN Core Component Pressable, to create a button with navigation.
    // Then utilizes a RN Core Component Text, equivalent of a p tag in HTML, for text.
    <SafeAreaView style={styles.containerOne}>
      <View style={styles.containerTwo}>
        <ImageBackground
          source={require('./assets/horse.jpg')}
          resizeMode="cover"
          style={styles.backgroundImage}>
          <Text style={styles.paragraph}>{Alert()}</Text>
          <Text style={styles.nameText}>Welcome, {playerName}</Text>
          <Pressable
            onPress={() => navigation.navigate('Main')}
            style={styles.buttonOne}>
            <Text style={styles.buttonText}>GET STARTED</Text>
          </Pressable>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

// Main Page:

function MainPage({ navigation }) {
  return (
    // ScrollView, to enable scrolling.
    // Then utilizes the Card library, dot notation to access components (render components within a card).
    // Then utilizes a RN Core Component Image, to use an image on the foreground.
    <ScrollView>
      <SafeAreaView style={styles.containerOne}>
        <View style={styles.containerTwo}>
          <Card>
            <Card.Title>Arabian Horse</Card.Title>
            <Card.Divider />
            <Card.Image
              style={styles.image}
              source={require('./assets/desert.jpg')}
            />
            <Text style={styles.paragraph}>
              What do you get when you mix an Arabian Horse with a...
            </Text>
          </Card>
          <Card>
            <Card.Title>Quarter Horse</Card.Title>
            <Card.Divider />
            <Card.Image
              style={styles.image}
              source={require('./assets/horses.jpg')}
            />
            <Text style={styles.paragraph}>...Quarter Horse?</Text>
            <Pressable
              onPress={() => navigation.navigate('Answer')}
              style={styles.buttonTwo}>
              <Text style={styles.buttonText}>ANSWER</Text>
            </Pressable>
          </Card>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
}

// Answer Page:

function AnswerPage({ navigation }) {
  return (
    <SafeAreaView style={styles.containerOne}>
      <View style={styles.containerTwo}>
        <ImageBackground
          source={require('./assets/gaby.jpg')}
          resizeMode="cover"
          style={styles.backgroundImage}>
          <Pressable
            onPress={() => navigation.navigate('Landing')}
            style={styles.buttonThree}>
            <Text style={styles.buttonText}>AGAIN?</Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Location')}
            style={styles.buttonThree}>
            <Text style={styles.buttonText}>LOCATION</Text>
          </Pressable>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
}

// Location Page:

function LocationPage({ navigation }) {
  // MapView, to render Google Maps within the application page.
  // Pressable to play speach API:
  return (
    <SafeAreaView style={styles.containerFive}>
      <View style={styles.containerThree}>
        <Pressable onPress={speak} style={styles.buttonTwo}>
          <Text style={styles.buttonText}>LISTEN</Text>
        </Pressable>
        <MapView
          style={styles.map}
          provider="google"
          initialRegion={{
            latitude: 32.467293,
            longitude: -111.334586,
            latitudeDelta: 0.00013,
            longitudeDelta: 0.0013,
          }}
        />
      </View>
    </SafeAreaView>
  );
}

// Create Stack Navigator:
// Use in routing function.

const Stack = createStackNavigator();

// Defining a functional component:
// Returns the RN core components.
// Send's content to the app's UI.
// Routing to all screen logic lives in this main function.
// Calling the function for each page inside of this main function.

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Landing">
        <Stack.Screen name="Landing" component={LandingPage} />
        <Stack.Screen name="Welcome" component={WelcomePage} />
        <Stack.Screen name="Opening" component={OpeningPage} />
        <Stack.Screen name="Main" component={MainPage} />
        <Stack.Screen name="Answer" component={AnswerPage} />
        <Stack.Screen name="Location" component={LocationPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Fourth Section (Styling):

// Utilizing JS Objects to render CSS Styles:
// An object of nested objects with key and value pairs.

const styles = StyleSheet.create({
  containerOne: {
    flex: 1,
    justifyContent: 'center',
    padding: 2,
    backgroundColor: 'black',
  },
  containerTwo: {
    flex: 1,
    justifyContent: 'center',
  },
  containerThree: {
    flex: 1,
  },
  containerFour: {
    flex: 1,
    justifyContent: 'center',
    padding: 2,
    backgroundColor: '#DAA520',
  },
  containerFive: {
    flex: 1,
    justifyContent: 'center',
    padding: 2,
    backgroundColor: 'white',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#DAA520',
  },
  buttonText: {
    padding: 10,
    margin: 25,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#DAA520',
  },
  buttonOne: {
    position: 'relative',
    top: '70%',
    left: '25%',
    backgroundColor: '#3b2712',
    borderRadius: 10,
    textAlign: 'center',
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTwo: {
    position: 'relative',
    left: '25%',
    backgroundColor: '#3b2712',
    borderRadius: 10,
    textAlign: 'center',
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonThree: {
    position: 'relative',
    left: '25%',
    backgroundColor: '#3b2712',
    borderRadius: 10,
    textAlign: 'center',
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonFour: {
    position: 'relative',
    top: '40%',
    left: '25%',
    backgroundColor: '#3b2712',
    borderRadius: 10,
    textAlign: 'center',
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  backgroundImage: {
    flex: 1,
    maxWidth: '100%',
    height: 'auto',
    overflow: 'hidden',
  },
  image: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 400,
    width: 384,
  },
  input: {
    height: 40,
    margin: 10,
    borderWidth: 1,
    padding: 10,
  },
});
