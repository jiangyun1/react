import React, {useState} from 'react';
import {Link, Route, Switch} from "react-router-dom";

import ContextFoo from "./foo";

// 1. 创建一个上下文，并导出
export const MyContext = React.createContext({});

function Demo() {
    return (
        <div>
            <div>这是第一个页面</div>
            <div>
                <Link to={'/contextDemo/foo'}>去第二个页面</Link>
            </div>
        </div>

    )
}

function ContextDemo(props) {

    // 2. 需要在不同页面共享的数据
    const [nickname, setNickname] = useState(null);

    return (
        <div>
            <MyContext.Provider value={
                // 3. 将数据，放入Context中
                {nickname, setNickname}
            }>

                <h2>上下文示例</h2>

                <div>{nickname === null ? "未登录" : `你好:${nickname}`}</div>
                <br/>

                <Switch>
                    <Route exact path={'/contextDemo'} component={Demo}/>
                    <Route path={'/contextDemo/foo'} component={ContextFoo}/>
                </Switch>

            </MyContext.Provider>
        </div>
    );
}

export default ContextDemo;