import { useEffect } from "react";
import { useRouter } from "expo-router";
import { getUser } from "@/storage/secureStore";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/slices/authSlice";

export default function Index() {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const checkSession = async () => {
      const user = await getUser();
      if (user) {
        dispatch(setUser(user));
        router.replace("/(tabs)/home"); // logged-in → tabs / home
      } else {
        router.replace("/login"); // not logged-in → login
      }
    };
    checkSession();
  }, []);

  return null;
}
