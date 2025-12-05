import { StatusBar } from 'expo-status-bar';
import { Text, View, TextInput, TouchableOpacity, ScrollView, Image, ImageBackground } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

// --- COMPONENTS ---

// 1. The Financial Calculator
const CalculatorScreen = ({ onBack }) => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [monthlyPayment, setMonthlyPayment] = useState(null);

  const calculateLoan = () => {
    const p = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years) * 12;

    if (isNaN(p) || isNaN(r) || isNaN(n) || n === 0) {
      setMonthlyPayment(0);
      return;
    }
    const payment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setMonthlyPayment(payment);
  };

  return (
    <View className="flex-1 bg-slate-50">
      <View className="bg-brand-red pt-14 pb-8 px-6 rounded-b-3xl shadow-lg">
        <TouchableOpacity onPress={onBack} className="mb-4 flex-row items-center">
          <Ionicons name="arrow-back" size={24} color="white" />
          <Text className="text-white ml-2 font-medium">Back to Home</Text>
        </TouchableOpacity>
        <Text className="text-3xl font-bold text-white">Loan Calculator</Text>
        <Text className="text-fuchsia-100 mt-1">Plan your financial future</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-8">
        <View className="space-y-5">
          <InputGroup label="Loan Amount ($)" value={amount} onChange={setAmount} placeholder="10000" />
          <InputGroup label="Interest Rate (%)" value={rate} onChange={setRate} placeholder="5.5" />
          <InputGroup label="Loan Term (Years)" value={years} onChange={setYears} placeholder="5" />

          <TouchableOpacity
            className="w-full bg-brand-red py-4 rounded-xl shadow-md mt-4 active:opacity-90"
            onPress={calculateLoan}
          >
            <Text className="text-white text-center font-bold text-lg">Calculate Payment</Text>
          </TouchableOpacity>
        </View>

        {monthlyPayment !== null && (
          <View className="mt-8 bg-white p-8 rounded-2xl border border-fuchsia-100 shadow-sm items-center">
            <Text className="text-slate-500 font-medium uppercase tracking-widest text-xs">Monthly Payment</Text>
            <Text className="text-4xl font-black text-brand-red mt-2">${monthlyPayment.toFixed(2)}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const InputGroup = ({ label, value, onChange, placeholder }) => (
  <View>
    <Text className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">{label}</Text>
    <TextInput
      className="w-full bg-white border border-slate-200 rounded-xl p-4 text-lg font-semibold text-slate-800 focus:border-brand-red"
      placeholder={placeholder}
      placeholderTextColor="#cbd5e1"
      keyboardType="numeric"
      value={value}
      onChangeText={onChange}
    />
  </View>
);

// 2. The Landing Page (Based on your Image)
const LandingScreen = ({ onLaunchCalculator }) => {
  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>

      {/* --- HERO SECTION --- */}
      <View className="relative h-[500px]">
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop' }}
          className="flex-1 justify-end"
          resizeMode="cover"
        >
          {/* Dark Overlay */}
          <View className="absolute inset-0 bg-black/40" />

          <View className="p-6 pb-12 z-10">
            <View className="bg-brand-red self-start px-3 py-1 rounded mb-4">
              <Text className="text-white text-xs font-bold uppercase">Digital Services</Text>
            </View>
            <Text className="text-white text-4xl font-bold leading-tight mb-2">
              Upgrade your lifestyle with
            </Text>
            <Text className="text-white text-4xl font-bold text-[#5a005a] mb-6">
              ACCESCO
            </Text>

            <View className="flex-row gap-4">
              <TouchableOpacity className="bg-brand-red px-6 py-3 rounded-lg flex-1 items-center">
                <Text className="text-white font-bold">Explore</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-white/20 border border-white/50 px-6 py-3 rounded-lg flex-1 items-center">
                <Text className="text-white font-bold">Learn More</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* --- STATS BAR --- */}
      <View className="flex-row bg-white py-6 px-4 shadow-sm justify-between border-b border-slate-100">
        <StatItem label="Active Users" value="10K+" />
        <View className="w-[1px] bg-slate-200 h-full" />
        <StatItem label="Top Rating" value="5/5" />
        <View className="w-[1px] bg-slate-200 h-full" />
        <StatItem label="Support" value="24/7" />
      </View>


      {/* --- SERVICES CAROUSEL --- */}
      <View className="bg-slate-50 py-10">
        <View className="px-6 mb-6">
          <Text className="text-center text-xs font-bold text-slate-400 uppercase mb-2">Ecosystem</Text>
          <Text className="text-center text-2xl font-bold text-slate-900">Everything You Need</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 16 }}>
          <ServiceCard title="GroMart" img="https://images.unsplash.com/photo-1441986300917-64674bd600d8" />
          <ServiceCard title="Dineout Cloud" img={require('./assets/dineout.jpg')} />
          <ServiceCard title=" InstaStyle" img="https://images.unsplash.com/photo-1445205170230-053b83016050" />
          <ServiceCard title="Eat-Feast" img={require('./assets/delivery.jpg')} />
        </ScrollView>
      </View>

      {/* --- FEATURES GRID --- */}
      <View className="p-6 py-10">
        <Text className="text-center text-2xl font-bold text-slate-900 mb-8">Built for Excellence</Text>
        <View className="flex-row flex-wrap justify-between">
          <GridItem icon="flash-outline" title="Lightning Fast" />
          <GridItem icon="lock-closed-outline" title="Secure & Trusted" />
          <GridItem icon="phone-portrait-outline" title="Cross Platform" />
          <GridItem icon="layers-outline" title="All-in-One" />
          <GridItem icon="heart-outline" title="Privacy First" />
          <GridItem icon="trending-up-outline" title="Always Improving" />
        </View>
      </View>

      {/* --- ABOUT SECTION --- */}
      <View className="p-6 my-4">
         <Text className="text-l font-bold text-brand-red uppercase mb-4">About Us</Text>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop' }}
          className="w-full h-48 rounded-2xl mb-6"
        />
       
        <Text className="text-2xl font-bold text-slate-900 mb-4">Empowering Digital Excellence Since Day One</Text>
        <Text className="text-slate-500 leading-6 mb-6">
          We bring creative design, genuine collaboration, and lifestyle integration to the center of your ecosystem.
        </Text>

        {/* Feature Grid (2x2) */}
        <View className="flex-row flex-wrap gap-3">
          <FeatureCard icon="bulb-outline" title="Innovation" />
          <FeatureCard icon="shield-checkmark-outline" title="Trust" />
          <FeatureCard icon="trophy-outline" title="Excellence" />
          <FeatureCard icon="people-outline" title="Community" />
        </View>
      </View>

      

      {/* --- FEATURES GRID --- */}
    { /* <View className="p-6 py-10">
        <Text className="text-center text-2xl font-bold text-slate-900 mb-8">Built for Excellence</Text>
        <View className="flex-row flex-wrap justify-between">
          <GridItem icon="flash-outline" title="Lightning Fast" />
          <GridItem icon="lock-closed-outline" title="Secure & Trusted" />
          <GridItem icon="phone-portrait-outline" title="Cross Platform" />
          <GridItem icon="layers-outline" title="All-in-One" />
          <GridItem icon="heart-outline" title="Privacy First" />
          <GridItem icon="trending-up-outline" title="Always Improving" />
        </View>
      </View> */}

      {/* --- CTA / CALCULATOR BANNER --- */}
      <View className="mx-4 mb-10 rounded-2xl overflow-hidden bg-brand-red relative">
        <View className="p-8 items-center">
          <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center mb-4">
            <Ionicons name="calculator" size={24} color="white" />
          </View>
          <Text className="text-white text-xl font-bold mb-2"> CalcIQ</Text>
          <Text className="text-fuchsia-100 text-center text-sm mb-6">
            Launch our exclusive tool for performance and financial analysis.
          </Text>
          <TouchableOpacity
            onPress={onLaunchCalculator}
            className="bg-white px-8 py-3 rounded-lg active:scale-95 transition-transform"
          >
            <Text className="text-brand-red font-bold">Launch Tool</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* --- FOOTER --- */}
      <View className="bg-slate-900 p-8 pb-12">
        <View className="flex-row items-center mb-6">
          <View className="bg-brand-red w-8 h-8 rounded items-center justify-center mr-2">
            <Text className="text-white font-bold">A</Text>
          </View>
          <Text className="text-white font-bold text-lg">ACCESCO</Text>
        </View>
        <Text className="text-slate-400 text-xs leading-5">
          Empowering digital excellence through innovation and dedication since day one.
        </Text>
        <Text className="text-slate-600 text-xs mt-8">© 2025 ACCESCO. All rights reserved.</Text>
      </View>

    </ScrollView>
  );
};

// --- HELPER COMPONENTS ---

const StatItem = ({ label, value }) => (
  <View className="items-center flex-1">
    <Text className="text-brand-red font-bold text-lg">{value}</Text>
    <Text className="text-slate-500 text-xs">{label}</Text>
  </View>
);

const FeatureCard = ({ icon, title }) => (
  <View className="w-[48%] bg-slate-50 p-4 rounded-xl mb-2 border border-slate-100">
    <Ionicons name={icon} size={20} color="#5a005a" />
    <Text className="font-bold text-slate-800 mt-2 text-sm">{title}</Text>
  </View>
);

const ServiceCard = ({ title, img }) => {
  const imageSource = typeof img === 'string' ? { uri: img } : img;
  return (
    <View className="w-64 h-40 rounded-xl overflow-hidden relative">
      <Image source={imageSource} className="absolute inset-0 w-full h-full" resizeMode="cover" />
      <View className="absolute inset-0 bg-black/40 p-4 justify-end">
        <Text className="text-white font-bold text-lg">{title}</Text>
        <Text className="text-white/80 text-xs">Explore now →</Text>
      </View>
    </View>
  );
};

const GridItem = ({ icon, title }) => (
  <View className="w-[48%] bg-white p-4 mb-4 rounded-xl border border-slate-100 items-start shadow-sm">
    <View className="bg-fuchsia-50 p-2 rounded-lg mb-3">
      <Ionicons name={icon} size={20} color="#5a005a" />
    </View>
    <Text className="font-bold text-slate-800 text-sm">{title}</Text>
    <Text className="text-slate-400 text-xs mt-1">this is just a text holder for now</Text>
  </View>
);

// --- MAIN APP ENTRY ---

function AppContent() {
  const insets = useSafeAreaInsets();
  const [currentScreen, setCurrentScreen] = useState('landing'); // 'landing' | 'calculator'

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />

      {/* Simple Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white z-10">
        <View className="flex-row items-center">
          <Image source={require('./assets/logo.png')} className="w-8 h-8 rounded mr-2" resizeMode="contain" />
          <Text className="text-slate-900 font-bold text-xl tracking-tight">ACCESCO</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#1a1a1a" />
        </TouchableOpacity>
      </View>

      {/* Screen Content */}
      {currentScreen === 'landing' ? (
        <LandingScreen onLaunchCalculator={() => setCurrentScreen('calculator')} />
      ) : (
        <CalculatorScreen onBack={() => setCurrentScreen('landing')} />
      )}

    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}