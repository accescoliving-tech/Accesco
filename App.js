import { StatusBar } from 'expo-status-bar';
import { Text, View, TouchableOpacity, ScrollView, Image, ImageBackground } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import CalculatorScreen from './CalculatorScreen';
// --- COMPONENTS ---

// 1. The Financial Calculator






// 2. The Landing Page (Based on your Image)
const LandingScreen = ({ onLaunchCalculator }) => {
  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>

      {/* --- BENTO GRID SERVICES --- */}
      <View className="px-4 pt-6 pb-4 bg-slate-50">
        <Text className="text-lg font-bold text-slate-900 mb-4 px-1">Explore Services</Text>
        <View className="flex-row flex-wrap justify-between gap-y-3">
          <ServiceCard
            title="GroMart"
            subTitle="Fresh Groceries"
            badge="FAST DELIVERY"
            img="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop"
          />
          <ServiceCard
            title="Dineout"
            subTitle="Book Tables"
            badge="FLAT 20% OFF"
            img={require('./assets/dineout.jpg')}
          />
          <ServiceCard
            title="InstaStyle"
            subTitle="Fashion Store"
            badge="NEW ARRIVALS"
            img="https://images.unsplash.com/photo-1445205170230-053b83016050"
          />
          <ServiceCard
            title="Eat-Feast"
            subTitle="Food Delivery"
            badge="Collect coupons"
            img={require('./assets/delivery.jpg')}
          />
        </View>
      </View>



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
            <Text className="text-white text-4xl font-bold text-[#700457] mb-6">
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
    <Ionicons name={icon} size={20} color="#700457" />
    <Text className="font-bold text-slate-800 mt-2 text-sm">{title}</Text>
  </View>
);

const ServiceCard = ({ title, subTitle, badge, img }) => {
  const imageSource = typeof img === 'string' ? { uri: img } : img;
  return (
    <View className="w-[48%] h-48 rounded-2xl overflow-hidden relative shadow-sm bg-white">
      <Image source={imageSource} className="absolute inset-0 w-full h-full" resizeMode="cover" />
      <View className="absolute inset-0 bg-black/40" />

      {/* Content Overlay */}
      <View className="absolute inset-0 p-4 justify-between">
        {badge && (
          <View className="self-start bg-white/90 px-2 py-1 rounded-md">
            <Text className="text-[10px] font-bold text-brand-red uppercase">{badge}</Text>
          </View>
        )}
        <View className={!badge ? "mt-auto" : ""}>
          <Text className="text-white font-black text-xl leading-6 shadow-sm">{title}</Text>
          {subTitle && <Text className="text-white/90 text-xs font-medium mt-1">{subTitle}</Text>}
        </View>
      </View>
    </View>
  );
};

const GridItem = ({ icon, title }) => (
  <View className="w-[48%] bg-white p-4 mb-4 rounded-xl border border-slate-100 items-start shadow-sm">
    <View className="bg-fuchsia-50 p-2 rounded-lg mb-3">
      <Ionicons name={icon} size={20} color="#700457" />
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
          <Image source={require('./assets/icon.png')} className="w-8 h-8 rounded mr-2" resizeMode="contain" />
          <Text className="text-slate-900 font-bold text-xl tracking-tight">ACCESCO</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="menu" size={28} color="#1a1a1a" />
        </TouchableOpacity>
      </View>

      {/* Screen Content */}
      {currentScreen === 'landing' ? (
        <LandingScreen
          onLaunchCalculator={() => setCurrentScreen('calculator')}
        />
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