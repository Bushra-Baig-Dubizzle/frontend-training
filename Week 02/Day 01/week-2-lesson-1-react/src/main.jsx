import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import '@ant-design/v5-patch-for-react-19'
import { ConfigProvider } from 'antd'
import './index.css'
import App from './App.jsx'
import AppRoutes from './routes/AppRoute.jsx'
import store from './store/store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Provider store={store}>
      <ConfigProvider theme={{ token: { colorPrimary: '#001543' } }}>
        <AppRoutes />
      </ConfigProvider>
    </Provider>
  </StrictMode>,
)
