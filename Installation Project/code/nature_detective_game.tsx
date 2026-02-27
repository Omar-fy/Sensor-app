import React, { useState, useEffect } from 'react';
import { Star, Award, Zap, Heart, TreePine, Droplets, Sun, Wind, Volume2, Camera, BookOpen, Trophy } from 'lucide-react';

const NatureDetectiveGame = () => {
  const [currentScene, setCurrentScene] = useState('welcome');
  const [gameState, setGameState] = useState({
    badges: [],
    points: 0,
    level: 1,
    missions: 0,
    discoveries: [],
    secretUnlocked: false,
    readings: [],
    adventureCount: 0
  });
  const [showBadges, setShowBadges] = useState(false);
  const [showSecretGame, setShowSecretGame] = useState(false);
  const [showReadings, setShowReadings] = useState(false);
  
  // Doodle Canvas State
  const canvasRef = React.useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);

  // Generate mock sensor readings
  const generateReading = () => {
    const locations = ['My Park', 'School Yard', 'Backyard', 'The River', 'Forest Trail'];
    const weather = ['Sunny', 'Cloudy', 'Rainy', 'Windy', 'Partly Cloudy'];
    const observations = [
      'Saw 3 birds in the trees',
      'Found a cool bug under a rock',
      'The flowers are blooming',
      'Heard lots of bird songs',
      'Noticed new leaves on the trees',
      'Saw a butterfly on a flower',
      'The grass is very green today',
      'Found animal tracks in the dirt',
      'Clouds look like cotton candy',
      'The wind was blowing the trees'
    ];
    
    return {
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      location: locations[Math.floor(Math.random() * locations.length)],
      temperature: (15 + Math.random() * 15).toFixed(1) + '°C',
      humidity: (60 + Math.random() * 30).toFixed(0) + '%',
      sound: (30 + Math.random() * 40).toFixed(0) + ' dB',
      weather: weather[Math.floor(Math.random() * weather.length)],
      observation: observations[Math.floor(Math.random() * observations.length)]
    };
  };

  const ReadingsPage = () => (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full border-8 border-blue-400 max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-black text-blue-700">My Readings</h2>
          <button
            onClick={() => setShowReadings(false)}
            className="bg-red-500 text-white px-4 py-2 rounded-full font-bold"
          >
            Close
          </button>
        </div>
        
        {gameState.readings.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-xl font-bold text-gray-700 mb-2">No readings yet!</p>
            <p className="text-gray-600">Complete missions to collect data!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {gameState.readings.map((reading, idx) => (
              <div key={idx} className="bg-blue-50 rounded-xl p-4 border-4 border-blue-300">
                <h3 className="text-xl font-black text-blue-700 mb-2">{reading.location}</h3>
                <p className="text-sm text-gray-600 mb-3">{reading.date}</p>
                
                <div className="space-y-2">
                  <div className="bg-red-100 rounded p-3">
                    <p className="font-bold text-gray-700">Temperature</p>
                    <p className="text-xl font-black text-red-700">{reading.temperature}</p>
                  </div>
                  
                  <div className="bg-blue-100 rounded p-3">
                    <p className="font-bold text-gray-700">Humidity</p>
                    <p className="text-xl font-black text-blue-700">{reading.humidity}</p>
                  </div>
                  
                  <div className="bg-green-100 rounded p-3">
                    <p className="font-bold text-gray-700">Sound</p>
                    <p className="text-xl font-black text-green-700">{reading.sound}</p>
                  </div>
                  
                  <div className="bg-purple-100 rounded p-3">
                    <p className="font-bold text-gray-700">Weather</p>
                    <p className="text-lg font-bold text-purple-700">{reading.weather}</p>
                  </div>
                  
                  <div className="bg-yellow-100 rounded p-3">
                    <p className="font-bold text-gray-700">My Note</p>
                    <p className="text-gray-800">{reading.observation}</p>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="bg-green-100 rounded-xl p-4 text-center">
              <p className="font-bold text-gray-700">Total: {gameState.readings.length} readings</p>
              <p className="text-sm text-gray-600 mt-1">
                {3 - gameState.adventureCount} more adventures until reset
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ctx = canvas.getContext('2d');
    ctx.lineTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const SecretGamePage = () => (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 rounded-3xl p-8 max-w-3xl w-full border-8 border-yellow-400 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-black text-white">🎨 SECRET DOODLE STUDIO!</h2>
          <button
            onClick={() => setShowSecretGame(false)}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold text-xl"
          >
            Close
          </button>
        </div>
        
        <div className="bg-white rounded-2xl p-6 mb-4">
          <div className="mb-4">
            <p className="text-2xl font-black text-purple-700 text-center mb-4">
              Draw Your Nature Adventures! 🌳
            </p>
            
            {/* Color Picker */}
            <div className="flex gap-3 justify-center mb-4 flex-wrap">
              {['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#8B4513', '#90EE90'].map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-12 h-12 rounded-full border-4 ${color === c ? 'border-white shadow-xl scale-110' : 'border-gray-300'}`}
                  style={{backgroundColor: c}}
                />
              ))}
            </div>
            
            {/* Brush Size */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="font-bold text-gray-700">Brush Size:</span>
              <button onClick={() => setBrushSize(2)} className={`px-4 py-2 rounded-lg font-bold ${brushSize === 2 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>Small</button>
              <button onClick={() => setBrushSize(5)} className={`px-4 py-2 rounded-lg font-bold ${brushSize === 5 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>Medium</button>
              <button onClick={() => setBrushSize(10)} className={`px-4 py-2 rounded-lg font-bold ${brushSize === 10 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>Large</button>
            </div>
          </div>
          
          {/* Canvas */}
          <div className="bg-white border-8 border-purple-400 rounded-xl overflow-hidden mb-4">
            <canvas
              ref={canvasRef}
              width={600}
              height={400}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className="cursor-crosshair w-full"
              style={{touchAction: 'none'}}
            />
          </div>
          
          {/* Controls */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={clearCanvas}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 px-8 rounded-2xl font-bold text-lg border-4 border-white shadow-xl hover:scale-105 transition-transform"
            >
              🗑️ Clear Canvas
            </button>
          </div>
        </div>
        
        <div className="bg-yellow-200 rounded-2xl p-4 border-4 border-yellow-500">
          <p className="text-center text-lg font-bold text-gray-800">
            🎨 Draw animals, plants, or anything you see in nature! 🌈
          </p>
        </div>
      </div>
    </div>
  );

  const badges = {
    temperature: { name: 'Temperature Tracker', icon: '🌡️', desc: 'You can measure hot and cold!' },
    water: { name: 'Water Wizard', icon: '💧', desc: 'You understand humidity!' },
    sound: { name: 'Sound Sleuth', icon: '🔊', desc: 'You can measure noise!' },
    observer: { name: 'Super Observer', icon: '👀', desc: 'You notice everything!' },
    explorer: { name: 'Nature Explorer', icon: '🌳', desc: 'You explored a location!' },
    scientist: { name: 'Junior Scientist', icon: '🔬', desc: 'You collected real data!' },
    helper: { name: 'Earth Helper', icon: '🌍', desc: 'You help protect nature!' }
  };

  const scenes = {
    welcome: {
      title: '🎮 Welcome Nature Detective!',
      text: 'Hi there! I am Sparky the Firefly! I need YOUR help!\n\nAnimals and plants are trying to tell us something important. But we need to collect clues to understand them.\n\nWill you be my Nature Detective partner? We will go on fun missions together!\n\nYou will earn cool badges and level up as you learn!',
      choices: [
        { text: '🌟 Yes! Let me be a Nature Detective!', next: 'choose_avatar', points: 10 },
        { text: '📚 Tell me more first', next: 'learn_more' }
      ]
    },
    
    choose_avatar: {
      title: '🎨 Pick Your Detective Avatar!',
      text: 'Every great detective needs a cool look! Pick your favorite nature buddy to be your avatar:\n\n🦊 Freddy Fox - Clever and Quick\n🐻 Bella Bear - Strong and Brave  \n🦉 Ollie Owl - Wise and Watchful\n🐰 Ruby Rabbit - Fast and Friendly',
      choices: [
        { text: '🦊 I choose Freddy Fox!', next: 'mission_start', points: 5, badge: 'explorer' },
        { text: '🐻 I choose Bella Bear!', next: 'mission_start', points: 5, badge: 'explorer' },
        { text: '🦉 I choose Ollie Owl!', next: 'mission_start', points: 5, badge: 'explorer' },
        { text: '🐰 I choose Ruby Rabbit!', next: 'mission_start', points: 5, badge: 'explorer' }
      ]
    },

    mission_start: {
      title: '🎯 Your First Mission!',
      text: 'Awesome! Now you are officially a Nature Detective!\n\nYour first mission is to learn the THREE super skills all detectives need:\n\n1️⃣ Measuring Temperature (hot or cold)\n2️⃣ Checking Humidity (water in the air)\n3️⃣ Listening to Sounds (noise levels)\n\nWhich skill do you want to learn first?',
      choices: [
        { text: '🌡️ Learn about Temperature!', next: 'temp_lesson', points: 5 },
        { text: '💧 Learn about Humidity!', next: 'humidity_lesson', points: 5 },
        { text: '🔊 Learn about Sound!', next: 'sound_lesson', points: 5 }
      ]
    },

    temp_lesson: {
      title: '🌡️ Temperature Detective Training!',
      text: 'Temperature means HOT or COLD!\n\nWhen it is HOT, you might feel sweaty. Plants might look thirsty.\nWhen it is COLD, you might need a jacket. Some animals hibernate!\n\nFUN FACT: Cities are usually HOTTER than forests because buildings and roads trap heat!\n\nHow to measure:\n📱 Weather app on phone\n🔧 DHT11 or DHT22 sensor with Arduino\n🌡️ DS18B20 waterproof sensor\n\nCongratulations! You earned the TEMPERATURE TRACKER badge!',
      choices: [
        { text: '💧 Next: Learn Humidity!', next: 'humidity_lesson', points: 10, badge: 'temperature' },
        { text: '🔊 Next: Learn Sound!', next: 'sound_lesson', points: 10, badge: 'temperature' },
        { text: '🔧 Show me Arduino setup!', next: 'arduino_temp', points: 10, badge: 'temperature' },
        { text: '🎮 Go on my first mission!', next: 'first_mission', points: 10, badge: 'temperature' }
      ]
    },

    arduino_temp: {
      title: '🔧 Arduino Temperature Sensor!',
      text: 'You can build your own temperature sensor!\n\nWHAT YOU NEED:\n🔷 Arduino Uno or ESP32 board\n🌡️ DHT22 sensor (measures temp AND humidity!)\n🔌 3 jumper wires\n💻 Computer with Arduino software\n\nCONNECTIONS:\n🔴 Red wire to 5V (power)\n⚫ Black wire to GND (ground)\n🟡 Yellow wire to Pin 2 (data)\n\nThe sensor tells Arduino the temperature!\nArduino shows it on the computer screen!\n\nAsk a grown-up or teacher to help you!',
      choices: [
        { text: '💻 See the code!', next: 'arduino_code_temp', points: 15 },
        { text: '🔙 Back to lessons', next: 'mission_start', points: 5 },
        { text: '📡 Learn about ESP32!', next: 'esp32_intro', points: 10 }
      ]
    },

    arduino_code_temp: {
      title: '💻 Arduino Code for Temperature!',
      text: 'Here is simple code to read temperature:\n\n1. Open Arduino software\n2. Install DHT library (Tools > Manage Libraries)\n3. Copy this code:\n\n#include <DHT.h>\nDHT sensor(2, DHT22);\n\nvoid setup() {\n  Serial.begin(9600);\n  sensor.begin();\n}\n\nvoid loop() {\n  float temp = sensor.readTemperature();\n  Serial.print("Temp: ");\n  Serial.println(temp);\n  delay(2000);\n}\n\n4. Click Upload!\n5. Open Serial Monitor to see temperature!',
      choices: [
        { text: '💧 Learn humidity sensor!', next: 'arduino_humidity', points: 10 },
        { text: '🔊 Learn sound sensor!', next: 'arduino_sound', points: 10 },
        { text: '🔙 Back to missions', next: 'mission_start', points: 5 }
      ]
    },

    humidity_lesson: {
      title: '💧 Humidity Detective Training!',
      text: 'Humidity means WATER IN THE AIR that you cannot see!\n\nHigh humidity feels STICKY and MUGGY. Plants love it!\nLow humidity feels DRY. Your skin might feel dry too.\n\nFUN FACT: Rivers and lakes make the air more humid. That is why plants grow better near water!\n\nHow to measure:\n📱 Weather app\n🔧 DHT22 sensor (measures temp too!)\n💧 Soil moisture sensor for plants\n\nCongratulations! You earned the WATER WIZARD badge!',
      choices: [
        { text: '🌡️ Next: Learn Temperature!', next: 'temp_lesson', points: 10, badge: 'water' },
        { text: '🔊 Next: Learn Sound!', next: 'sound_lesson', points: 10, badge: 'water' },
        { text: '🔧 Show me Arduino setup!', next: 'arduino_humidity', points: 10, badge: 'water' },
        { text: '🎮 Go on my first mission!', next: 'first_mission', points: 10, badge: 'water' }
      ]
    },

    arduino_humidity: {
      title: '🔧 Arduino Humidity Sensor!',
      text: 'The DHT22 sensor measures BOTH temperature AND humidity!\n\nSAME SETUP as temperature sensor!\n🔷 Arduino Uno or ESP32\n🌡️ DHT22 sensor\n🔌 3 wires (red to 5V, black to GND, yellow to Pin 2)\n\nThe code is similar but reads humidity too!\n\nBONUS: Add a soil moisture sensor!\n🌱 FC-28 soil sensor\n🔌 Connect to A0 pin\nIt tells you if plants need water!',
      choices: [
        { text: '💻 See the code!', next: 'arduino_code_humidity', points: 15 },
        { text: '🌱 Learn soil sensor!', next: 'soil_sensor', points: 10 },
        { text: '🔙 Back to lessons', next: 'mission_start', points: 5 }
      ]
    },

    arduino_code_humidity: {
      title: '💻 Code for Humidity!',
      text: 'Add humidity to your code:\n\n#include <DHT.h>\nDHT sensor(2, DHT22);\n\nvoid setup() {\n  Serial.begin(9600);\n  sensor.begin();\n}\n\nvoid loop() {\n  float temp = sensor.readTemperature();\n  float humid = sensor.readHumidity();\n  \n  Serial.print("Temp: ");\n  Serial.println(temp);\n  Serial.print("Humidity: ");\n  Serial.println(humid);\n  \n  delay(2000);\n}\n\nNow you see BOTH numbers!',
      choices: [
        { text: '🔊 Learn sound sensor!', next: 'arduino_sound', points: 10 },
        { text: '📡 Learn ESP32 WiFi!', next: 'esp32_intro', points: 10 },
        { text: '🔙 Back to missions', next: 'mission_start', points: 5 }
      ]
    },

    sound_lesson: {
      title: '🔊 Sound Detective Training!',
      text: 'Sound is measured in DECIBELS or dB!\n\nQUIET places have LOW numbers (30 dB is like a whisper)\nLOUD places have HIGH numbers (80 dB is like a busy road)\n\nFUN FACT: Birds and animals do not like too much noise. Loud places have fewer animals!\n\nHow to measure:\n📱 Decibel meter app\n🔧 Sound sensor module (KY-037)\n🎤 MAX4466 microphone module\n\nCongratulations! You earned the SOUND SLEUTH badge!',
      choices: [
        { text: '🌡️ Next: Learn Temperature!', next: 'temp_lesson', points: 10, badge: 'sound' },
        { text: '💧 Next: Learn Humidity!', next: 'humidity_lesson', points: 10, badge: 'sound' },
        { text: '🔧 Show me Arduino setup!', next: 'arduino_sound', points: 10, badge: 'sound' },
        { text: '🎮 Go on my first mission!', next: 'first_mission', points: 10, badge: 'sound' }
      ]
    },

    arduino_sound: {
      title: '🔧 Arduino Sound Sensor!',
      text: 'Build a sound detector!\n\nWHAT YOU NEED:\n🔷 Arduino Uno or ESP32\n🎤 Sound sensor module (KY-037 or MAX4466)\n🔌 3 jumper wires\n\nCONNECTIONS:\n🔴 VCC to 5V\n⚫ GND to GND\n🟢 OUT to A0 (analog pin)\n\nThe sensor detects sound vibrations!\nLouder sounds give bigger numbers!\n\nYou can make a noise alarm!',
      choices: [
        { text: '💻 See the code!', next: 'arduino_code_sound', points: 15 },
        { text: '💡 Add LED lights!', next: 'sound_led', points: 10 },
        { text: '🔙 Back to lessons', next: 'mission_start', points: 5 }
      ]
    },

    arduino_code_sound: {
      title: '💻 Code for Sound Sensor!',
      text: 'Code to read sound levels:\n\nint soundPin = A0;\n\nvoid setup() {\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  int soundLevel = analogRead(soundPin);\n  \n  Serial.print("Sound: ");\n  Serial.println(soundLevel);\n  \n  if (soundLevel > 500) {\n    Serial.println("LOUD!");\n  } else {\n    Serial.println("Quiet");\n  }\n  \n  delay(100);\n}\n\nThe number shows how loud it is!\nOver 500 means LOUD!',
      choices: [
        { text: '💡 Make LED respond to sound!', next: 'sound_led', points: 15 },
        { text: '📡 Learn ESP32!', next: 'esp32_intro', points: 10 },
        { text: '🔙 Back to missions', next: 'mission_start', points: 5 }
      ]
    },

    soil_sensor: {
      title: '🌱 Soil Moisture Sensor!',
      text: 'Check if plants need water!\n\nWHAT YOU NEED:\n🔷 Arduino\n🌱 FC-28 Soil Moisture Sensor\n🔌 3 wires\n\nCONNECTIONS:\n🔴 VCC to 5V\n⚫ GND to GND\n🟢 A0 to A0 pin\n\nPush the sensor into soil!\nDRY soil gives HIGH numbers\nWET soil gives LOW numbers\n\nCode:\nint soil = analogRead(A0);\nif (soil > 600) {\n  Serial.println("Plant needs water!");\n}',
      choices: [
        { text: '💡 Add more sensors!', next: 'all_sensors', points: 15 },
        { text: '📡 Learn ESP32!', next: 'esp32_intro', points: 10 },
        { text: '🔙 Back to lessons', next: 'mission_start', points: 5 }
      ]
    },

    sound_led: {
      title: '💡 Sound-Activated LED!',
      text: 'Make an LED light up when it is loud!\n\nADD:\n💡 LED light\n⚡ 220 ohm resistor\n🔌 2 more wires\n\nCONNECTIONS:\n💡 LED long leg to Pin 13 (through resistor)\n💡 LED short leg to GND\n\nCODE:\nint led = 13;\nint sound = analogRead(A0);\n\nif (sound > 500) {\n  digitalWrite(led, HIGH);\n} else {\n  digitalWrite(led, LOW);\n}\n\nLoud sounds turn LED ON!\nQuiet sounds turn LED OFF!',
      choices: [
        { text: '🌈 Add more LEDs!', next: 'multi_led', points: 15 },
        { text: '📡 Learn ESP32!', next: 'esp32_intro', points: 10 },
        { text: '🔙 Back to missions', next: 'mission_start', points: 5 }
      ]
    },

    multi_led: {
      title: '🌈 Multiple LED Levels!',
      text: 'Make different LEDs light up for different sound levels!\n\n🟢 Green LED for quiet (Pin 11)\n🟡 Yellow LED for medium (Pin 12)\n🔴 Red LED for LOUD (Pin 13)\n\nCODE:\nif (sound < 300) {\n  digitalWrite(11, HIGH); // Green\n} else if (sound < 600) {\n  digitalWrite(12, HIGH); // Yellow  \n} else {\n  digitalWrite(13, HIGH); // Red\n}\n\nYou made a sound meter with lights!',
      choices: [
        { text: '📡 Learn ESP32 WiFi!', next: 'esp32_intro', points: 15 },
        { text: '🎮 Do missions now!', next: 'first_mission', points: 10 }
      ]
    },

    esp32_intro: {
      title: '📡 Meet the ESP32!',
      text: 'ESP32 is like Arduino but with SUPERPOWERS!\n\n⚡ It has WiFi built in!\n📶 It can send data to the internet!\n🔋 It uses less battery power!\n💪 It is faster than Arduino!\n\nYou can:\n📱 Check sensors from your phone\n☁️ Save data to the cloud\n🌐 Make a website showing your data\n📊 See graphs on your computer\n\nIt costs about the same as Arduino!',
      choices: [
        { text: '📶 Learn WiFi setup!', next: 'esp32_wifi', points: 15 },
        { text: '🌐 Make a web page!', next: 'esp32_web', points: 15 },
        { text: '🔙 Back to lessons', next: 'mission_start', points: 5 }
      ]
    },

    esp32_wifi: {
      title: '📶 ESP32 WiFi Setup!',
      text: 'Connect your ESP32 to WiFi!\n\nCODE:\n#include <WiFi.h>\n\nconst char* ssid = "YourWiFiName";\nconst char* password = "YourPassword";\n\nvoid setup() {\n  WiFi.begin(ssid, password);\n  \n  while (WiFi.status() != WL_CONNECTED) {\n    delay(500);\n    Serial.print(".");\n  }\n  \n  Serial.println("WiFi Connected!");\n}\n\nNow your ESP32 is online!\nAsk a grown-up for WiFi name and password!',
      choices: [
        { text: '🌐 Make a website!', next: 'esp32_web', points: 20 },
        { text: '📊 Send data online!', next: 'esp32_data', points: 20 },
        { text: '🔙 Back to missions', next: 'mission_start', points: 5 }
      ]
    },

    esp32_web: {
      title: '🌐 ESP32 Web Server!',
      text: 'Make a website that shows your sensor data!\n\nAnyone on your WiFi can see it in their browser!\n\nThe ESP32 creates a mini website.\nType the ESP32 address in a browser.\nSee live temperature, humidity, and sound!\n\nCODE is a bit long but very cool!\nIt makes HTML pages with your sensor readings.\n\nYou can add buttons to control LEDs!\nTurn lights on/off from your phone!',
      choices: [
        { text: '📊 Learn data logging!', next: 'esp32_data', points: 20 },
        { text: '💡 Control LEDs online!', next: 'esp32_control', points: 20 },
        { text: '🎮 Start missions!', next: 'first_mission', points: 10 }
      ]
    },

    esp32_data: {
      title: '📊 Save Data Online!',
      text: 'Send your sensor data to the cloud!\n\nUSE:\n☁️ ThingSpeak (free website)\n📈 Google Sheets\n🌐 Blynk app\n\nYour ESP32 sends data every few minutes.\nYou can see graphs and charts!\nCheck from anywhere in the world!\n\nThis is what real scientists do!\nYou are collecting data like a pro!',
      choices: [
        { text: '🏆 I am ready for missions!', next: 'first_mission', points: 25, badge: 'scientist' },
        { text: '🎓 Learn more sensors!', next: 'all_sensors', points: 15 }
      ]
    },

    esp32_control: {
      title: '💡 Control Things Remotely!',
      text: 'Use your phone to control Arduino!\n\nMAKE:\n💡 Turn LEDs on/off\n🌡️ Read temperature from anywhere\n🔔 Get alerts when things change\n📸 Take pictures automatically\n\nThe ESP32 creates buttons on a webpage.\nClick buttons to control your project!\n\nYou made an Internet of Things device!',
      choices: [
        { text: '🏆 Start my missions!', next: 'first_mission', points: 25, badge: 'scientist' },
        { text: '🎓 See all sensors!', next: 'all_sensors', points: 15 }
      ]
    },

    all_sensors: {
      title: '🎓 All the Cool Sensors!',
      text: 'Here are MORE sensors you can use!\n\n🌡️ DHT22: Temp + Humidity\n💧 FC-28: Soil Moisture  \n🔊 KY-037: Sound Level\n💡 LDR: Light Brightness\n🌬️ BMP280: Air Pressure\n☁️ MQ-135: Air Quality\n💨 Anemometer: Wind Speed\n🌧️ Rain Sensor: Detects rain\n📏 Ultrasonic: Distance\n🧭 Compass: Direction\n\nYou can combine many sensors!\nMake a weather station!',
      choices: [
        { text: '🎮 Start missions now!', next: 'first_mission', points: 30, badge: 'scientist' },
        { text: '🔙 Back to beginning', next: 'mission_start', points: 5 }
      ]
    },

    first_mission: {
      title: '🎯 Mission 1: Pick Your Detective Spot!',
      text: 'Every Nature Detective needs a special place to investigate!\n\nYour mission is to pick ONE place near your home. Go there with a grown-up!\n\nGood detective spots:\n🌳 A park or playground\n🏫 Your school yard\n🌊 A pond or stream\n🌻 A garden or backyard\n\nPick a place you can visit many times!',
      choices: [
        { text: '🌳 I will investigate a park!', next: 'mission_two', points: 20 },
        { text: '🏫 I will investigate my school!', next: 'mission_two', points: 20 },
        { text: '🌊 I will investigate water!', next: 'mission_two', points: 20 },
        { text: '🌻 I will investigate my yard!', next: 'mission_two', points: 20 }
      ]
    },

    mission_two: {
      title: '🎯 Mission 2: What Do You Need?',
      text: 'Great choice! Now let us pack your Detective Kit!\n\nYou will need:\n📱 A phone or tablet (ask a grown-up for help)\n📓 A notebook to write clues\n✏️ A pencil or pen\n📷 A camera (or use the phone)\n🎒 A backpack to carry everything\n\nDo you have these things ready?',
      choices: [
        { text: '✅ Yes! I am ready!', next: 'mission_three', points: 15, badge: 'observer' },
        { text: '📋 Show me the list again', next: 'mission_two', points: 5 }
      ]
    },

    mission_three: {
      title: '🎯 Mission 3: Your First Investigation!',
      text: 'TIME FOR YOUR FIRST INVESTIGATION!\n\nGo to your detective spot with a grown-up. When you get there:\n\n1️⃣ Look around! What do you see?\n2️⃣ Write down 5 things (trees, birds, bugs, etc)\n3️⃣ Take 3 pictures\n4️⃣ How does it make you feel? Happy? Calm?\n\nAfter you visit, come back here!',
      choices: [
        { text: '🌟 I did it! What is next?', next: 'mission_four', points: 25, badge: 'scientist' },
        { text: '❓ I need more help', next: 'help_observe' }
      ]
    },

    help_observe: {
      title: '🔍 Observation Helper!',
      text: 'Here are SUPER FUN things to look for:\n\nANIMALS: Birds, squirrels, bugs, worms, butterflies\nPLANTS: Flowers, grass, trees, bushes, moss\nWEATHER: Is it sunny? Cloudy? Windy?\nSOUNDS: Birds singing? Cars? Wind? Water?\nFEELINGS: Do you feel happy here? Peaceful?\n\nWrite EVERYTHING down in your notebook!',
      choices: [
        { text: '💪 Now I understand!', next: 'mission_three', points: 10 }
      ]
    },

    mission_four: {
      title: '🎯 Mission 4: Measure Temperature!',
      text: 'AWESOME JOB! Now let us measure!\n\nAsk a grown-up to help you check the temperature:\n📱 Open a weather app\n🌡️ Look for the temperature number\n📝 Write it down with the date and time\n\nExample: "June 5th, 3pm, 22 degrees"\n\nDid you measure the temperature?',
      choices: [
        { text: '✅ Yes! I measured it!', next: 'mission_five', points: 20 },
        { text: '❓ How do I do it?', next: 'temp_help' }
      ]
    },

    temp_help: {
      title: '🌡️ Temperature Help!',
      text: 'Ask a grown-up to:\n1. Open a weather app on their phone\n2. Show you the temperature number\n3. Help you write it down\n\nSome apps are called:\n- Weather\n- AccuWeather  \n- Weather Channel\n\nThe number might say 20°C or 68°F. Both are okay!',
      choices: [
        { text: '👍 Got it! Let me try!', next: 'mission_four', points: 5 }
      ]
    },

    mission_five: {
      title: '🎯 Mission 5: Keep Visiting!',
      text: 'You are doing AMAZING! Here is your BIG mission:\n\nVisit your detective spot MANY times!\nTry to go once a week or more.\n\nEach time:\n✅ Write the date\n✅ Check temperature\n✅ Take pictures  \n✅ Write what you see\n\nAfter 5 visits, you will see PATTERNS! Things change over time!\n\nEvery adventure adds readings to your logbook!',
      choices: [
        { text: '🏆 I will do it!', next: 'final_mission', points: 30, badge: 'helper', addReading: true }
      ]
    },

    final_mission: {
      title: '🏆 Congratulations Super Detective!',
      text: `AMAZING WORK! You are now a certified Nature Detective!\n\nYour Score: ${gameState.points} points\nYour Level: ${gameState.level}\nBadges Earned: ${gameState.badges.length}\n\nYou learned:\n✅ How to observe nature\n✅ How to measure temperature\n✅ How to take good notes\n✅ How to help the environment\n\nKeep visiting your spot! Share what you learn with friends and family!\n\nYOU ARE MAKING A DIFFERENCE!${!gameState.secretUnlocked ? '\n\n🎨 SECRET HINT: Get 300 points and 4 badges to unlock a SUPER SECRET DRAWING STUDIO!' : '\n\n🎨 SECRET UNLOCKED! Click the button below!'}`,
      choices: [
        { text: '🎮 Start New Adventure!', next: 'welcome', points: 0 },
        { text: '🏅 See All My Badges!', next: 'show_badges' },
        ...(gameState.secretUnlocked ? [{ text: '🎨 OPEN DOODLE STUDIO!', next: 'open_secret_game' }] : [])
      ]
    },

    learn_more: {
      title: '📚 About Nature Detectives',
      text: 'Nature Detectives are kids who help take care of Earth!\n\nYou will:\n🌟 Visit cool places outside\n🔍 Look for clues in nature\n📊 Measure things like temperature\n🎨 Draw and take pictures\n⭐ Earn badges and level up!\n\nIt is like being a scientist AND a superhero!\n\nReady to start?',
      choices: [
        { text: '🌟 Yes! Let me start!', next: 'choose_avatar', points: 5 }
      ]
    },

    show_badges: {
      title: '🏅 Your Badge Collection!',
      text: `Look at all the cool badges you earned!\n\nKeep playing to earn MORE badges!\n\nShare your badges with your teacher or parents!${!gameState.secretUnlocked ? '\n\n🎨 SECRET HINT: Get 300 points and 4 badges to unlock a SUPER SECRET DRAWING STUDIO!' : '\n\n🎨 SECRET UNLOCKED! You can use the doodle studio now!'}`,
      choices: [
        { text: '🎮 Play Again!', next: 'welcome', points: 0 },
        ...(gameState.secretUnlocked ? [{ text: '🎨 OPEN DOODLE STUDIO!', next: 'open_secret_game' }] : [])
      ]
    },

    open_secret_game: {
      title: '🎨 Opening Doodle Studio...',
      text: 'Get ready to CREATE!\n\nYou unlocked the SECRET DOODLE STUDIO because you are an AWESOME Nature Detective!\n\nDraw pictures of animals, plants, trees, or anything you saw in nature!\n\nClick the button below to start drawing!',
      choices: [
        { text: '🎨 START DRAWING!', next: 'trigger_game' },
        { text: '🔙 Back to missions', next: 'welcome' }
      ]
    }
  };

  const handleChoice = (choice) => {
    // Special handling for opening secret game
    if (choice.next === 'trigger_game') {
      setShowSecretGame(true);
      return;
    }

    let newPoints = gameState.points + (choice.points || 0);
    let newBadges = [...gameState.badges];
    let newReadings = [...gameState.readings];
    let newAdventureCount = gameState.adventureCount;
    
    if (choice.badge && !newBadges.includes(choice.badge)) {
      newBadges.push(choice.badge);
    }

    // Add new reading if this choice generates one
    if (choice.addReading) {
      newReadings.push(generateReading());
      newAdventureCount += 1;
      
      // Reset readings after 3 adventures
      if (newAdventureCount >= 3) {
        newReadings = [];
        newAdventureCount = 0;
      }
    }

    const newLevel = Math.floor(newPoints / 50) + 1;
    const secretUnlocked = newPoints >= 300 && newBadges.length >= 4;

    setGameState({
      ...gameState,
      points: newPoints,
      badges: newBadges,
      level: newLevel,
      missions: gameState.missions + 1,
      secretUnlocked: secretUnlocked,
      readings: newReadings,
      adventureCount: newAdventureCount
    });

    setCurrentScene(choice.next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentSceneData = scenes[currentScene] || scenes.welcome;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-400 to-purple-500 p-4">
      {showSecretGame && <SecretGamePage />}
      {showReadings && <ReadingsPage />}
      
      <div className="max-w-4xl mx-auto">
        {/* Header Stats */}
        <div className="bg-white rounded-3xl p-6 mb-6 shadow-2xl border-8 border-yellow-400">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center bg-gradient-to-br from-yellow-200 to-orange-200 rounded-2xl p-4 border-4 border-orange-400">
              <Star className="w-8 h-8 mx-auto text-yellow-600 mb-2" />
              <div className="text-3xl font-black text-orange-700">{gameState.points}</div>
              <div className="text-sm font-bold">Points</div>
            </div>
            <div className="text-center bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl p-4 border-4 border-purple-400">
              <Zap className="w-8 h-8 mx-auto text-purple-600 mb-2" />
              <div className="text-3xl font-black text-purple-700">Level {gameState.level}</div>
              <div className="text-sm font-bold">Your Level</div>
            </div>
            <div className="text-center bg-gradient-to-br from-green-200 to-teal-200 rounded-2xl p-4 border-4 border-green-400">
              <Award className="w-8 h-8 mx-auto text-green-600 mb-2" />
              <div className="text-3xl font-black text-green-700">{gameState.badges.length}</div>
              <div className="text-sm font-bold">Badges</div>
            </div>
          </div>
          
          {/* Readings Button */}
          <button
            onClick={() => setShowReadings(true)}
            className="mt-4 w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 px-6 rounded-2xl font-black text-lg border-4 border-white shadow-xl hover:scale-105 transition-transform"
          >
            📊 View My Readings ({gameState.readings.length})
          </button>
          
          {/* Secret Game Teaser */}
          {!gameState.secretUnlocked && (
            <div className="mt-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl p-3 border-4 border-yellow-300">
              <p className="text-center text-white font-black text-sm">
                🎨 SECRET: Get 300 points + 4 badges = DRAWING STUDIO! 🎨
              </p>
              <div className="flex justify-center gap-4 mt-2">
                <span className="text-white font-bold">
                  Points: {gameState.points}/300
                </span>
                <span className="text-white font-bold">
                  Badges: {gameState.badges.length}/4
                </span>
              </div>
            </div>
          )}
          
          {gameState.secretUnlocked && (
            <button
              onClick={() => setShowSecretGame(true)}
              className="mt-4 w-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 text-white py-3 px-6 rounded-2xl font-black text-lg border-4 border-white shadow-xl animate-pulse"
            >
              🎨 OPEN SECRET DOODLE STUDIO! 🖍️
            </button>
          )}
        </div>

        {/* Badge Display */}
        {gameState.badges.length > 0 && (
          <div className="bg-white rounded-3xl p-4 mb-6 shadow-xl border-4 border-blue-400">
            <div className="text-center mb-3">
              <Trophy className="w-8 h-8 inline-block text-yellow-600" />
              <span className="text-xl font-black text-blue-700 ml-2">My Badges</span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {gameState.badges.map((badgeKey, idx) => (
                <div key={idx} className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl p-3 border-3 border-yellow-400 text-center">
                  <div className="text-4xl mb-1">{badges[badgeKey]?.icon}</div>
                  <div className="text-xs font-bold text-gray-700">{badges[badgeKey]?.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-8 border-pink-400">
          <h1 className="text-4xl md:text-5xl font-black mb-6 text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            {currentSceneData.title}
          </h1>
          
          <div className="mb-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-4 border-blue-300">
            <p className="text-gray-800 text-xl leading-relaxed whitespace-pre-line font-bold">
              {currentSceneData.text}
            </p>
          </div>

          {/* Choices */}
          <div className="space-y-4">
            {currentSceneData.choices?.map((choice, idx) => (
              <button
                key={idx}
                onClick={() => handleChoice(choice)}
                className="w-full bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 hover:from-green-500 hover:via-blue-500 hover:to-purple-500 text-white py-6 px-6 rounded-2xl text-xl font-black border-6 border-white shadow-xl transform hover:scale-105 transition-all"
              >
                {choice.text}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="inline-block bg-white rounded-full px-8 py-4 shadow-xl border-4 border-yellow-400">
            <p className="text-2xl font-black bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              ⭐ You Are A Nature Hero! ⭐
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NatureDetectiveGame;