import React, { useEffect, useState } from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

interface NumberPreviewProps {
  numbers: number[];
  onNumberSelect: (isCorrect: boolean) => void;
}

export const NumberPreview: React.FC<NumberPreviewProps> = ({
  numbers,
  onNumberSelect,
}) => {
  const [countdown, setCountdown] = useState(5);
  const [gamePhase, setGamePhase] = useState<
    "select" | "ready" | "shuffle" | "guess" | "failed"
  >("select");
  const [selectedTargetNumber, setSelectedTargetNumber] = useState<
    number | null
  >(null);
  const [shuffledNumbers, setShuffledNumbers] = useState(numbers);
  const [correctPosition, setCorrectPosition] = useState(0);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  useEffect(() => {
    if (gamePhase === "ready" && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && gamePhase === "ready") {
      startShufflePhase();
    }
  }, [countdown, gamePhase]);

  const handleTargetNumberSelect = (number: number) => {
    if (gamePhase !== "select") return;

    setSelectedTargetNumber(number);
    setGamePhase("ready");
    setCountdown(5);
  };

  const startShufflePhase = () => {
    setGamePhase("shuffle");

    setTimeout(() => {
      shuffleNumbers();
    }, 1000);
  };

  const shuffleNumbers = () => {
    // Create shuffled array
    const shuffled = [...numbers];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Find new position of target number
    const newTargetIndex = shuffled.indexOf(selectedTargetNumber!);

    setShuffledNumbers(shuffled);
    setCorrectPosition(newTargetIndex);
    setGamePhase("guess");
  };

  const handleCardPress = (index: number) => {
    if (gamePhase !== "guess" || selectedCard !== null) return;

    setSelectedCard(index);
    const isCorrect = index === correctPosition;
    if (!isCorrect) {
      setGamePhase("failed");
    }

    setTimeout(() => {
      onNumberSelect(isCorrect);
    }, 500);
  };

  const resetGame = () => {
    setCountdown(5);
    setGamePhase("select");
    setSelectedTargetNumber(null);
    setSelectedCard(null);
    setShuffledNumbers(numbers);
    setCorrectPosition(0);
  };

  const getPhaseTitle = () => {
    switch (gamePhase) {
      case "select":
        return "Choose Your Lucky Number!";
      case "ready":
        return `Get Ready! Your number: ${selectedTargetNumber}`;
      case "shuffle":
        return "Shuffling...";
      case "guess":
        return `Find: ${selectedTargetNumber}`;
      case "failed":
        return "Game Over!";
      default:
        return "";
    }
  };

  const getCurrentNumbers = () => {
    if (gamePhase === "select" || gamePhase === "ready") {
      return numbers;
    }
    return shuffledNumbers;
  };

  const showNumber = (number: number, index: number) => {
    // Show numbers during select and ready phases
    if (
      gamePhase === "select" ||
      gamePhase === "ready" ||
      gamePhase === "failed"
    ) {
      return true;
    }
    // During guess phase, only show if card is selected
    return selectedCard === index;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{getPhaseTitle()}</Text>

      {/* Countdown (only during ready phase) */}
      {gamePhase === "ready" && (
        <View style={styles.countdownContainer}>
          <Text style={styles.countdown}>{countdown}</Text>
        </View>
      )}

      {/* Numbers Grid */}
      <View style={styles.numbersContainer}>
        {getCurrentNumbers().map((number, index) => {
          const isTargetNumber =
            selectedTargetNumber === number && gamePhase !== "guess";
          const isSelected = selectedCard === index;

          return (
            <TouchableOpacity
              key={`${gamePhase}-${index}`}
              style={[
                styles.numberCard,
                isTargetNumber && styles.targetCard,
                isSelected && styles.selectedCard,
              ]}
              onPress={() => {
                if (gamePhase === "select") {
                  handleTargetNumberSelect(number);
                } else if (gamePhase === "guess") {
                  handleCardPress(index);
                }
              }}
              disabled={
                gamePhase === "ready" ||
                gamePhase === "shuffle" ||
                gamePhase === "failed"
              }
            >
              <Text style={styles.numberText}>
                {showNumber(number, index) ? number : "?"}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Instructions */}
      <View style={styles.instructionContainer}>
        <Text style={styles.instructionText}>
          {gamePhase === "select" && "Tap a number to begin!"}
          {gamePhase === "ready" && `Shuffling in ${countdown} seconds...`}
          {gamePhase === "shuffle" && "Shuffling number..."}
          {gamePhase === "guess" && "Tap where you think your number is!"}
          {gamePhase === "failed" && "Better luck next time!"}
        </Text>
      </View>

      {/* Reset Button */}
      {gamePhase === "guess" ||
        (gamePhase === "failed" && (
          <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
            <Text style={styles.resetButtonText}>🎮 New Game</Text>
          </TouchableOpacity>
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 20,
    textAlign: "center",
  },

  countdownContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#ff6b6b",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  countdown: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },

  // Numbers Grid
  numbersContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: 30,
  },
  numberCard: {
    width: (width - 80) / 3,
    height: 80,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ddd",
  },
  targetCard: {
    backgroundColor: "#3CB371",
    borderColor: "#7CFC00",
  },
  selectedCard: {
    backgroundColor: "#ff6b6b",
    borderColor: "#ff6b6b",
  },
  numberText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000000",
  },

  // Instructions
  instructionContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: 15,
    borderRadius: 8,
  },
  instructionText: {
    fontSize: 16,
    color: "#00000",
    textAlign: "center",
  },

  // Reset Button
  resetButton: {
    marginTop: 20,
    backgroundColor: "rgba(46, 213, 115, 0.2)",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: "#2ed573",
  },
  resetButtonText: {
    color: "#2ed573",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
