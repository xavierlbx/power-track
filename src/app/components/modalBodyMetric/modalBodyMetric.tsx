import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  type: number;
  locationName: string;
  onSubmit: (type: number, value: number) => void;
  existingDetails: { type: number; value: number }[];
}

export default function ModalDinamico({
  visible,
  onClose,
  type,
  locationName,
  onSubmit,
  existingDetails,
}: ModalProps) {
  const [inputValue, setInputValue] = useState<string>("");

  useEffect(() => {
    if (visible) {
      const existingData = existingDetails.find(
        (detail) => detail.type === type
      );
      setInputValue(existingData ? existingData.value.toString() : "");
    }
  }, [visible, type, existingDetails]);

  const handleSave = () => {
    const numericValue = parseFloat(inputValue);
    if (!isNaN(numericValue)) {
      onSubmit(type, numericValue);
      setInputValue("");
      onClose();
    } else {
      alert("Insira um valor válido.");
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableWithoutFeedback
        onPress={() => {
          onClose();
        }}
      >
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.modalContent}>
              <Text style={styles.modalText}>
                Adicionar medida: {locationName}
              </Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Insira o valor"
                value={inputValue}
                onChangeText={setInputValue}
              />
              <TouchableOpacity style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Salvar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  modalText: {
    fontSize: 18,
    marginBottom: 15,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#5533FF",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 10,
    width: "100%",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  cancelButton: {
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    width: "100%",
  },
  cancelButtonText: {
    color: "#FF3333",
    fontWeight: "bold",
  },
});
