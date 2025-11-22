import { View, Text } from "react-native";
import React from "react";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const Header = () => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const todos = useQuery(api.todos.getTodos);
  const completedTodos = todos?.filter((todo) => todo.isCompleted).length || 0;
  const totalCount = todos?.length || 0;
  const progressCount =
    totalCount > 0 ? Math.round((completedTodos / totalCount) * 100) : 0;

  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        <LinearGradient
          colors={colors.gradient.primary}
          style={homeStyles.iconContainer}
        >
          <Ionicons name="list" size={28} />
        </LinearGradient>
        <View style={homeStyles.titleTextContainer}>
          <Text style={homeStyles.title}>RN-TODO</Text>
          <Text style={homeStyles.subtitle}>
            {completedTodos} of {totalCount} tasks completed ({progressCount}
            %)
          </Text>
        </View>
      </View>
      {/* progressbar  */}

      <View style={homeStyles.progressContainer}>
        <View style={homeStyles.progressBarContainer}>
          <View style={homeStyles.progressBar}>
            <LinearGradient
              colors={colors.gradient.success}
              style={[homeStyles.progressFill, { width: `${progressCount}%` }]}
            />
          </View>
          <Text style={homeStyles.progressText}>{progressCount}%</Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
