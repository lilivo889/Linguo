import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { AlertCircle, CheckCircle2, BookOpen } from "lucide-react-native";

interface FeedbackItem {
  type: "grammar" | "pronunciation" | "vocabulary";
  message: string;
  suggestion?: string;
}

interface FeedbackDisplayProps {
  feedbackItems?: FeedbackItem[];
  onDismiss?: () => void;
  visible?: boolean;
}

const FeedbackDisplay = ({
  feedbackItems = [
    {
      type: "grammar",
      message: "Incorrect verb tense",
      suggestion: 'Use past tense: "I went" instead of "I go"',
    },
    {
      type: "pronunciation",
      message: 'Difficulty with "th" sound',
      suggestion: "Try placing your tongue between your teeth",
    },
    {
      type: "vocabulary",
      message: "Limited word choice",
      suggestion: 'Consider using "delighted" instead of "happy"',
    },
  ],
  onDismiss = () => {},
  visible = true,
}: FeedbackDisplayProps) => {
  if (!visible) return null;

  const getIconForType = (type: FeedbackItem["type"]) => {
    switch (type) {
      case "grammar":
        return <AlertCircle size={18} color="#e11d48" />;
      case "pronunciation":
        return <AlertCircle size={18} color="#f59e0b" />;
      case "vocabulary":
        return <BookOpen size={18} color="#3b82f6" />;
      default:
        return <CheckCircle2 size={18} color="#10b981" />;
    }
  };

  const getColorForType = (type: FeedbackItem["type"]) => {
    switch (type) {
      case "grammar":
        return "bg-red-50 border-red-200";
      case "pronunciation":
        return "bg-amber-50 border-amber-200";
      case "vocabulary":
        return "bg-blue-50 border-blue-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const getTextColorForType = (type: FeedbackItem["type"]) => {
    switch (type) {
      case "grammar":
        return "text-red-700";
      case "pronunciation":
        return "text-amber-700";
      case "vocabulary":
        return "text-blue-700";
      default:
        return "text-gray-700";
    }
  };

  return (
    <View className="bg-white p-4 rounded-lg shadow-md border border-gray-200 w-full">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="font-bold text-lg text-gray-800">Feedback</Text>
        <TouchableOpacity onPress={onDismiss}>
          <Text className="text-gray-500">Dismiss</Text>
        </TouchableOpacity>
      </View>

      <View className="space-y-2">
        {feedbackItems.map((item, index) => (
          <View
            key={index}
            className={`p-3 rounded-md border ${getColorForType(item.type)}`}
          >
            <View className="flex-row items-center mb-1">
              {getIconForType(item.type)}
              <Text
                className={`ml-2 font-medium ${getTextColorForType(item.type)}`}
              >
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              </Text>
            </View>
            <Text className="text-gray-700">{item.message}</Text>
            {item.suggestion && (
              <Text className="text-gray-600 italic mt-1">
                {item.suggestion}
              </Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default FeedbackDisplay;
