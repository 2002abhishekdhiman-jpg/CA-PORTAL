'use client';
import React, { useEffect, useState } from "react";
import { GenericSection } from "@/app/components/dashboard/GenericSection";
import { TaskStats } from "@/app/components/dashboard/tasks/TaskStats";
import { TaskFilters } from "@/app/components/dashboard/tasks/TaskFilters";
import { TaskPreview } from "@/app/components/dashboard/tasks/TaskPreview";
import {
  getTasks,
  createTask,
  updateTask as updateTaskAPI,
  deleteTask as deleteTaskAPI,
} from "@/app/api/services/taskService";
import { getClients } from "@/app/api/services/clientService";

const STATUS_OPTIONS = [
  { label: "Not Started", value: "Not Started" },
  { label: "In Progress", value: "In Progress" },
  { label: "Waiting for Client", value: "Waiting for Client" },
  { label: "Review", value: "Review" },
  { label: "Completed", value: "Completed" },
  { label: "Cancelled", value: "Cancelled" },
];

const PRIORITY_STYLES = {
  High: "text-red-600 dark:text-red-400",
  Medium: "text-amber-600 dark:text-amber-400",
  Low: "text-green-600 dark:text-green-400",
};

const isTaskOverdue = (task) => {
  if (!task.dueDate) return false;
  if (task.status === "Completed") {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
};


export const TasksSection = () => {

  const [priority, setPriority] = useState("All");
  const [category, setCategory] = useState("All");
  const [tasks, setTasks] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);


  const loadTaskData = async () => {
    try {
      setLoading(true);

      const [clientsData, tasksData] = await Promise.all([
        getClients(),
        getTasks(),
      ]);

      setClients(clientsData || []);
      setTasks(tasksData || []);
    } catch (error) {
      console.error("Failed to load task data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTaskData();
  }, []);

  const addTask = async (data) => {
    try {
      const newTask = await createTask(data);

      setTasks((prev) => [
        newTask,
        ...prev,
      ]);

      return newTask;
    } catch (error) {
      console.error("Failed to create task:", error);
      throw error;
    }
  };

  const updateTask = async (id, data) => {
    try {
      const updatedTask = await updateTaskAPI(id, data);

      setTasks((prev) =>
        prev.map((item) =>
          item._id === id
            ? updatedTask
            : item
        )
      );

      return updatedTask;
    } catch (error) {
      console.error("Failed to update task:", error);
      throw error;
    }
  };


  const deleteTask = async (id) => {
    try {
      await deleteTaskAPI(id);

      setTasks((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete task:", error);
      throw error;
    }
  };

  const taskFilter = (task) => {
    if (priority !== "All" && task.priority !== priority) {
      return false;
    }
    if (category !== "All" && task.category !== category) {
      return false;
    }
    return true;
  };


  return (
    <>
      <TaskStats tasks={tasks} />
      <GenericSection
        title="Tasks"
        addLabel="+ Add Task"
        data={tasks}
        onAdd={addTask}
        onUpdate={updateTask}
        onDelete={deleteTask}
        loading={loading}
        searchKeys={[
          "clientName",
          "title",
          "assignedTo",
          "category",
        ]}
        statusOptions={STATUS_OPTIONS}
        confirmDeleteLabel="this task"
        enableClientImport={true}
        clients={clients}
        customFilterFunction={taskFilter}
        customPreview={(item) => (
          <TaskPreview task={item} />
        )}
        customFilters={
          <TaskFilters

            priority={priority}
            setPriority={setPriority}

            category={category}
            setCategory={setCategory}

          />
        }
        rowActions={(item) => (
          <div className="flex gap-2">
            {
              item.status === "Not Started" && (
                <button
                  onClick={() =>
                    updateTask(item._id, {
                      status: "In Progress",
                    })
                  }
                  className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs">
                  Start
                </button>
              )
            }
            {
              item.status !== "Completed" &&
              item.status !== "Cancelled" && (
                <button
                  onClick={() =>
                    updateTask(item._id, {
                      status: "Waiting for Client",
                    })
                  }
                  className="px-3 py-1 rounded-lg bg-amber-500 text-white text-xs">
                  Waiting
                </button>
              )
            }
            {
              item.status !== "Completed" && (
                <button
                  onClick={() =>
                    updateTask(item._id, {
                      status: "Completed",
                    })
                  }
                  className="px-3 py-1 rounded-lg bg-green-600 text-white text-xs"
                >
                  Complete
                </button>
              )
            }
          </div>
        )}
        columns={[
          { key: "clientName", label: "Client" },
          { key: "title", label: "Task" },
          {
            key: "priority",
            label: "Priority",
            render: (item) => (
              <span className={`font-semibold ${PRIORITY_STYLES[item.priority] || ""}`}>
                {item.priority}
              </span>
            ),
          },
          { key: "assignedTo", label: "Assigned To" },
          {
            key: "dueDate",
            label: "Due Date",
            render: (item) => (
              <div>
                <p>{item.dueDate || "-"}</p>
                {
                  isTaskOverdue(item) && (<span className="text-xs text-red-600 font-semibold">Overdue</span>)
                }
              </div>
            )
          },
          { key: "status", label: "Status" },
        ]}
        fields={[
          {
            name: "clientId",
            type: "hidden",
          },
          {
            name: "clientName",
            label: "Client Name",
            type: "text",
            placeholder: "Import client first",
            readOnly: true,
            required: true,
          },
          {
            name: "title",
            label: "Task Title",
            required: true,
          },
          {
            name: "description",
            label: "Description",
            type: "textarea",
            fullWidth: true,
          },
          {
            name: "assignedTo",
            label: "Assigned To",
            required: true,
          },
          {
            name: "category",
            label: "Category",
            placeholder: "GST / ITR / Audit",
          },
          {
            name: "dueDate",
            label: "Due Date",
            type: "date",
            required: true,
          },
          {
            name: "priority",
            label: "Priority",
            type: "select",
            options: [
              { label: "High", value: "High" },
              { label: "Medium", value: "Medium" },
              { label: "Low", value: "Low" },
            ],
          },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: STATUS_OPTIONS,
          },
        ]}
      />
    </>
  );
};
