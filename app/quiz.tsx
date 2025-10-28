
import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Platform } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { IconSymbol } from "@/components/IconSymbol";
import { colors } from "@/styles/commonStyles";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function QuizScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const quizType = params.type as string || 'Quiz';

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);

  const questions: Question[] = [
    {
      id: '1',
      question: 'What is 2 + 2?',
      options: ['3', '4', '5', '6'],
      correctAnswer: 1,
    },
    {
      id: '2',
      question: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correctAnswer: 2,
    },
    {
      id: '3',
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: 1,
    },
  ];

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    const correct = selectedAnswer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
    if (correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      router.back();
    }
  };

  const getOptionStyle = (index: number) => {
    if (!showResult) {
      return selectedAnswer === index ? styles.optionSelected : styles.option;
    }
    if (index === currentQuestion.correctAnswer) {
      return styles.optionCorrect;
    }
    if (selectedAnswer === index && !isCorrect) {
      return styles.optionIncorrect;
    }
    return styles.option;
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: quizType,
          headerBackTitle: "Back",
          headerTintColor: Platform.OS === 'ios' ? colors.primary : '#FFFFFF',
          headerStyle: Platform.OS === 'ios' ? undefined : {
            backgroundColor: colors.primary,
          },
        }}
      />
      <View style={styles.container}>
        <LinearGradient
          colors={['#4C8BF5', '#7454F2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>
              Question {currentQuestionIndex + 1} of {questions.length}
            </Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <Animated.View
            key={currentQuestion.id}
            entering={FadeInDown.springify()}
            style={styles.questionCard}
          >
            <Text style={styles.questionText}>{currentQuestion.question}</Text>
          </Animated.View>

          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => (
              <Animated.View
                key={index}
                entering={FadeInUp.delay(index * 100).springify()}
              >
                <Pressable
                  style={getOptionStyle(index)}
                  onPress={() => handleAnswerSelect(index)}
                  disabled={showResult}
                >
                  <Text style={[
                    styles.optionText,
                    selectedAnswer === index && !showResult && styles.optionTextSelected,
                    showResult && index === currentQuestion.correctAnswer && styles.optionTextCorrect,
                    showResult && selectedAnswer === index && !isCorrect && styles.optionTextIncorrect,
                  ]}>
                    {option}
                  </Text>
                  {showResult && index === currentQuestion.correctAnswer && (
                    <IconSymbol name="checkmark.circle.fill" color={colors.success} size={24} />
                  )}
                  {showResult && selectedAnswer === index && !isCorrect && (
                    <IconSymbol name="xmark.circle.fill" color={colors.accent} size={24} />
                  )}
                </Pressable>
              </Animated.View>
            ))}
          </View>

          {showResult && (
            <Animated.View
              entering={FadeInUp.springify()}
              style={[
                styles.resultCard,
                isCorrect ? styles.resultCardCorrect : styles.resultCardIncorrect
              ]}
            >
              <IconSymbol
                name={isCorrect ? "checkmark.circle.fill" : "xmark.circle.fill"}
                color="#FFFFFF"
                size={32}
              />
              <Text style={styles.resultText}>
                {isCorrect ? 'Correct! Well done!' : 'Incorrect. Try again next time!'}
              </Text>
            </Animated.View>
          )}

          <View style={styles.buttonContainer}>
            {!showResult ? (
              <Pressable
                style={[
                  styles.submitButton,
                  selectedAnswer === null && styles.submitButtonDisabled
                ]}
                onPress={handleSubmit}
                disabled={selectedAnswer === null}
              >
                <Text style={styles.submitButtonText}>Check Answer</Text>
              </Pressable>
            ) : (
              <Pressable
                style={styles.nextButton}
                onPress={handleNext}
              >
                <Text style={styles.nextButtonText}>
                  {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish'}
                </Text>
              </Pressable>
            )}
          </View>

          <View style={styles.scoreContainer}>
            <Text style={styles.scoreText}>Score: {score}/{questions.length}</Text>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 20 : 80,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  progressContainer: {
    gap: 8,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  questionCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
    elevation: 3,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  option: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionSelected: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionCorrect: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionIncorrect: {
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionText: {
    fontSize: 16,
    color: colors.text,
    flex: 1,
  },
  optionTextSelected: {
    fontWeight: '600',
    color: colors.primary,
  },
  optionTextCorrect: {
    fontWeight: '600',
    color: colors.success,
  },
  optionTextIncorrect: {
    fontWeight: '600',
    color: colors.accent,
  },
  resultCard: {
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  resultCardCorrect: {
    backgroundColor: colors.success,
  },
  resultCardIncorrect: {
    backgroundColor: colors.accent,
  },
  resultText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
  },
  buttonContainer: {
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: colors.border,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  nextButton: {
    backgroundColor: colors.success,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
});
