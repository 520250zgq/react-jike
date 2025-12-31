import { Layout, Menu, Popconfirm } from 'antd'
import {
  HomeOutlined,
  DiffOutlined,
  EditOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import './index.scss'
import { Outlet, useNavigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { fetchUserInfo, clearUserInfo } from '@/store/modules/user'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'


const { Header, Sider } = Layout

const items = [
  {
    label: '首页',
    key: '/',
    icon: <HomeOutlined />,
  },
  {
    label: '文章管理',
    key: '/article',
    icon: <DiffOutlined />,
  },
  {
    label: '创建文章',
    key: '/publish',
    icon: <EditOutlined />,
  },
]


const GeekLayout = () => {
  // 声明调用hook函数区域：
  const navigate = useNavigate()
  const location = useLocation()
  const selectedKey = location.pathname
  const dispatch = useDispatch()

  // 方法逻辑区域：
  const menuClick = (route) => {
    navigate(route.key)
  }

  const loginOut = () => {
    dispatch(clearUserInfo())
    navigate('/login')
  }

  const name = useSelector(state => state.user.userInfo.name) 
  
  useEffect(() => { 
    dispatch(fetchUserInfo())
  }, [dispatch])

  return (
    <Layout>
      <Header className="header">
        <div className="logo" />
        <div className="user-info">
          <span className="user-name">{name}</span>
          <span className="user-logout">
            {/* 气泡确认框 */}
            <Popconfirm title="是否确认退出？" okText="退出" cancelText="取消" onConfirm={loginOut} >
              <LogoutOutlined /> 退出
            </Popconfirm>
          </span>
        </div>
      </Header>
      <Layout>
        <Sider width={200} className="site-layout-background">
          <Menu
            mode="inline"
            theme="dark"
            selectedKeys={selectedKey}
            items={items}
            style={{ height: '100%', borderRight: 0 }}
            onClick={menuClick}
            ></Menu>
        </Sider>
        <Layout className="layout-content" style={{ padding: 20 }}>
          <Outlet />
        </Layout>
      </Layout>
    </Layout>
  )
}
export default GeekLayout