import {useState, useContext} from 'react'
import styled, {ThemeProvider} from 'styled-components'
import {lightTheme, darkTheme} from './styles/theme'
import GlobalStyles from './styles/GlobalStyles'
import TaskBoard from './classComponents/TaskBoard'
import Login from './components/Login'
import {AuthContext} from './context/AuthContext'

const AppContainer = styled.div`
  min-height: 100vh;
  background: ${({theme}) => theme.colors.background};
  color: ${({theme}) => theme.colors.text};
  transition: all 0.3s ease;
`

const ThemeToggleButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;

  padding: 10px 18px;
  border-radius: 50px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;

  display: flex;
  align-items: center;
  gap: 8px;

  background-color: transparent;
  color: white;

  &:hover {
    transform: scale(1.08);
    opacity: 0.95;
  }
`

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const {user} = useContext(AuthContext)

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <GlobalStyles />
      <AppContainer>
        <ThemeToggleButton type="button" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <>☀</> : <>🌙</>}
        </ThemeToggleButton>

        {user ? <TaskBoard /> : <Login />}
      </AppContainer>
    </ThemeProvider>
  )
}

export default App
