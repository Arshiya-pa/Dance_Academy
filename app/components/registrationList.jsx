'use client'
import React from 'react'
import { useState,useEffect} from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

  const RegistrationList = () => { 
      const [users, setUsers] = useState([]);
      const router = useRouter();

     useEffect(() => {
      const fetchData = async () => {
      try {
         const response = await axios.get('api/registration');
         setUsers(response.data);

         }catch (error) {
          console.error('Error fetching data:', error);
       } 
    };
    fetchData();
  }, []);
   
 const deleteUser = async (id) => {
        try {

            const confirmDelete = confirm("Are you sure to delete?");
            if (!confirmDelete) return;
            await axios.delete(`/api/registration/${id}`);

            // update UI instantly
            setUsers(users.filter(user => user._id !== id));
        } catch (error) {
            console.error("Delete Error:", error);
    }
};

     const onHandleEdit = (user) => {
      console.log(user);
      //If you want to send the selected user data to the next page, you should pass the id,firstname,lastname,email,
      // Phone in the URL using router.
       router.push(`/registrationUpdate?_id=${user._id}&FirstName=${user.FirstName}&LastName=${user.LastName}
        &Age=${user.Age}&Email=${user.Email}&Phone=${user.Phone}`);
      };

    return (
    <div className="min-h-screen bg-[#fdf7f7] flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg border border-pink-100 p-6 overflow-x-auto">
        
        <h1 className="text-2xl font-bold text-[#7a003c] mb-6">
          Student Registrations List
        </h1>

        <table className="w-full border-collapse min-w-225">
          
          <thead>
            <tr className="bg-[#b0004f] text-white">
              <th className="px-5 py-4 text-left rounded-tl-xl">
                FirstName
              </th>
              <th className="px-5 py-4 text-left">LastName</th>
              <th className="px-5 py-4 text-left">Age</th>
              <th className="px-5 py-4 text-left">Email</th>
              <th className="px-5 py-4 text-left">Phone</th>
              <th className="px-5 py-4 text-left rounded-tr-xl">
                Action
              </th>
           </tr>
          </thead>
          <tbody>
         {users.map((user, _id) => (
           <tr key={_id}>
            
             <td className="px-5 py-4">{user.FirstName}</td>
             <td className="px-5 py-4">{user.LastName}</td>
             <td className="px-5 py-4">{user.Age}</td>
             <td className="px-5 py-4">{user.Email}</td>
             <td className="px-5 py-4">{user.Phone}</td>

              <td className="px-5 py-4">
                <div className="flex gap-3">

                {/* onClick={() => onHandleEdit(user)} : It is used to run the function only when the button is clicked.
                It should run only when the button is clicked. */}
                      <button onClick={() => onHandleEdit(user)} className="bg-yellow-400 hover:bg-yellow-500
                       text-black font-semibold px-4 py-2 rounded-full shadow">
                        Edit
                       </button>
                      <button onClick={() => deleteUser(user._id)}
                      className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-4 py-2 rounded-full shadow">
                        ✕ Delete
                      </button>

                    </div>                  
                </td>
             </tr>     
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RegistrationList
