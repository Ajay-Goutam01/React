import Nav from './components/Nav'
import Section from './components/Section'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />

      {/* Ye main fix hai */}
      <div className="grow">
        <Section />
      </div>

      <Footer />
    </div>
  )
}

export default App