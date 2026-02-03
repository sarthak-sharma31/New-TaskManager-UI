import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import UserCard from '../../components/Cards/UserCard';
import UserCardSkeleton from '../../components/Cards/UserCardSkeleton';

export default function ManageUsers() {

  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);


  const getAllUsers = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_PATHS.USERS.GET_ALL_USERS);

      if (response.data?.usersWithTaskCounts?.length > 0) {
        setAllUsers(response.data.usersWithTaskCounts);
      } else {
        setAllUsers([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    getAllUsers();
    return () => { };
  }, []);

  return (
    <DashboardLayout activeMenu={"Team Members"}>
      <div className="mt-5 mb-10">
        <div className="flex md:flex-row md:items-center justify-between">
          <h2 className="text-xl md:text-xl font-medium">Team Members</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
              <UserCardSkeleton key={index} />
            ))
            : allUsers.map((user) => (
              <UserCard key={user._id} userInfo={user} />
            ))}
        </div>

      </div>

    </DashboardLayout>
  )
}
