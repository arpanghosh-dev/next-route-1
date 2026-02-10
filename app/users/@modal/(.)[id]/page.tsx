'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { use, useEffect, useState } from 'react'
import { User } from '../../page'

export default function UserModal() {

    const params = useParams<{ id: string }>()
    const router = useRouter()
    const [user, setUser] = useState<User | null>(null);

    async function getUser(id: string) {
        try {
            const result = await fetch(`https://dummy-json.mock.beeceptor.com/users/${params.id}`);
            const user = await result.json();
            setUser(user);

        } catch (error) {

        }
    }

    useEffect(() => {
        getUser(params.id)
    }, [])

    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
            <div className="bg-amber-800 w-[400] rounded-lg p-6">
        
                <h2 className="text-lg font-semibold mb-2">
                    User Preview #{params.id}
                </h2>

                <p className="text-sm text-gray-100 mb-6">
                    {user?.name}
                </p>

                <div className="flex justify-between">
                    <button
                        onClick={() => router.back()}
                        className="px-4 py-2 border rounded"
                    >
                        Close
                    </button>
                </div>
            
            </div>
        </div>
    )
}
