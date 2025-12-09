import {create} from "zustand"
import cookie from "js-cookie"
import axios from "axios"

(async()=>{
   try {
    const token = cookie.get('token');
  if (token) {
      let response = await axios.get('http://localhost:3000/auth/user', {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      })
      // console.log("user data from authStore:", response.data.data);
      useauth.setState({ user: response.data.data });
  }
  } catch (error) {
    
    console.log("error in authStore useEffect:", error.response.data.error);

  }
 })()



const useauth = create((set) => ({
  user: null,
 
    updateuser: (newUser) => set({ user: newUser }),
}))
export default useauth