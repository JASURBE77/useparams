import React, { useState } from "react"
import Header from "./components/Header"
import Homs from "./pages/Homs"
import UserPage from "./pages/UserPage"

const App = () => {
  const [selectedProductId, setSelectedProductId] = useState(null)

  return (
    <div>
      <Header />

      {!selectedProductId && <Homs onSelectProduct={setSelectedProductId} />}

      {selectedProductId && (
        <UserPage
          id={selectedProductId}
          onBack={() => setSelectedProductId(null)}
        />
      )}
    </div>
  )
}

export default App
