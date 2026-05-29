import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUsers } from '../services/api'

export default function Users() {
  const [users, setUsers] = useState<any[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const data = await getUsers()
      setUsers(data)
    } catch (error) {
      console.error(error)
      alert('Failed to fetch users')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Users Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition"
          >
            Logout
          </button>
        </div>

        {/* Users */}
        <div className="grid gap-4">
          {users.length > 0 ? (
            users.map((user) => (
              <div
                key={user._id}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm"
              >
                <h2 className="text-xl font-semibold text-gray-800">
                  {user.name}
                </h2>

                <p className="text-gray-600 mt-1">
                  {user.email}
                </p>

                {user.age && (
                  <p className="text-sm text-gray-400 mt-2">
                    Age: {user.age}
                  </p>
                )}
              </div>
            ))
          ) : (
            <div className="bg-white p-6 rounded-2xl border border-gray-200 text-center text-gray-500">
              No users found
            </div>
          )}
        </div>
      </div>
    </div>
  )
}