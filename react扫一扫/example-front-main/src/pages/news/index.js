import React, {useEffect, useState} from 'react'
import {
    Pagination, Breadcrumb, Button, Space, Input, Form, Row, Col, Modal, Checkbox, Table
} from 'antd'
import "./index.less"
import common from "../../common"
import moment from 'moment'

function News(props) {

    const [newsList, setNewsList] = useState([])

    const [searchForm] = Form.useForm();
    let [search, setSearch] = useState({})       //搜索内容

    let [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 10,
    })

    const [createModalVisible, setCreateModalVisible] = useState(false)
    const [editModalVisible, setEditModalVisible] = useState(false)
    const [createForm] = Form.useForm();
    const [editForm] = Form.useForm();

    const plainOptions = [
        {label: 'Apple', value: 1},
        {label: 'Pear', value: 2},
        {label: 'xxx', value: 3},
        {label: 'Orange', value: 4}]

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
        },
        {
            title: '标题',
            dataIndex: 'title',
        },
        {
            title: '新增时间',
            dataIndex: 'createdAt',
            render: (text, record, index) => {
                return moment(text, "YYYY-MM-DD HH:mm:ss").format('YYYY-MM-DD HH:mm')
            }
        },
        {
            title: '操作',
            align: "center",
            width: 180,
            fixed: "right",
            render: (text, record, index) => {
                return (
                    <>
                        <Button size={'small'} type={'link'} onClick={() => {
                            setEditModalVisible(true)
                            editForm.setFieldsValue(record)
                        }}>编辑</Button>
                        <Button size={'small'} type={'link'} onClick={() => {
                            common.confirm("确定要删除吗?", () => {
                                del(record.id)
                            })
                        }}>删除</Button>
                    </>
                )
            }
        }
    ];

    const init = () => {
        let params = {
            page: pagination.page,
            limit: pagination.limit,
            ...search
        }

        common.ajax("GET", "/api/example/news/list", params).then(data => {

            // 添加模拟数据，文章关联的tag id
            for (let i = 0; i < data.list.length; i++) {
                data.list[i].tags = [2, 3]
            }

            console.log(data.list)
            setNewsList(data.list)
            setPagination(data.pagination)
        })
    }

    const create = (data) => {
        common.loadingStart()
        common.ajax("POST", "/api/example/news/create", data).then(res => {
            common.toast("操作成功")
            setCreateModalVisible(false)
            init()
        }).finally(common.loadingStop)
    }

    const update = (data) => {
        common.loadingStart()
        common.ajax("POST", "/api/example/news/update", data).then(res => {
            common.toast("操作成功")
            setEditModalVisible(false)
            init()
        }).finally(common.loadingStop)
    }

    const del = (id) => {
        common.loadingStart()
        common.ajax("POST", "/api/example/news/delete", {id}).then(res => {
            common.toast("操作成功")
            init()
        }).finally(common.loadingStop)
    }

    useEffect(() => {
        init()
    }, [pagination.page, pagination.limit, search])


    return (
        <div className="News">

            <Breadcrumb>
                <Breadcrumb.Item>示例</Breadcrumb.Item>
                <Breadcrumb.Item>文章管理</Breadcrumb.Item>
            </Breadcrumb>

            <div style={{padding: 25, minHeight: 600}}>

                <div>
                    <Button type="primary" onClick={() => {
                        setCreateModalVisible(true)
                        createForm.setFieldsValue({title: ""})
                    }}>新增</Button>
                </div>

                <Form form={searchForm} style={{marginTop: 15}}>
                    <Row gutter={24}>
                        <Col span={8}>
                            <Form.Item label="标题" name="title">
                                <Input placeholder="标题"/>
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item>
                                <Space>
                                    <Button onClick={() => {
                                        setSearch(searchForm.getFieldsValue())
                                    }}>搜索</Button>

                                    <Button onClick={() => {

                                        let emptySearch = {
                                            title: '',
                                        }

                                        searchForm.setFieldsValue(emptySearch)
                                        setSearch(emptySearch)

                                    }}>清空</Button>
                                </Space>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>

                <Table rowKey={columns => columns.id} dataSource={newsList} columns={columns} pagination={false}/>

                {pagination.total < 5 ? '' :
                    <Pagination
                        style={{marginTop: 25}}
                        pageSizeOptions={['10', '20', '50', '100']}
                        onChange={(page, limit) => {
                            setPagination({...pagination, page, limit})
                        }}
                        onShowSizeChange={(page, limit) => {
                            setPagination({...pagination, page, limit})
                        }}
                        showTotal={total => `共${total}条`}
                        total={pagination.total}
                        defaultCurrent={pagination.page}
                        current={pagination.page}
                        defaultPageSize={pagination.limit}
                        showSizeChanger
                        showQuickJumper
                    />}

            </div>

            <Modal title="新增"
                   footer={false}
                   maskClosable={false}
                   visible={createModalVisible}
                   onCancel={() => {
                       setCreateModalVisible(false)
                   }}
            >
                <Form
                form={createForm}
                onFinish={(values) => {
                    create(values)
                }}
                labelCol={{span: 4}}
                wrapperCol={{span: 20}}
            >
                <Form.Item
                    label="标题"
                    name="title"
                    rules={[{required: true, message: '请输入标题'}]}
                >
                    <Input/>
                </Form.Item>

                <Form.Item
                    label="文章内容"
                    name="content"
                    rules={[{message: '请输入内容'}]}
                >
                    <Input/>
                </Form.Item>

                <Form.Item wrapperCol={{offset: 4, span: 20}}>
                    <Button type="primary" htmlType="submit">
                        保存
                    </Button>
                </Form.Item>
            </Form>
            </Modal>

            <Modal title="编辑" footer={false} maskClosable={false} visible={editModalVisible} onCancel={() => {
                setEditModalVisible(false)
            }}
            >
                <Form
                    form={editForm}
                    onFinish={(values) => {
                        console.log(values)
                        update(values)
                    }}
                    labelCol={{span: 4}}
                    wrapperCol={{span: 20}}
                >

                    <Form.Item
                        hidden={true}
                        name="id"
                    >
                        <Input/>
                    </Form.Item>
                    <Form.Item
                        label="标题"
                        name="title"
                        rules={[{required: true, message: '请输入标题'}]}
                    >
                        <Input/>
                    </Form.Item>

                    <Form.Item
                        label="标签"
                        name="tags"
                    >
                        <Checkbox.Group options={plainOptions}/>
                    </Form.Item>

                    <Form.Item wrapperCol={{offset: 4, span: 20}}>
                        <Button type="primary" htmlType="submit">
                            保存
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>

        </div>
    );
}

export default News
