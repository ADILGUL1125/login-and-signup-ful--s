import axios from "axios";
import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Nav from "./nav";
import cookie from "js-cookie"

const Users = () => {
    let token = cookie.get('token')
    console.log(token)
    let fetchalluser = async () => {
      const response = await axios.get("http://localhost:3000/users",{
        headers:{
            Authorization:`Bearer ${token}`
        }
      });
      //    console.log(response.data.data)
      return response.data.data;
    };
    const { data, isError, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => fetchalluser(),
  });

  return (
    <>
      <Nav />
      <div>
        {isError ? (
          <span>error in loading users ...</span>
        ) : isLoading ? (
          <span>loading ....</span>
        ) : (
          <div>

                            {data?.map((user) => (
                                <div key={user._id} className='p-4 m-2 border border-gray-300 rounded-lg shadow-md'>

                                    <div className='mb-2 flex justify-between items-center'>
                                        <h2 className='text-xl font-semibold'>{user.name} </h2>
                                        <p className='text-gray-600'>Age: {user.age}</p>
                                        <button className="bg-blue-600 p-3 text-white font-bold rounded-lg">add friend</button>
                                    </div>

                                   

                                </div>))}
                        </div>
        )}
      </div>
    </>
  );
};

export default Users;
