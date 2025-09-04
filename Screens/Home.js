import React, { useState } from "react";
import { View, Text, FlatList, SafeAreaView } from "react-native";

import { COLORS, NFTData } from '../constants';
import FocusedStatusBar from '../components/FocusedStatusBar';
import NFTCards from '../components/NFTCards'; 
import HomeHeader from '../components/HomeHeader';


const Home = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FocusedStatusBar background={COLORS.primary} />
      
      {/* Home Header */}
   
      <View style={{flex : 1}}>
        <View style={{zIndex : 0}}>
     <FlatList 
     data={NFTData}
     renderItem={({item}) => < NFTCards  data = {item}/>} 
     keyExtractor={(item) => item.id}
     showsVerticalScrollIndicator = {false}
     ListHeaderComponent={<HomeHeader />}/></View>
     <View style={{
      position : "absolute",
      bottom: 0,
      right:0,
      left:0,
      top:0,
      zIndex: -1,
     }}>
      <View style={{ height: 300, backgroundColor: COLORS.primary}}/>
      <View style={{ flex: -1, backgroundColor: COLORS.white}}/>

     </View>
     </View>
    </SafeAreaView>
  );
};

export default Home;
