import React, { useEffect } from 'react';
import { Button, Col, DatePicker, Drawer, Form, Input, Row, Select, Space } from 'antd';
import type { InputProps } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const UrlInput: React.FC<InputProps> = (props) => {
  return (
    <Space.Compact>
      <Space.Addon>http://</Space.Addon>
      <Input style={{ width: '100%' }} {...props} />
      <Space.Addon>.com</Space.Addon>
    </Space.Compact>
  );
};
export default function DrawerNotes({ open, onClose, title, description, type, url }: { open: boolean, onClose: () => void, title?: string, description?: string, type?: string, url?: string  }) {
    const [form] = Form.useForm();
    const [noteType, setNoteType] = React.useState(type || 'school');
    const [noteTitle, setNoteTitle] = React.useState(title || '');
    const [noteDescription, setNoteDescription] = React.useState(description || '');
    const [noteUrl, setNoteUrl] = React.useState(url || '');


    useEffect(() => {
        console.log('noteType', noteType);
        console.log('noteTitle', noteTitle);
        console.log('noteDescription', noteDescription);
        console.log('noteUrl', noteUrl);
    }, [type, title, description, url])

    const handleSubmit = () => {
        form.validateFields();
        
    }
    
    return (
      <Drawer
        title="Create a new note"
        size={720}
        onClose={onClose}
        open={open}
        styles={{
          body: {
            paddingBottom: 80,
          },
        }}
        extra={
          <Space>
            <Button onClick={onClose}>Cancel</Button>
            <Button onClick={handleSubmit} type="primary">
              Submit
            </Button>
          </Space>
        }
      >
        <Form layout="vertical" requiredMark={false}>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true, message: 'Please enter note title' }]}
              >
                <Input placeholder="Title notes" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="type"
                label="Type"
                value={noteType}
                rules={[{ required: true, message: 'Please choose the type' }]}
              >
                <Select
                  placeholder="Please choose the type"
                  value={noteType}
                  onChange={(value) => setNoteType(value)}
                  options={[
                    { label: 'school', value: 'school' },
                    { label: 'work', value: 'work' },
                    { label: 'private', value: 'private' },
                    { label: 'other', value: 'other' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="url"
                label="Url"
                rules={[{ required: true, message: 'Please enter url' }]}
              >
                <UrlInput placeholder="Please enter url" value={noteUrl} onChange={(e) => setNoteUrl(e.target.value)} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="description"
                label="Description"
                rules={[
                  {
                    required: true,
                    message: 'Please enter note description',
                  },
                ]}
              >
                <Input.TextArea rows={4} placeholder="Please enter note description" value={noteDescription} onChange={(e) => setNoteDescription(e.target.value)} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Drawer>
    )
}