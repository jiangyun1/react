import React from 'react';
import {Alert, Breadcrumb} from "antd";
import "./index.less"

function Setting(props) {
    return (
        <div className="Setting">

            <Breadcrumb>
                <Breadcrumb.Item>Example</Breadcrumb.Item>
                <Breadcrumb.Item>Setting</Breadcrumb.Item>
            </Breadcrumb>
            <div className="site-layout-background" style={{padding: 24, minHeight: 360}}>

                <Alert message="这是 项目设置 页面" type="success"/>


            </div>

        </div>
    );
}

export default Setting;