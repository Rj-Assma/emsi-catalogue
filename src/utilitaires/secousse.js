import { useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { Accelerometer } from "expo-sensors";

// Appelle quandSecoue() quand on secoue le téléphone, seulement si l'écran est affiché
export function useSecousse(quandSecoue) {
  useFocusEffect(
    useCallback(() => {
      Accelerometer.setUpdateInterval(200);
      const abonnement = Accelerometer.addListener(({ x, y, z }) => {
        const force = Math.sqrt(x * x + y * y + z * z);
        if (force > 2.2) quandSecoue();
      });
      return () => abonnement.remove();
    }, [quandSecoue])
  );
}
