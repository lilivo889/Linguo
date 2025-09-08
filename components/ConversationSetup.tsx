import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { ChevronLeft, ChevronRight, Check } from "lucide-react-native";

interface ConversationSetupProps {
  onStartConversation?: (difficulty: string, topic: string) => void;
  onBack?: () => void;
}

const difficultyLevels = [
  {
    id: "beginner",
    label: "Beginner",
    description: "Basic vocabulary and simple sentences",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    description: "More complex grammar and everyday topics",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "Fluent conversations with nuanced vocabulary",
  },
];

const conversationTopics = [
  {
    id: "introductions",
    label: "Introductions",
    description: "Learn how to introduce yourself",
  },
  {
    id: "restaurant",
    label: "At the Restaurant",
    description: "Order food and have conversations while dining",
  },
  {
    id: "shopping",
    label: "Shopping",
    description: "Navigate stores and make purchases",
  },
  {
    id: "travel",
    label: "Travel",
    description: "Ask for directions and book accommodations",
  },
  {
    id: "business",
    label: "Business Meeting",
    description: "Professional conversations in a work setting",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    description: "Discuss symptoms and medical concerns",
  },
];

const ConversationSetup: React.FC<ConversationSetupProps> = ({
  onStartConversation = () => {},
  onBack = () => {},
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState("beginner");
  const [selectedTopic, setSelectedTopic] = useState("introductions");

  return (
    <View className="bg-white p-4 rounded-lg shadow-md w-full h-full">
      <View className="flex-row justify-between items-center mb-6">
        <TouchableOpacity onPress={onBack} className="flex-row items-center">
          <ChevronLeft size={20} color="#4B5563" />
          <Text className="text-gray-600 ml-1">Back</Text>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-center text-gray-800">
          New Conversation
        </Text>
        <View style={{ width: 50 }} />
      </View>

      {/* Difficulty Level Selector */}
      <View className="mb-6">
        <Text className="text-lg font-semibold mb-3 text-gray-800">
          Select Difficulty Level
        </Text>
        <View className="space-y-3">
          {difficultyLevels.map((level) => (
            <TouchableOpacity
              key={level.id}
              className={`p-3 rounded-lg flex-row justify-between items-center ${selectedDifficulty === level.id ? "bg-blue-100 border border-blue-300" : "bg-gray-100"}`}
              onPress={() => setSelectedDifficulty(level.id)}
            >
              <View>
                <Text className="font-medium text-gray-800">{level.label}</Text>
                <Text className="text-xs text-gray-500">
                  {level.description}
                </Text>
              </View>
              {selectedDifficulty === level.id && (
                <Check size={20} color="#3B82F6" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Topic Chooser */}
      <View className="mb-6">
        <Text className="text-lg font-semibold mb-3 text-gray-800">
          Choose a Topic
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 20 }}
          className="pb-2"
        >
          {conversationTopics.map((topic) => (
            <TouchableOpacity
              key={topic.id}
              className={`mr-3 p-3 rounded-lg w-40 ${selectedTopic === topic.id ? "bg-blue-100 border border-blue-300" : "bg-gray-100"}`}
              onPress={() => setSelectedTopic(topic.id)}
            >
              <Text className="font-medium text-gray-800">{topic.label}</Text>
              <Text className="text-xs text-gray-500 mt-1">
                {topic.description}
              </Text>
              {selectedTopic === topic.id && (
                <View className="absolute top-2 right-2">
                  <Check size={16} color="#3B82F6" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Start Button */}
      <TouchableOpacity
        className="bg-blue-500 py-4 px-6 rounded-lg items-center flex-row justify-center mt-4"
        onPress={() => onStartConversation(selectedDifficulty, selectedTopic)}
      >
        <Text className="text-white font-bold text-lg mr-2">
          Start Conversation
        </Text>
        <ChevronRight size={20} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default ConversationSetup;
