import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import auth from "../firebase/firebase.config";
// import { useGetUserByFirebaseIdQuery } from "../features/user/userApi";

export const AuthContext = createContext();

// eslint-disable-next-line react/prop-types
const UserContext = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser?.uid) {
        fetch(`${import.meta.env.VITE_SERVER_URL}/users?firebaseId=${currentUser.uid}`)
          .then((res) => res.json())
          .then((data) => {
            if (data?.data?.token) {
              localStorage.setItem("univast_token", data.data.token);
            }
            setUser(data.data.user);
            setUserRole(data.data.user.role);
            setLoading(false);
          })
          .catch(() => setLoading(false));
      } else {
        localStorage.removeItem("univast_token");
        setLoading(false);
        setUser(null);
        setUserRole(null);
      }
    });
    return () => unSubscribe();
  }, []);

  // console.log(user);
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const updateUser = (userInfo) => {
    return updateProfile(auth.currentUser, userInfo);
  };

  const logOut = () => {
    setLoading(true);
    localStorage.removeItem("univast_token");
    return signOut(auth);
  };

  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  const value = {
    createUser,
    updateUser,
    user,
    logIn,
    logOut,
    resetPassword,
    loading,
    userRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default UserContext;
