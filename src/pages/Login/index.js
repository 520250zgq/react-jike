import './index.scss'
import { Card, Form, Input, Button } from 'antd'
import logo from '@/assets/logo.png'
import { message  } from 'antd'
import { fetchLogin } from '@/store/modules/user'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  // 声明调用hook函数区域：
  const dispatch = useDispatch()
  const Navigate = useNavigate()

  // 声明方法区域：
      //点击登录按钮时触发， 参数values是表单输入数据
  const onFinish = async formValue => {
    await dispatch(fetchLogin(formValue))
    message.success('登录成功')
    Navigate('/')
  }




  // Dom区域渲染页面
   return (
    <div className="login">
      <Card className="login-container">
        <img className="login-logo" src={logo} alt="" />
        {/* 登录表单 */}
          <Form validateTrigger={['onBlur']} onFinish={ onFinish } >
            <Form.Item
              name="mobile"
              rules={[
                { required: true, message: '请输入手机号' },
                {
                  pattern: /^1[3-9]\d{9}$/,
                  message: '手机号码格式不对'
                }
              ]}
            >
              <Input size="large" placeholder="请输入手机号" />
            </Form.Item>
            
            <Form.Item
              name="code"
              rules={[
                { required: true, message: '请输入验证码' },
              ]}
            >
              <Input size="large" placeholder="请输入验证码" maxLength={6} />
            </Form.Item>
          
            <Form.Item>
              <Button type="primary" htmlType="submit" size="large" block>
                登录
              </Button>
            </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Login