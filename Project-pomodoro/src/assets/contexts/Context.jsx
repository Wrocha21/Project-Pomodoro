import { createContext, useState } from "react";

 export const AuthContext = createContext();

export function AuthProvider({children}){
  const [timeText,setTimeText] = useState("60:00")
  return (
    <AuthContext.Provider value={{timeText,setTimeText}}>
      {children}
    </AuthContext.Provider>
  )
}

