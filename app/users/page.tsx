'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export interface User {
  id: number;
  name: string;
  company: string;
  username: string;
  email: string;
  address: string;
  zip: string;
  state: string;
  country: string;
  phone: string;
}


export default function UsersPage() {
    const [user,setUser] = useState([]);

    async function fetchUsers(){
        try {
            const result = await fetch("https://dummy-json.mock.beeceptor.com/users");
            const users = await result.json();
            setUser(users);
            
        } catch (error) {
            
        }
    }

    useEffect(()=>{
        fetchUsers();
    },[])
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Users</h1>

      <ul className="space-y-2">
        {user.map((user:User )=> (
          <li key={user.id}>
            <Link
              href={`/users/${user.id}`}
              className="text-blue-600 underline"
            >
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
