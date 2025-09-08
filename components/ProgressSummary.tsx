import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import {
  BarChart2,
  BookOpen,
  Clock,
  Award,
  ArrowRight,
  Home,
} from "lucide-react-native";

interface ProgressMetric {
  label: string;
  value: number;
  unit: string;
  icon: React.ReactNode;
}

interface VocabularyItem {
  word: string;
  usageCount: number;
  mastery: number; // 0-100
}

interface GrammarMistake {
  mistake: string;
  correction: string;
  occurrences: number;
}

interface ProgressSummaryProps {
  sessionDuration?: number; // in minutes
  vocabularyUsed?: VocabularyItem[];
  grammarMistakes?: GrammarMistake[];
  topicName?: string;
  proficiencyScore?: number; // 0-100
  onStartNewConversation?: () => void;
  onReturnHome?: () => void;
}

const ProgressSummary: React.FC<ProgressSummaryProps> = ({
  sessionDuration = 15,
  vocabularyUsed = [
    { word: "hello", usageCount: 5, mastery: 90 },
    { word: "goodbye", usageCount: 3, mastery: 85 },
    { word: "please", usageCount: 7, mastery: 75 },
    { word: "thank you", usageCount: 4, mastery: 95 },
    { word: "excuse me", usageCount: 2, mastery: 60 },
  ],
  grammarMistakes = [
    {
      mistake: "I go to store",
      correction: "I go to the store",
      occurrences: 2,
    },
    { mistake: "She have a cat", correction: "She has a cat", occurrences: 1 },
    {
      mistake: "They was happy",
      correction: "They were happy",
      occurrences: 3,
    },
  ],
  topicName = "Daily Routines",
  proficiencyScore = 78,
  onStartNewConversation = () => {},
  onReturnHome = () => {},
}) => {
  const progressMetrics: ProgressMetric[] = [
    {
      label: "Duration",
      value: sessionDuration,
      unit: "min",
      icon: <Clock size={24} color="#6366f1" />,
    },
    {
      label: "Vocabulary",
      value: vocabularyUsed.length,
      unit: "words",
      icon: <BookOpen size={24} color="#8b5cf6" />,
    },
    {
      label: "Proficiency",
      value: proficiencyScore,
      unit: "%",
      icon: <Award size={24} color="#ec4899" />,
    },
    {
      label: "Grammar",
      value: grammarMistakes.length,
      unit: "errors",
      icon: <BarChart2 size={24} color="#f59e0b" />,
    },
  ];

  return (
    <View className="flex-1 bg-white p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-800 mb-1">
            Conversation Summary
          </Text>
          <Text className="text-gray-500">Topic: {topicName}</Text>
        </View>

        {/* Progress Metrics */}
        <View className="flex-row flex-wrap justify-between mb-6">
          {progressMetrics.map((metric, index) => (
            <View
              key={index}
              className="w-[48%] bg-gray-50 rounded-xl p-4 mb-3"
            >
              <View className="flex-row items-center mb-2">
                {metric.icon}
                <Text className="ml-2 text-gray-600 font-medium">
                  {metric.label}
                </Text>
              </View>
              <Text className="text-2xl font-bold text-gray-800">
                {metric.value}{" "}
                <Text className="text-sm text-gray-500">{metric.unit}</Text>
              </Text>
            </View>
          ))}
        </View>

        {/* Vocabulary Usage */}
        <View className="mb-6 bg-gray-50 rounded-xl p-4">
          <Text className="text-xl font-bold text-gray-800 mb-3">
            Vocabulary Usage
          </Text>
          {vocabularyUsed.map((item, index) => (
            <View
              key={index}
              className="flex-row justify-between items-center mb-3 pb-2 border-b border-gray-200"
            >
              <Text className="text-gray-800 font-medium">{item.word}</Text>
              <View className="flex-row items-center">
                <Text className="text-gray-500 mr-3">
                  Used {item.usageCount}x
                </Text>
                <View className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <View
                    className="h-full bg-green-500"
                    style={{ width: `${item.mastery}%` }}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Grammar Mistakes */}
        <View className="mb-6 bg-gray-50 rounded-xl p-4">
          <Text className="text-xl font-bold text-gray-800 mb-3">
            Grammar Improvement
          </Text>
          {grammarMistakes.map((mistake, index) => (
            <View key={index} className="mb-3 pb-3 border-b border-gray-200">
              <View className="flex-row justify-between">
                <Text className="text-red-500 line-through">
                  {mistake.mistake}
                </Text>
                <Text className="text-gray-500 text-xs">
                  {mistake.occurrences}x
                </Text>
              </View>
              <Text className="text-green-600">{mistake.correction}</Text>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View className="flex-row justify-between mb-6">
          <TouchableOpacity
            onPress={onStartNewConversation}
            className="flex-row items-center justify-center bg-indigo-600 rounded-lg py-3 px-4 flex-1 mr-2"
          >
            <Text className="text-white font-medium mr-2">
              New Conversation
            </Text>
            <ArrowRight size={18} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onReturnHome}
            className="flex-row items-center justify-center bg-gray-200 rounded-lg py-3 px-4 flex-1 ml-2"
          >
            <Home size={18} color="#4b5563" />
            <Text className="text-gray-700 font-medium ml-2">Home</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProgressSummary;
