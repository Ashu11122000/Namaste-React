// src/components/dashboard/TaskBoard.jsx
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { useState } from "react";

const initialData = {
  todo: [
    { id: "task-1", content: "Create wireframes" },
    { id: "task-2", content: "Write API documentation" },
  ],
  inProgress: [{ id: "task-3", content: "Develop login page" }],
  completed: [{ id: "task-4", content: "Set up project repo" }],
};

const columnColors = {
  todo: "bg-yellow-50",
  inProgress: "bg-blue-50",
  completed: "bg-green-50",
};

const TaskBoard = () => {
  const [tasks, setTasks] = useState(initialData);
  const [newTask, setNewTask] = useState("");

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceTasks = Array.from(tasks[source.droppableId]);
    const [movedTask] = sourceTasks.splice(source.index, 1);
    const destTasks = Array.from(tasks[destination.droppableId]);
    destTasks.splice(destination.index, 0, movedTask);

    setTasks({
      ...tasks,
      [source.droppableId]: sourceTasks,
      [destination.droppableId]: destTasks,
    });
  };

  const addTask = (colId) => {
    if (!newTask.trim()) return;
    const newTaskObj = { id: `task-${Date.now()}`, content: newTask };
    setTasks({ ...tasks, [colId]: [...tasks[colId], newTaskObj] });
    setNewTask("");
  };

  const editTask = (colId, taskId, newContent) => {
    const updated = tasks[colId].map((task) =>
      task.id === taskId ? { ...task, content: newContent } : task
    );
    setTasks({ ...tasks, [colId]: updated });
  };

  const columns = [
    { id: "todo", title: "To Do" },
    { id: "inProgress", title: "In Progress" },
    { id: "completed", title: "Completed" },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* TaskBoard full width */}
      <div className="w-full overflow-x-auto">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex gap-6 min-w-[900px]">
            {columns.map((col) => (
              <Droppable key={col.id} droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    className={`p-4 rounded-2xl shadow-md transition-all duration-300 min-w-[280px] flex-shrink-0 ${
                      snapshot.isDraggingOver ? "shadow-lg scale-105" : ""
                    } ${columnColors[col.id]}`}
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                  >
                    <h3 className="font-semibold text-lg mb-4 text-gray-700">
                      {col.title} ({tasks[col.id].length})
                    </h3>

                    {/* Add Task */}
                    <div className="flex mb-3">
                      <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        className="flex-1 border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Add a new task..."
                      />
                      <button
                        onClick={() => addTask(col.id)}
                        className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        Add
                      </button>
                    </div>

                    <div className="space-y-3">
                      {tasks[col.id].map((task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <TaskItem
                              task={task}
                              provided={provided}
                              snapshot={snapshot}
                              onEdit={(newContent) =>
                                editTask(col.id, task.id, newContent)
                              }
                            />
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </DragDropContext>
      </div>

      {/* Sections below TaskBoard */}
      <div className="flex flex-col gap-6">
{/* Premium Checklist */}
<div className="bg-white p-6 rounded-2xl shadow-xl">
  <h4 className="font-bold text-xl mb-4 text-gray-800">Checklist</h4>
  <div className="space-y-5">
    {[
      { label: "Office Tour", value: 100, color: "from-green-400 to-green-600", icon: "🏢" },
      { label: "Introduction to Management", value: 95, color: "from-purple-400 to-purple-600", icon: "👔" },
      { label: "Work Tools Setup", value: 35, color: "from-yellow-400 to-yellow-600", icon: "🛠️" },
      { label: "Intro to Colleagues", value: 0, color: "from-gray-300 to-gray-500", icon: "👥" },
    ].map((item, idx) => (
      <div key={idx} className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 font-medium text-gray-700">
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </div>
          <span className="text-sm font-semibold text-gray-600">{item.value}%</span>
        </div>
        <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
          <div
            className={`h-3 rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`}
            style={{ width: `${item.value}%` }}
          ></div>
        </div>
      </div>
    ))}
  </div>
</div>

      </div>
    </div>
  );
};

const TaskItem = ({ task, provided, snapshot, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(task.content);

  const handleEdit = (e) => {
    if (e.key === "Enter") {
      setIsEditing(false);
      onEdit(content);
    }
  };

  return (
    <div
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      className={`p-3 rounded-lg shadow-sm border transition-all duration-200 cursor-pointer ${
        snapshot.isDragging ? "bg-gray-200 shadow-lg scale-105" : "bg-white"
      }`}
      onDoubleClick={() => setIsEditing(true)}
    >
      {isEditing ? (
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleEdit}
          autoFocus
          className="w-full border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      ) : (
        <span>{content}</span>
      )}
    </div>
  );
};

export default TaskBoard;
