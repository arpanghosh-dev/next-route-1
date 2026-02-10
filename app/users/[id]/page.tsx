'use client'
import { use, useEffect, useState } from "react";
import { User } from "../page";
import { useParams } from "next/navigation";

export default function UserDetailsPage() {

    const params = useParams<{ id: string }>()

    const [user, setUser] = useState<User | null>(null);

    async function getUser(id: string) {
        try {
            const result = await fetch(`https://dummy-json.mock.beeceptor.com/users/${id}`);
            const user = await result.json();
            setUser(user);

        } catch (error) {

        }
    }

    useEffect(() => {
        getUser(params.id)
    }, [])


    return (
        <div className="p-6">
            <h1 className="text-xl font-semibold">
                User Details #{params.id}
            </h1>

            <p className="mt-4">
                {user?.address}
            </p>
        </div>
    )
}
