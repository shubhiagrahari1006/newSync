import { ref, onValue, update } from "firebase/database";
import { database } from "./firebaseConfig";

// Live bus data listen (Passenger)
export const listenBusData = (busId, callback) => {
  const busRef = ref(database, `buses/${busId}`);
  onValue(busRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(snapshot.val());
    }
  });
};

// Update bus data (Driver)
export const updateBusData = (busId, data) => {
  const busRef = ref(database, `buses/${busId}`);
  return update(busRef, data);
};
