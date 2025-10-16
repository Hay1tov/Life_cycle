import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Products = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('https://fakestoreapi.com/products/')
        setUsers(res.data);
      } catch (error) {
        console.error("Xatolik:", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className='flex flex-wrap '>
      {users.map(user => (
        <div key={user.id} className=''>
          <h1 >{user.rating}</h1>
        </div>
      ))}
    </div>
  )
}

export default Products
