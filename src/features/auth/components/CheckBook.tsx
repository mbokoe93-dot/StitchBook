import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { styles } from "../styles/checkbox.styles";

interface CheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Checkbox({
  label,
  checked,
  onChange,
  disabled = false,
}: CheckboxProps): React.JSX.Element {
  const [internalChecked, setInternalChecked] = useState(checked ?? false);
  const isChecked = checked ?? internalChecked;

  const toggleCheckbox = () => {
    if (disabled) {
      return;
    }

    const nextChecked = !isChecked;
    if (checked === undefined) {
      setInternalChecked(nextChecked);
    }
    onChange?.(nextChecked);
  };

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isChecked, disabled }}
      disabled={disabled}
      hitSlop={8}
      onPress={toggleCheckbox}
      style={styles.row}
    >
      <View style={[styles.box, isChecked && styles.boxChecked]}>
        {isChecked ? <View style={styles.checkmark} /> : null}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}
