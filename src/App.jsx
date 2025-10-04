import { Layout } from './components/Layout'
import { ButtonEl } from './components/Button/Button'
import { GlobalStyle } from './components/GlobalStyle'
import { Card } from './components/Card/Card'

import './App.css'


function App() {
  
  return (
    <Layout>
      <ButtonEl />
      <Card/>
      <GlobalStyle/>
    </Layout>
  )
}

export default App
