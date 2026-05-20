import React, {useState} from 'react';
import {Layout, Menu} from 'antd';
import {DesktopOutlined, FileOutlined, PieChartOutlined, TeamOutlined,} from '@ant-design/icons';
import {Route, Switch} from "react-router-dom";
import Home from "./pages/home";
import Setting from "./pages/setting";
import News from "./pages/news";

import ContextDemo from "./pages/contextDemo";

const {Header, Content, Footer, Sider} = Layout;
const {SubMenu} = Menu;


function Main(props) {

    const [collapsed, setCollapsed] = useState(false)

    let handleClick = (e) => {
        props.history.push(e.key)
    }

    return (
        <Layout style={{minHeight: '100vh'}}>
            <Sider collapsible collapsed={collapsed} onCollapse={(collapse) => {
                setCollapsed(collapse)
            }}>
                <div className="logo"/>
                <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" onClick={handleClick}>
                    <Menu.Item key="/" icon={<PieChartOutlined/>}>
                        Home
                    </Menu.Item>

                    <Menu.Item key="/setting" icon={<DesktopOutlined/>}>
                        Setting
                    </Menu.Item>

                    <Menu.Item key="/news" icon={<DesktopOutlined/>}>
                        文章管理
                    </Menu.Item>

                    <Menu.Item key="/contextDemo" icon={<FileOutlined/>}>
                        contextDemo
                    </Menu.Item>


                    {/*<SubMenu key="sub2" icon={<TeamOutlined/>} title="Team">*/}
                    {/*    <Menu.Item key="6">Team 1</Menu.Item>*/}
                    {/*    <Menu.Item key="8">Team 2</Menu.Item>*/}
                    {/*</SubMenu>*/}

                </Menu>
            </Sider>

            <Layout className="site-layout">
                <Header className="site-layout-background" style={{padding: 0}}/>

                <Content style={{margin: '0 16px', padding: '16px 0'}}>
                    <Switch>
                        <Route exact path={'/'} component={Home}/>
                        <Route path={'/setting'} component={Setting}/>
                        <Route path={'/news'} component={News}/>
                        <Route path={'/contextDemo'} component={ContextDemo}/>
                    </Switch>
                </Content>

                <Footer style={{textAlign: 'center'}}>Ant Design ©2018 Created by Ant UED</Footer>

            </Layout>
        </Layout>

    );
}

export default Main;