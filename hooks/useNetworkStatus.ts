import { useState, useEffect } from "react";
import NetInfo from "@react-native-community/netinfo";

export function useNetworkStatus(): boolean {
  const [isConnected, setIsConnected] = useState<boolean>(true); 

  useEffect(() => {
    // fetch initial status
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected ?? true); 
    });

    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected ?? true); 
    });

    return () => unsubscribe();
  }, []);

  return isConnected;
}
