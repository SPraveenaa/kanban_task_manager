import TaskCard from "./TaskCard";
import { Droppable } from "@hello-pangea/dnd";
import { useState } from "react";

const Column = ({ title, tasks, droppableId }) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  return (
    <Droppable
      droppableId={droppableId}
    >
      {(provided, snapshot) => {
        // snapshot.isDraggingOver tells if a draggable is over this column
        return (
          <div
                className={`w-1/3 p-4 rounded-lg shadow-lg min-h-[300px] flex flex-col
                    transition-all duration-300
                    ${snapshot.isDraggingOver ? "bg-blue-50 border-2 border-blue-300" : "bg-gray-50 border border-gray-200"}`}
                ref={provided.innerRef}
                {...provided.droppableProps}
        >

            <h2 className="text-xl font-semibold mb-4 text-center">{title}</h2>

            {tasks && tasks.length > 0 ? (
              tasks.map((task, index) => (
                <TaskCard key={task.id} task={task} index={index} />
              ))
            ) : (
              <p className="text-gray-400 text-center mt-6">No tasks</p>
            )}

            {provided.placeholder}
          </div>
        );
      }}
    </Droppable>
  );
};

export default Column;
