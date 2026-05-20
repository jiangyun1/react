import React, {useEffect, useState} from 'react';
import {Alert, Breadcrumb} from 'antd';
import "./index.less"
import Foo from "../../components/foo";
import Bar from "../../components/bar";
import common from "../../common";
import Table from "antd/es/table";

function Home(props) {

    const [news, setNews] = useState([])

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: '标题',
            dataIndex: 'title',
            key: 'title',
        },
        {
            title: '新增时间',
            dataIndex: 'createdAt',
            key: 'createdAt',
        },
    ];

    useEffect(() => {
        common.ajax("get", "/api/example/news/list").then(res => {
            setNews(res.list)
        })

    }, [])


    return (
        <div className="Home">
            <Breadcrumb>
                <Breadcrumb.Item>Example</Breadcrumb.Item>
                <Breadcrumb.Item>Home</Breadcrumb.Item>
            </Breadcrumb>
            <div className="site-layout-background" style={{padding: 24, minHeight: 360}}>
                <Alert message="这是Home页面" type="success"/>

                <Foo></Foo>
                <Bar></Bar>

                <h2>表格示例</h2>
                <Table key='id' dataSource={news} columns={columns} pagination={false}/>

            </div>
        </div>
    );
}

export default Home;