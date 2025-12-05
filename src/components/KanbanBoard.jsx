import { useState, useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./Column";
import AddTaskModal from "./AddTaskModal";
import { saveTasks, loadTasks } from "../utils/localStorage";
import { TaskStatus, createTask } from "../types/task";

const KanbanBoard = () => {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const savedTasks = loadTasks();
    if (savedTasks.length > 0) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const handleAddTask = ({ title, description }) => {
    const newTask = createTask({
      id: Date.now().toString(),
      title,
      description,
      status: TaskStatus.TODO,
      createdAt: new Date().toISOString(),
    });
    setTasks([...tasks, newTask]);
  };

  const onDragEnd = (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    setTasks((prev) =>
      prev.map((task) =>
        task.id === draggableId
          ? { ...task, status: destination.droppableId }
          : task
      )
    );
  };

  const todoTasks = tasks.filter((t) => t.status === TaskStatus.TODO);
  const inProgressTasks = tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS);
  const doneTasks = tasks.filter((t) => t.status === TaskStatus.DONE);

  return (
    <>
      <div className="flex justify-end p-6">
        <button
          className="px-4 py-2 bg-green-600 text-white rounded"
          onClick={() => setIsModalOpen(true)}
        >
          + Add Task
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 p-6">
          <Column title="Todo" tasks={todoTasks} droppableId={TaskStatus.TODO} />
          <Column title="In Progress" tasks={inProgressTasks} droppableId={TaskStatus.IN_PROGRESS} />
          <Column title="Done" tasks={doneTasks} droppableId={TaskStatus.DONE} />
        </div>
      </DragDropContext>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddTask}
      />
    </>
  );
};

export default KanbanBoard;
