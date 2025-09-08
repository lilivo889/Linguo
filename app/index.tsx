import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Image } from "expo-image";
import {
  Languages,
  BookOpen,
  History,
  BarChart2,
  Settings,
} from "lucide-react-native";
import ConversationSetup from "../components/ConversationSetup";
import ProgressSummary from "../components/ProgressSummary";
import ConversationInterface from "../components/ConversationInterface";

export default function HomeScreen() {
  const [activeScreen, setActiveScreen] = useState("home"); // 'home', 'setup', 'conversation', 'summary'
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");

  const handleStartSetup = () => {
    setActiveScreen("setup");
  };

  const handleStartConversation = (difficulty: string, topic: string) => {
    setSelectedDifficulty(difficulty);
    setSelectedTopic(topic);
    setActiveScreen("conversation");
  };

  const handleEndConversation = () => {
    setActiveScreen("summary");
  };

  const handleReturnHome = () => {
    setActiveScreen("home");
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case "setup":
        return (
          <ConversationSetup
            onStart={handleStartConversation}
            onCancel={handleReturnHome}
          />
        );
      case "conversation":
        return (
          <ConversationInterface
            difficulty={selectedDifficulty}
            topic={selectedTopic}
            onEnd={handleEndConversation}
          />
        );
      case "summary":
        return (
          <ProgressSummary
            difficulty={selectedDifficulty}
            topic={selectedTopic}
            onNewConversation={() => setActiveScreen("setup")}
            onHome={handleReturnHome}
          />
        );
      default:
        return (
          <View className="flex-1 p-4 bg-white">
            <View className="items-center mb-8 mt-4">
              <View className="bg-blue-100 p-3 rounded-full mb-2">
                <Languages size={40} color="#3b82f6" />
              </View>
              <Text className="text-2xl font-bold text-gray-800">
                Language Tutor
              </Text>
              <Text className="text-base text-gray-600 text-center mt-1">
                Practice conversations with an AI tutor and improve your
                language skills
              </Text>
            </View>

            <TouchableOpacity
              className="bg-blue-500 p-4 rounded-xl mb-6 flex-row items-center justify-center"
              onPress={handleStartSetup}
            >
              <BookOpen size={24} color="white" />
              <Text className="text-white font-bold text-lg ml-2">
                Start New Conversation
              </Text>
            </TouchableOpacity>

            <Text className="text-lg font-semibold text-gray-800 mb-3">
              Recent Conversations
            </Text>
            <ScrollView className="mb-4">
              {recentConversations.map((convo, index) => (
                <View
                  key={index}
                  className="bg-gray-100 p-3 rounded-lg mb-3 flex-row justify-between items-center"
                >
                  <View>
                    <Text className="font-medium text-gray-800">
                      {convo.topic}
                    </Text>
                    <Text className="text-sm text-gray-600">
                      {convo.difficulty} • {convo.date}
                    </Text>
                  </View>
                  <View className="bg-white p-2 rounded-full">
                    <History size={18} color="#3b82f6" />
                  </View>
                </View>
              ))}
            </ScrollView>

            <Text className="text-lg font-semibold text-gray-800 mb-3">
              Your Progress
            </Text>
            <View className="bg-gray-100 p-4 rounded-lg mb-4">
              <View className="flex-row justify-between items-center mb-3">
                <Text className="font-medium text-gray-800">
                  Weekly Practice
                </Text>
                <View className="bg-blue-100 px-2 py-1 rounded">
                  <Text className="text-blue-600 font-medium">4/7 days</Text>
                </View>
              </View>
              <View className="flex-row justify-between mb-2">
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <View
                    key={day}
                    className={`h-8 w-8 rounded-full ${day <= 4 ? "bg-blue-500" : "bg-gray-300"} items-center justify-center`}
                  >
                    <Text className="text-white font-medium">{day}</Text>
                  </View>
                ))}
              </View>
              <View className="flex-row items-center mt-2">
                <BarChart2 size={18} color="#4b5563" />
                <Text className="text-gray-600 ml-1">
                  57% improvement this week
                </Text>
              </View>
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      {activeScreen === "home" && (
        <View className="flex-row justify-between items-center px-4 py-2">
          <View className="flex-row items-center">
            <Image
              source={{
                uri: "https://api.dicebear.com/7.x/avataaars/svg?seed=language",
              }}
              style={{ width: 40, height: 40 }}
              className="rounded-full bg-gray-200"
            />
            <Text className="font-bold text-lg ml-2">Hi, Learner!</Text>
          </View>
          <TouchableOpacity className="p-2">
            <Settings size={24} color="#4b5563" />
          </TouchableOpacity>
        </View>
      )}
      {renderScreen()}
    </SafeAreaView>
  );
}

// Mock data for recent conversations
const recentConversations = [
  {
    topic: "Ordering at a Restaurant",
    difficulty: "Intermediate",
    date: "Today",
  },
  {
    topic: "Job Interview Practice",
    difficulty: "Advanced",
    date: "Yesterday",
  },
  {
    topic: "Asking for Directions",
    difficulty: "Beginner",
    date: "3 days ago",
  },
];
