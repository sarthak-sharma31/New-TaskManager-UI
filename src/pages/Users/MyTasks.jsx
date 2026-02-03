import React, { useEffect, useMemo, useState } from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import TaskStatusTabs from '../../components/TaskStatusTabs';
import TaskCard from '../../components/Cards/TaskCard';

export default function MyTasks() {
  const [allTasks, setAllTasks] = useState([]);
  const [tabs, setTabs] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');

  const navigate = useNavigate();

  // 🔹 TAB VALUE → TASK STATUS MAPPING
  const statusMap = {
    pending: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
  };

  const getAllTasks = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.TASKS.GET_ALL_TASKS
      );

      const tasks = response.data?.tasks || [];
      const statusSummary = response.data?.statusSummary || {};

      setAllTasks(tasks);

      setTabs([
        { label: 'All', value: 'all', count: statusSummary.all || 0 },
        { label: 'Pending', value: 'pending', count: statusSummary.pending || 0 },
        { label: 'In Progress', value: 'inProgress', count: statusSummary.inProgress || 0 },
        { label: 'Completed', value: 'completed', count: statusSummary.completed || 0 },
      ]);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    getAllTasks();
  }, []);

  // ✅ CORRECT FILTERING USING statusMap
  const filteredTasks = useMemo(() => {
    if (filterStatus === 'all') return allTasks;

    return allTasks.filter(
      (task) => task.status === statusMap[filterStatus]
    );
  }, [allTasks, filterStatus]);

  const handleClick = (taskID) => {
    navigate(`/user/task-details/${taskID}`);
  };
console.log({filteredTasks})
  return (
    <DashboardLayout activeMenu="My Tasks">
      <div className="my-5">
        <div className="flex items-center justify-between flex-wrap">
          <h2 className="text-xl font-medium">My Tasks</h2>

          {tabs.length > 0 && (
            <TaskStatusTabs
              tabs={tabs}
              activeTab={filterStatus}
              setActiveTab={setFilterStatus}
            />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {filteredTasks?.map((item) => (
            <TaskCard
              key={item._id}
              title={item.title}
              description={item.description}
              priority={item.priority}
              status={item.status}
              progress={item.progress}
              createdAt={item.createdAt}
              dueDate={item.dueDate}
              assignedTo={item.assignedTo?.map(
                (user) => user?.profileImageUrl
              )}
              attachmentCount={item.attachments?.length || 0}
              completedTodoCount={item.completedTodoCount || 0}
              todoChecklist={item.todoChecklist || []}
              onClick={() => handleClick(item._id)}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}