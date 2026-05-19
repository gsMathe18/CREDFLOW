import LoanApplication from "./pages/LoanApplication";

import { Toaster } from "react-hot-toast";

function App() {

  return (

    <div className="min-h-screen bg-gray-100">

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,

          style: {
            background: "#000",
            color: "#fff",
            borderRadius: "8px",
            padding: "12px 16px",
            fontSize: "14px",
          },
        }}
      />

      <LoanApplication />

    </div>
  );
}

export default App;