import { Route, Routes } from "react-router-dom"
import Aside from "../partials/Aside"
import Header from "../partials/header"
import Events from "../pages/Events"
import Person from "../pages/Person"

function AppLayout() {
  return (
    <>
        <div className="w-full bg-gray-50 flex flex-col h-screen fixed">
          <Header />
          <div className="w-full flex justify-between p-6">
            <Aside />
            <main className="w-[84%]">
              <Routes>
                <Route path="/" element={<Events />} />
                <Route path="/events" element={<Events />} />
                <Route path="/users" element={<Person />}/>
              </Routes>
            </main>
          </div>
        </div>
    </>
  )
}

export default AppLayout