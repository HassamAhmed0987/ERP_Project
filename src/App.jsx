// import { useState } from 'react'
// import Sidebar from './components/sidebar'
// import { Routes, Route } from 'react-router-dom'
// import Customers from './pages/customer'

// function App() {
//   return (
//     <div className='grid-cols-12'>
//       <div className='col-span-3'>
//         <Sidebar />
//       </div>
//       <div className='col-span-9'>
//         <Routes>
//           <Route path='/customers' element={<Customers />} />
//         </Routes>
//       </div>
//     </div>
//   )
// }

// export default App


import Sidebar from './components/sidebar'
import { Routes, Route } from 'react-router-dom'
import Customers from './pages/customer'

function App() {
    return (
        <div className="grid min-h-screen grid-cols-12">

            {/* Sidebar */}
            <div className="col-span-2">
                <Sidebar />
            </div>

            {/* Main Content */}
            <main className="col-span-10 bg-slate-50">
                <Routes>
                    <Route
                        path="/customers"
                        element={<Customers />}
                    />
                </Routes>
            </main>

        </div>
    )
}

export default App

