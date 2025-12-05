import { Draggable } from "@hello-pangea/dnd";

const TaskCard = ({ task, index }) => {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`bg-white p-3 rounded shadow mb-3 cursor-move
            transition-transform duration-200
            ${snapshot.isDragging ? "scale-105 shadow-lg" : ""}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <h3 className="font-semibold">{task.title}</h3>
          {task.description && (
            <p className="text-gray-600 text-sm">{task.description}</p>
          )}
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
