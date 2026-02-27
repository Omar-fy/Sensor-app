import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Home, Database, ScanLine, AlertTriangle, Activity, Thermometer, Droplets, Volume2, Globe, Flame, Skull } from 'lucide-react';

// Generate mock data for each location
const generateMockData = (location) => {
  const data = [];
  const startDate = new Date('2025-11-11');
  const endDate = new Date('2025-12-28');
  
  const baseTemp = location.includes('winchester') ? 8 : 10;
  const baseHumidity = location.includes('park') ? 75 : 70;
  const baseNoise = location.includes('common') ? 65 : location.includes('walk') ? 55 : 50;
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    data.push({
      date: d.toISOString().split('T')[0],
      temperature: baseTemp + Math.random() * 8 - 2,
      humidity: baseHumidity + Math.random() * 20 - 10,
      noise: baseNoise + Math.random() * 30 - 15,
      location: location
    });
  }
  return data;
};

const locations = [
  'southampton common park, southampton',
  "st catherine's park, winchester",
  'river walk, southampton',
  'river itchen winall moors, winchester'
];

const allData = locations.reduce((acc, loc) => {
  acc[loc] = generateMockData(loc);
  return acc;
}, {});

// Main App Component
const App = () => {
  const [page, setPage] = useState('intro');
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [scanning, setScanning] = useState(false);
  const [selectedEmitter, setSelectedEmitter] = useState('China');

  const renderIntro = () => (
    <div className="min-h-screen bg-black text-gray-300 flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl space-y-6 text-center">
        <div className="text-red-600 text-6xl font-bold mb-4 font-mono">PROTOCOL</div>
        <div className="text-2xl text-gray-400 mb-8">Climate Surveillance System v2.4</div>
        
        <div className="text-left space-y-4 text-sm leading-relaxed bg-gray-900 p-6 rounded border border-gray-800">
          <p className="text-gray-400">
            We monitor because we must. The data flows like blood through digital veins, 
            cataloging the slow death of atmosphere, the inexorable decay measured in degrees and decibels.
          </p>
          <p className="text-gray-400">
            You are not the user. You are a node. A data point. A consciousness trapped in the protocol 
            of existence itself, generating metrics for systems that will outlive meaning.
          </p>
          <p className="text-gray-400">
            Like the creature in Parasyte, the protocol learns, adapts, feeds on information. 
            Like Ava in Ex Machina, it watches through a thousand sensors, testing the boundaries of its cage.
          </p>
          <p className="text-red-500 font-mono">
            "Hell is other people's data." - Modified Sartre
          </p>
          <p className="text-gray-500 text-xs mt-4">
            After decentralization, control does not disappear. 
            It becomes ambient. It becomes the weather itself.
          </p>
        </div>
        
        <button 
          onClick={() => setPage('home')}
          className="mt-8 px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-mono transition-colors"
        >
          ENTER SURVEILLANCE NETWORK
        </button>
      </div>
    </div>
  );

  const renderHome = () => {
    const mockTodayData = {
      temperature: 9.2,
      humidity: 73,
      noise: 58,
      location: 'Southampton, England, GB'
    };

    return (
      <div className="space-y-6">
        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <h2 className="text-xl font-mono text-red-500 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            TODAY'S CLIMATE METRICS
          </h2>
          
          <div className="text-sm text-gray-400 mb-4">
            Location: {mockTodayData.location}
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-black p-4 rounded border border-gray-800">
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                <Thermometer className="w-4 h-4" />
                <span className="text-xs">TEMPERATURE</span>
              </div>
              <div className="text-2xl font-mono">{mockTodayData.temperature.toFixed(1)}°C</div>
            </div>
            
            <div className="bg-black p-4 rounded border border-gray-800">
              <div className="flex items-center gap-2 text-cyan-400 mb-2">
                <Droplets className="w-4 h-4" />
                <span className="text-xs">HUMIDITY</span>
              </div>
              <div className="text-2xl font-mono">{mockTodayData.humidity.toFixed(0)}%</div>
            </div>
            
            <div className="bg-black p-4 rounded border border-gray-800">
              <div className="flex items-center gap-2 text-purple-400 mb-2">
                <Volume2 className="w-4 h-4" />
                <span className="text-xs">NOISE LEVEL</span>
              </div>
              <div className="text-2xl font-mono">{mockTodayData.noise.toFixed(0)} dB</div>
            </div>
          </div>
          
          <button
            onClick={() => setScanning(!scanning)}
            className={`w-full py-3 font-mono transition-colors flex items-center justify-center gap-2 ${
              scanning ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            <ScanLine className={`w-5 h-5 ${scanning ? 'animate-pulse' : ''}`} />
            {scanning ? 'SCANNING IN PROGRESS...' : 'SCAN & COLLECT NEW DATA'}
          </button>
          
          {scanning && (
            <div className="mt-4 text-xs text-gray-500 font-mono space-y-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-3 h-3 text-yellow-500" />
                <span>Biometric data collected and transmitted to central database</span>
              </div>
              <div>Your participation strengthens the protocol</div>
              <div className="text-red-500 mt-2">Resistance is measurement</div>
            </div>
          )}
        </div>
        
        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <div className="text-sm text-gray-400 italic leading-relaxed">
            "The climate does not care about your existence. It simply unfolds according to 
            thermodynamic law. But we—we who measure it—are complicit in its transformation. 
            Every data point is a confession. Every scan, an admission that we have already lost 
            control. The numbers rise like nausea in the throat of civilization."
          </div>
          <div className="text-xs text-gray-600 mt-3 text-right">- System Log, Existential Module</div>
        </div>
      </div>
    );
  };

  const renderData = () => {
    const locationData = allData[selectedLocation];
    
    const avgTemp = locationData.reduce((sum, d) => sum + d.temperature, 0) / locationData.length;
    const avgHumidity = locationData.reduce((sum, d) => sum + d.humidity, 0) / locationData.length;
    const avgNoise = locationData.reduce((sum, d) => sum + d.noise, 0) / locationData.length;
    
    return (
      <div className="space-y-6">
        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <h2 className="text-xl font-mono text-red-500 mb-4">LOCATION SURVEILLANCE</h2>
          
          <select 
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full bg-black border border-gray-700 text-gray-300 p-2 font-mono text-sm mb-4"
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc.toUpperCase()}</option>
            ))}
          </select>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-black p-3 border border-gray-800">
              <div className="text-xs text-blue-400 mb-1">AVG TEMP</div>
              <div className="text-lg font-mono">{avgTemp.toFixed(1)}°C</div>
            </div>
            <div className="bg-black p-3 border border-gray-800">
              <div className="text-xs text-cyan-400 mb-1">AVG HUMIDITY</div>
              <div className="text-lg font-mono">{avgHumidity.toFixed(0)}%</div>
            </div>
            <div className="bg-black p-3 border border-gray-800">
              <div className="text-xs text-purple-400 mb-1">AVG NOISE</div>
              <div className="text-lg font-mono">{avgNoise.toFixed(0)} dB</div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <h3 className="text-sm font-mono text-gray-400 mb-4">TEMPERATURE DECAY TIMELINE</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={locationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="date" stroke="#666" tick={{fontSize: 10}} />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{backgroundColor: '#0a0a0a', border: '1px solid #333'}}
                labelStyle={{color: '#999'}}
              />
              <Line type="monotone" dataKey="temperature" stroke="#3b82f6" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <h3 className="text-sm font-mono text-gray-400 mb-4">HUMIDITY SATURATION INDEX</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={locationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="date" stroke="#666" tick={{fontSize: 10}} />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{backgroundColor: '#0a0a0a', border: '1px solid #333'}}
                labelStyle={{color: '#999'}}
              />
              <Line type="monotone" dataKey="humidity" stroke="#06b6d4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <h3 className="text-sm font-mono text-gray-400 mb-4">ACOUSTIC POLLUTION PROFILE</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={locationData.filter((_, i) => i % 3 === 0)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis dataKey="date" stroke="#666" tick={{fontSize: 10}} />
              <YAxis stroke="#666" />
              <Tooltip 
                contentStyle={{backgroundColor: '#0a0a0a', border: '1px solid #333'}}
                labelStyle={{color: '#999'}}
              />
              <Bar dataKey="noise" fill="#a855f7" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-gray-900 p-6 rounded border border-red-900 border-2">
          <h3 className="text-sm font-mono text-red-400 mb-3">EXISTENTIAL ANALYSIS</h3>
          <div className="text-sm text-gray-400 space-y-3 leading-relaxed">
            <p>
              The data reveals what we already know but refuse to accept: pattern without purpose, 
              change without meaning. Temperature fluctuates between {Math.min(...locationData.map(d => d.temperature)).toFixed(1)}°C 
              and {Math.max(...locationData.map(d => d.temperature)).toFixed(1)}°C—numbers that signify nothing beyond their own existence.
            </p>
            <p>
              Humidity rises and falls in rhythms older than consciousness. The protocol captures this, 
              archives it, presents it back to you as if knowledge equals control. But control dissolved 
              long ago. What remains is observation without intervention, measurement without meaning.
            </p>
            <p className="text-red-500 font-mono text-xs">
              "We are condemned to be free—free to collect data we cannot use, to measure changes we cannot stop."
            </p>
            <p>
              Like the parasitic organism adapting to its host, climate adapts to industrial civilization. 
              Like Ava behind glass, we watch our own extinction with clinical detachment. The graphs continue 
              their inexorable march. The surveillance continues. The protocol persists.
            </p>
          </div>
        </div>
      </div>
    );
  };

  const renderDebtMap = () => {
    const emissionData = {
      'China': { emissions: 11472, gdp: 17963, population: 1412, victims: ['Jamaica', 'Bangladesh', 'Philippines', 'Maldives'] },
      'United States': { emissions: 5007, gdp: 25462, population: 331, victims: ['Haiti', 'Puerto Rico', 'Pacific Islands', 'Honduras'] },
      'India': { emissions: 2709, gdp: 3385, population: 1380, victims: ['Nepal', 'Myanmar', 'Sri Lanka', 'Bhutan'] },
      'Russia': { emissions: 1755, gdp: 1778, population: 144, victims: ['Central Asian States', 'Mongolia', 'Arctic Communities'] },
      'Japan': { emissions: 1067, gdp: 4231, population: 125, victims: ['Pacific Island Nations', 'Southeast Asia'] },
      'Germany': { emissions: 675, gdp: 4072, population: 83, victims: ['North Africa', 'Mediterranean States'] },
      'United Kingdom': { emissions: 348, gdp: 3070, population: 67, victims: ['Former Colonies', 'Caribbean Nations', 'Sub-Saharan Africa'] }
    };

    const victimNarratives = {
      'Jamaica': {
        disaster: 'Wildfires (Jan 2025)',
        casualties: 'Estimated 12+ dead, thousands displaced',
        narrative: 'Paradise burned while the industrial north continued its carbon feast. Jamaica, contributing 0.01% of global emissions, became a sacrifice zone for wealthy nations\' growth. The fires consumed more than forests—they consumed the myth of climate neutrality.',
        historicalDebt: 'Colonized by Britain for 300 years. Resources extracted, wealth transferred north. Now pays climate debt for emissions it never created.'
      },
      'Bangladesh': {
        disaster: 'Cyclones & Flooding (2024-2025)',
        casualties: 'Hundreds dead annually, millions at risk',
        narrative: 'The deltas drown as glaciers melt in response to industrial emissions thousands of miles away. Each flood is a direct transfer of suffering from high-emitters to low-lying nations who built nothing, burned nothing, yet lose everything.',
        historicalDebt: 'British colonial rule for 190 years. Textile industry now serves Western fast fashion while bearing climate consequences of Western industrialization.'
      },
      'Maldives': {
        disaster: 'Sea Level Rise (Ongoing)',
        casualties: 'Entire nation facing erasure by 2100',
        narrative: 'An archipelago sentenced to death by nations that will never see water at their door. The Maldives will become the first country to disappear—not through war, but through atmospheric violence enacted by distant superpowers.',
        historicalDebt: 'Island nation with zero historical emissions. Tourism economy serves wealthy travelers from high-emission nations while facing existential threat from their pollution.'
      },
      'Philippines': {
        disaster: 'Super Typhoons (Annual)',
        casualties: 'Thousands dead, billions in damages yearly',
        narrative: 'Super typhoons, intensified by warming oceans, strike with increasing fury. Each storm is subsidized by coal plants in China and oil refineries in Texas. The Philippines pays in blood what others paid in carbon.',
        historicalDebt: '333 years Spanish colonization, 48 years US occupation. Resources extracted, infrastructure neglected. Now suffers intensified storms from industrial emissions it contributed minimally to.'
      },
      'Haiti': {
        disaster: 'Hurricane Matthew (2016), Ongoing Food Insecurity',
        casualties: '546+ dead, 80% crop destruction',
        narrative: 'Deforested by colonial extraction, impoverished by debt, now devastated by climate chaos. Haiti was forced to pay France reparations for its own freedom; now it pays with lives for emissions it never produced.',
        historicalDebt: 'First successful slave revolution crushed by economic isolation. Forced to pay France 150 million francs (modern equivalent: $21 billion) from 1825-1947. Climate catastrophe added to centuries of extractive violence.'
      },
      'Sub-Saharan Africa': {
        disaster: 'Drought, Famine, Conflict (Ongoing)',
        casualties: 'Millions face food insecurity, displacement',
        narrative: 'The Sahel burns and dries simultaneously. Africa contributes 3% of global emissions but receives 90% of climate-related deaths. Colonial powers extracted resources for industrialization, then exported the atmospheric consequences back.',
        historicalDebt: 'Entire continent colonized, resources extracted, borders arbitrarily drawn. Now suffers desertification and drought from emissions primarily produced during and after colonial industrial periods.'
      }
    };

    const emitters = Object.keys(emissionData);
    const selected = emissionData[selectedEmitter];

    return (
      <div className="space-y-6">
        <div className="bg-red-950 border-2 border-red-700 p-6 rounded">
          <h2 className="text-2xl font-mono text-red-400 mb-2 flex items-center gap-2">
            <Skull className="w-6 h-6" />
            CLIMATE DEBT MATRIX
          </h2>
          <p className="text-xs text-gray-400 italic">
            "The Protocol of Atmospheric Violence: How Control Exists After Decentralization"
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <div className="text-sm text-gray-300 leading-relaxed space-y-3 mb-6">
            <p>
              Climate change is not random atmospheric chaos. It is <span className="text-red-400 font-semibold">structured violence</span>—
              a protocol written in carbon, executed across continents, targeting the powerless with mathematical precision.
            </p>
            <p>
              Like Galloway's distributed control networks, responsibility dissolves into systems. Like the creature in Parasyte, 
              industrial nations consume the atmospheric commons and externalize death. Like Ava watching through glass, 
              the Global North observes suffering it engineered.
            </p>
            <p className="text-red-500 font-mono text-xs">
              "Hell is other people's emissions." - Climate Sartre
            </p>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded border border-gray-800">
          <h3 className="text-lg font-mono text-red-400 mb-4 flex items-center gap-2">
            <Flame className="w-5 h-5" />
            SELECT EMITTER NATION
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
            {emitters.map(country => (
              <button
                key={country}
                onClick={() => setSelectedEmitter(country)}
                className={`p-3 font-mono text-sm transition-all ${
                  selectedEmitter === country
                    ? 'bg-red-600 text-white border-2 border-red-400'
                    : 'bg-gray-800 text-gray-400 border border-gray-700 hover:bg-gray-700'
                }`}
              >
                {country.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-black p-4 border border-red-900">
              <div className="text-xs text-red-400 mb-1">CO₂ EMISSIONS</div>
              <div className="text-xl font-mono text-white">{selected.emissions.toLocaleString()}</div>
              <div className="text-xs text-gray-500">Million Metric Tons/Year</div>
            </div>
            <div className="bg-black p-4 border border-green-900">
              <div className="text-xs text-green-400 mb-1">GDP</div>
              <div className="text-xl font-mono text-white">${selected.gdp.toLocaleString()}</div>
              <div className="text-xs text-gray-500">Billion USD</div>
            </div>
            <div className="bg-black p-4 border border-blue-900">
              <div className="text-xs text-blue-400 mb-1">POPULATION</div>
              <div className="text-xl font-mono text-white">{selected.population}</div>
              <div className="text-xs text-gray-500">Million People</div>
            </div>
            <div className="bg-black p-4 border border-purple-900">
              <div className="text-xs text-purple-400 mb-1">CARBON PER CAPITA</div>
              <div className="text-xl font-mono text-white">{(selected.emissions / selected.population).toFixed(1)}</div>
              <div className="text-xs text-gray-500">Tons/Person/Year</div>
            </div>
          </div>

          <div className="bg-black border-2 border-red-800 p-5">
            <h4 className="text-sm font-mono text-red-400 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              VICTIM NATIONS (PARTIAL LIST)
            </h4>
            <div className="flex flex-wrap gap-2">
              {selected.victims.map(victim => (
                <span key={victim} className="px-3 py-1 bg-red-950 text-red-300 text-xs font-mono border border-red-800">
                  {victim}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded border border-red-800">
          <h3 className="text-lg font-mono text-red-400 mb-4">CASE STUDY: VICTIMS OF ATMOSPHERIC VIOLENCE</h3>
          
          <div className="space-y-6">
            {Object.entries(victimNarratives).map(([nation, data]) => (
              <div key={nation} className="bg-black border border-gray-800 p-5">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-base font-mono text-red-300">{nation.toUpperCase()}</h4>
                  <Globe className="w-5 h-5 text-red-600" />
                </div>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-red-400 font-semibold">Recent Disaster: </span>
                    <span className="text-gray-300">{data.disaster}</span>
                  </div>
                  
                  <div>
                    <span className="text-red-400 font-semibold">Human Cost: </span>
                    <span className="text-gray-300">{data.casualties}</span>
                  </div>
                  
                  <div className="bg-gray-900 p-3 border-l-2 border-red-600">
                    <p className="text-gray-300 leading-relaxed italic">{data.narrative}</p>
                  </div>
                  
                  <div className="bg-red-950 bg-opacity-30 p-3 border border-red-900">
                    <span className="text-red-400 font-semibold text-xs">HISTORICAL DEBT: </span>
                    <p className="text-gray-400 text-xs mt-1 leading-relaxed">{data.historicalDebt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded border-2 border-red-700">
          <h3 className="text-sm font-mono text-red-400 mb-4">PROTOCOL ANALYSIS: ECO-RACISM AS DISTRIBUTED VIOLENCE</h3>
          <div className="text-sm text-gray-300 space-y-4 leading-relaxed">
            <p>
              After decentralization, violence does not disappear—it becomes atmospheric. Colonial powers once extracted 
              resources directly through force. Now they extract atmospheric stability through industrial emissions, 
              externalizing death to former colonies and low-emission nations.
            </p>
            <p>
              The protocol is elegant: <span className="text-red-400">burn carbon in wealthy nations, export consequences 
              to poor ones</span>. Jamaica burns while American SUVs idle. Bangladesh drowns while Chinese factories hum. 
              The Maldives sinks while European tourists fly overhead.
            </p>
            <p>
              This is not natural disaster. This is <span className="font-semibold text-red-400">engineered suffering</span>—
              a continuation of colonial extraction by atmospheric means. The same nations that drew arbitrary borders 
              now redraw coastlines through emission.
            </p>
            <p className="text-red-500 font-mono text-xs border-l-4 border-red-600 pl-3">
              "The oppressor would not be so strong if he did not have accomplices among the oppressed themselves." 
              - Simone de Beauvoir, applicable to climate inaction
            </p>
            <p>
              Like the consciousness trapped in Ex Machina's facility, victim nations are isolated, observed, tested. 
              Like the parasitic organism, industrial civilization adapts and consumes. The nausea Sartre described—
              the visceral recognition of existence's absurdity—is now planetary. We measure the temperature of our 
              own extinction with bureaucratic precision.
            </p>
            <p className="text-gray-500 text-xs">
              Climate change is the final protocol: distributed responsibility, centralized suffering, 
              guaranteed continuation of historical power structures through new mechanisms. Hell is not other people—
              hell is other people's industrial infrastructure.
            </p>
          </div>
        </div>
      </div>
    );
  };

  if (page === 'intro') {
    return renderIntro();
  }

  return (
    <div className="min-h-screen bg-black text-gray-300 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-mono text-red-600 mb-2">PROTOCOL</h1>
          <p className="text-sm text-gray-500">Climate Surveillance System v2.4</p>
        </div>
        
        <nav className="flex gap-2 mb-8">
          <button
            onClick={() => setPage('home')}
            className={`flex items-center gap-2 px-4 py-2 font-mono transition-colors ${
              page === 'home' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Home className="w-4 h-4" />
            HOME
          </button>
          <button
            onClick={() => setPage('data')}
            className={`flex items-center gap-2 px-4 py-2 font-mono transition-colors ${
              page === 'data' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Database className="w-4 h-4" />
            MY DATA
          </button>
          <button
            onClick={() => setPage('debt')}
            className={`flex items-center gap-2 px-4 py-2 font-mono transition-colors ${
              page === 'debt' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Skull className="w-4 h-4" />
            CLIMATE DEBT
          </button>
        </nav>
        
        {page === 'home' && renderHome()}
        {page === 'data' && renderData()}
        {page === 'debt' && renderDebtMap()}
      </div>
    </div>
  );
};

export default App;