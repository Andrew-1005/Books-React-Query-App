import { Outlet } from "react-router"
import Header from "../../widgets/Header"


function Layout() {
  return (
    <div className="body">
      <header>
        <Header/>
      </header>
      <main>
        <Outlet/>
      </main>
    </div>
  )
}

export default Layout
