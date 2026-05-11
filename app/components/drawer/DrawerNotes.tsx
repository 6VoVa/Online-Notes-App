'use client';

import React, { useEffect } from 'react';
import { Button, Col, Drawer, Form, Input, Row, Select, Space } from 'antd';
import type { InputProps } from 'antd';
import axios from 'axios';

const UrlInput: React.FC<InputProps> = (props) => {
  return (
    <Space.Compact>
      <Space.Addon>http://localhost:3000/notes/</Space.Addon>
      <Input style={{ width: '100%' }} {...props} />
    </Space.Compact>
  );
};

type DrawerNotesProps = {
  open: boolean;
  onClose: () => void;
  noteId?: number | string;
  title?: string;
  description?: string;
  type?: string;
  url?: string;
  getNotes?: () => Promise<void> | void;
  onSaved?: () => void;
};

export default function DrawerNotes({ open, onClose, noteId, title, description, type, url, getNotes, onSaved }: DrawerNotesProps) {
    const [form] = Form.useForm();

    useEffect(() => {
      if (!open) return;

      form.setFieldsValue({
        title: title ?? '',
        description: description ?? '',
        type: type ?? 'school',
        url: url ?? '',
      });
    }, [open, title, description, type, url, form]);

    const handleSubmit = async () => {
      const values = await form.validateFields();

      if (noteId !== undefined && noteId !== null) {
        await axios.patch(`http://localhost:3001/notes/${noteId}`, {
          ...values,
          updatedAt: new Date().toISOString(),
        });
      } else {
        const now = new Date().toISOString();

        await axios.post('http://localhost:3001/notes', {
          ...values,
          id: Date.now(),
          createdAt: now,
          updatedAt: now,
        });
      }

      onClose();
      onSaved?.();
      if (getNotes) {
        await getNotes();
      }
    };
    
    return (
      <Drawer
        title={noteId ? "Edit note" : "Create a new note"}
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
              {noteId ? "Save" : "Submit"}
            </Button>
          </Space>
        }
      >
        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          initialValues={{
            title: title ?? '',
            description: description ?? '',
            type: type ?? 'school',
            url: url ?? '',
          }}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="title"
                label="Title"
                rules={[{ required: true, message: 'Please enter note title' }]}
              >
                <Input placeholder="Title notes" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="type"
                label="Type"
                rules={[{ required: true, message: 'Please choose the type' }]}
              >
                <Select
                  placeholder="Please choose the type"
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
                label="Slug"
                rules={[{ required: true, message: 'Please enter slug' }]}
              >
                <UrlInput placeholder="Please enter slug" />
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
                <Input.TextArea rows={4} placeholder="Please enter note description" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Drawer>
    )
}
