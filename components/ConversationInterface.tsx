import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Mic, Send, X } from "lucide-react-native";
import FeedbackDisplay from "./FeedbackDisplay";

type Message = {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
  feedback?: {
    grammar?: { text: string; suggestion: string }[];
    pronunciation?: { word: string; correction: string }[];
    vocabulary?: { word: string; suggestion: string }[];
  };
};

type ConversationInterfaceProps = {
  onEndConversation?: () => void;
  difficulty?: "beginner" | "intermediate" | "advanced";
  topic?: string;
};

const ConversationInterface = ({
  onEndConversation = () => {},
  difficulty = "beginner",
  topic = "Ordering at a restaurant",
}: ConversationInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: `Hello! I'm your ${difficulty} level language tutor. Let's practice ${topic}. How can I help you today?`,
      sender: "ai",
      timestamp: new Date(),
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);

  const handleSendMessage = () => {
    if (inputText.trim() === "") return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
      // Example feedback that would come from AI in a real implementation
      feedback: {
        grammar: [{ text: "I wants", suggestion: "I want" }],
        pronunciation: [],
        vocabulary: [{ word: "food", suggestion: "meal, dish, cuisine" }],
      },
    };

    setMessages([...messages, userMessage]);
    setInputText("");

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiResponses = [
        "That's a good start! How would you like your meal prepared?",
        "Great choice! Would you like any side dishes with that?",
        "I understand. Could you tell me more about your dietary preferences?",
      ];

      const aiMessage: Message = {
        id: Date.now().toString(),
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const toggleRecording = () => {
    // In a real implementation, this would start/stop voice recording
    setIsRecording(!isRecording);

    if (isRecording) {
      // Simulate receiving voice input
      setInputText("I wants to order some food please.");
    }
  };

  const toggleFeedback = (messageId: string) => {
    if (selectedMessage === messageId) {
      setSelectedMessage(null);
    } else {
      setSelectedMessage(messageId);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <View className="flex-1 p-4">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-lg font-bold">{topic}</Text>
            <Text className="text-sm text-gray-500 capitalize">
              {difficulty} level
            </Text>
          </View>
          <TouchableOpacity
            onPress={onEndConversation}
            className="p-2 rounded-full bg-gray-100"
          >
            <X size={20} color="#374151" />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView className="flex-1">
          {messages.map((message) => (
            <View key={message.id} className="mb-4">
              <TouchableOpacity
                onPress={() =>
                  message.sender === "user" &&
                  message.feedback &&
                  toggleFeedback(message.id)
                }
                className={`rounded-2xl p-3 max-w-[85%] ${message.sender === "ai" ? "bg-blue-100 self-start" : "bg-gray-100 self-end ml-auto"}`}
              >
                <Text>{message.text}</Text>
                {message.sender === "user" && message.feedback && (
                  <Text className="text-xs text-blue-500 mt-1">
                    Tap for feedback
                  </Text>
                )}
              </TouchableOpacity>

              {/* Show feedback if this message is selected */}
              {selectedMessage === message.id && message.feedback && (
                <FeedbackDisplay
                  grammar={message.feedback.grammar || []}
                  pronunciation={message.feedback.pronunciation || []}
                  vocabulary={message.feedback.vocabulary || []}
                />
              )}
            </View>
          ))}
        </ScrollView>

        {/* Input area */}
        <View className="flex-row items-center mt-2 border border-gray-300 rounded-full px-4 py-2">
          <TextInput
            className="flex-1 mr-2"
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type your message..."
            multiline
          />
          <TouchableOpacity
            onPress={toggleRecording}
            className={`p-2 rounded-full mr-2 ${isRecording ? "bg-red-500" : "bg-gray-200"}`}
          >
            <Mic size={20} color={isRecording ? "#ffffff" : "#374151"} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSendMessage}
            disabled={inputText.trim() === ""}
            className={`p-2 rounded-full ${inputText.trim() === "" ? "bg-gray-200" : "bg-blue-500"}`}
          >
            <Send
              size={20}
              color={inputText.trim() === "" ? "#9CA3AF" : "#ffffff"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ConversationInterface;
