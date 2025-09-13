import {BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'
import {Toaster} from 'react-hot-toast'
import Header from './components/Header'
import Home from './pages/Home'
import AddClient from './Views/AddClient'
import ProjectInfo from './pages/ProjectInfo'
import NotFound from './pages/NotFound'
import AddProject from './Views/AddProject'




const App = () => {
  return (
    <div>
      <Toaster
  position="top-right"
  reverseOrder={true}
  toastOptions={{
    style: {
      fontSize: '14px',
      background: '#333',
      color: '#fff',
    },
  }}
  
/>
     

<Router>
   <Header />
<Routes>
  <Route path='/' element={<Home />} />
  <Route path='/add-client' element={<AddClient />} />
    <Route path='/add-project' element={<AddProject />} />
   <Route path='/project/:id' element={<ProjectInfo />} />
    <Route path='*' element={<NotFound />} />


</Routes>
</Router>
    </div>
  )
}

export default App
