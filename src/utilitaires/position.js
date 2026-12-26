import * as Location from "expo-location";

// Renvoie { latitude, longitude, ville } ou null si refusé / impossible
export async function lirePosition() {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return null;
    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    const { latitude, longitude } = pos.coords;
    let ville = null;
    try {
      const [adresse] = await Location.reverseGeocodeAsync({ latitude, longitude });
      ville = adresse?.city ?? adresse?.region ?? null;
    } catch {
      // pas grave : on garde les coordonnées sans la ville
    }
    return { latitude, longitude, ville };
  } catch {
    return null;
  }
}
