import {
  Card,
  Breadcrumb,
  Form,
  Button,
  Radio,
  Input,
  Upload,
  Space,
  Select,
  message
} from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import './index.scss'
import {request} from '@/utils/request'
import { useEffect, useState } from 'react'

// 替换 react-quill 为 tinymce
import { Editor } from '@tinymce/tinymce-react'
import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'

const { Option } = Select

const Publish = () => {
  // 数据
  const [channels, setChannels] = useState([])
 // 控制图片Type(通过value控制组件的上传显示)
  const [imageType, setImageType] = useState(1)
  const cacheImageList = useRef([])
  const [imageList, setImageList] = useState([])
  const [content, setContent] = useState('')

  // 调用方法   调用接口
  useEffect(() => {
      const fetchChannels = async () => {
      const res = await request.get('/channels')
      setChannels(res.data.channels)
    }
    fetchChannels()
  },[])
  // 发布文章
const onFinish = async (formValue) => {
  if (imageType !== imageList.length) return message.warning('图片类型和数量不一致')
  
  // 提取纯文本内容，避免传递循环引用对象
  const { channel_id, title } = formValue
  const params = {
    channel_id,
    // 使用 content 来获取编辑器的HTML内容
    content: content, 
    title,
    type: imageType,
    cover: {
      type: imageType,
      images: imageList.map(item => {
        // 确保图片已上传完成且有response数据
        if (item.response && item.response.data) {
          return item.response.data.url
        }
        return ''
      }).filter(url => url !== '')
    }
  }

  if (imageType !== imageList.length) return message.warning('图片类型和数量不一致')
    if (articleId) {
      // 编辑
      await request.put(`/mp/articles/${articleId}?draft=false`, params)
    } else {
      // 新增
      await request.post('/mp/articles?draft=false', params)
    }
    message.success(`${articleId ? '编辑' : '发布'}文章成功`)

    // 重置表单
    form.resetFields()
    // 重置封面相关状态
    setImageType(1)           // 重置图片类型为单图
    setImageList([])          // 清空图片列表
    cacheImageList.current = [] // 清空图片缓存
    setContent('')            // 清空编辑器内容
}
// 上传图片
      const onUploadChange = (info) => {
      setImageList(info.fileList)
      cacheImageList.current = info.fileList
  }
  const onTypeChange = (e) => {
    const type = e.target.value
    setImageType(type)
    if (type === 1) {
      // 单图，截取第一张展示
      const imgList = cacheImageList.current[0] ? [cacheImageList.current[0]] : []
      setImageList(imgList)
    } else if (type === 3) {
      // 三图，取所有图片展示
      setImageList(cacheImageList.current)
    }
  }
  
  // 回填数据
  const [searchParams] = useSearchParams()
  const articleId = searchParams.get('id')
  const [form] = Form.useForm() 

  useEffect(() => {
    async function getArticle () {
      const res = await request.get(`/mp/articles/${articleId}`)
      const { cover, ...formValue } = res.data
      // 1: 回填表单数据
      form.setFieldsValue({ ...formValue, type: cover.type })
      // 回填封面图片
      setImageType(cover.type) // 封面类型
      setImageList(cover.images.map(url => ({ url }))) // 封面list

    }
    if (articleId) {
      // 拉取数据回显
      getArticle()
    }
  }, [articleId, form])

  return (
    <div className="publish">
      <Card
        title={
          <Breadcrumb items={[
            { title: <Link to={'/'}>首页</Link> },
            { title: `${articleId ? '编辑文章' : '发布文章'}` },
          ]}
          />
        }
      >
        <Form
          form={form}
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ type: 1 }}
          onFinish={onFinish}
        >
          <Form.Item
            label="标题"
            name="title"
            rules={[{ required: true, message: '请输入文章标题' }]}
          >
            <Input placeholder="请输入文章标题" style={{ width: 400 }} />
          </Form.Item>
          <Form.Item
            label="频道"
            name="channel_id"
            rules={[{ required: true, message: '请选择文章频道' }]}
          >
            <Select placeholder="请选择文章频道" style={{ width: 400 }}>
              {channels.map(item => <Option key={item.id} value={item.id}>{item.name}</Option> )}


            </Select>
          </Form.Item>


      <Form.Item label="封面">

      <Form.Item name="type">
        <Radio.Group onChange={onTypeChange}>
          <Radio value={1}>单图</Radio>
          <Radio value={3}>三图</Radio>
          <Radio value={0}>无图</Radio>
        </Radio.Group>
      </Form.Item>

      {imageType > 0 && <Upload
        name="image"
        listType="picture-card"
        showUploadList
        action={'http://geek.itheima.net/v1_0/upload'}
        onChange={onUploadChange}
        fileList={imageList} 
        maxCount={imageType}
        multiple={imageType > 1}
      >
        <div style={{ marginTop: 8 }}>
          <PlusOutlined />
        </div>
      </Upload>}
    </Form.Item>


          <Form.Item
            label="内容"
            name="content"
            rules={[{ required: true, message: '请输入文章内容' }]}
          >
            {/* 富文本编辑器 组件 */}
            <Editor
              apiKey='qfe4l3bkqcwk7lq60q2fd8yttfqioff80g1qlf1vqtwc29e6' // 需要注册获取免费 API key
              onEditorChange={(content, editor) => {
                setContent(content)
              }}

              init={{
                height: 500,
                menubar: false,
                plugins: [
                  'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
                  'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                  'insertdatetime', 'media', 'table', 'preview', 'help', 'wordcount'
                ],
                toolbar: 'undo redo | blocks | ' +
                  'bold italic forecolor | alignleft aligncenter ' +
                  'alignright alignjustify | bullist numlist outdent indent | ' +
                  'removeformat | help',
                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
              }}
            />
          </Form.Item>


   


          <Form.Item wrapperCol={{ offset: 4 }}>
            <Space>
              <Button size="large" type="primary" htmlType="submit" >
                发布文章
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}



export default Publish