import KanbanBoard from "./components/KanbanBoard";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <h1 className="text-3xl font-bold text-center py-6">
        Kanban Task Manager
      </h1>
      <KanbanBoard />
    </div>
  );
}

export default App;
