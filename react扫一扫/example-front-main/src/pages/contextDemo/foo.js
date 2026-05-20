import React from 'react';
import {MyContext} from './index'
import {Button} from "antd";
import {Link} from "react-router-dom";

function ContextFoo(props) {
    return (
        <div>
            <div>这是第二个页面</div>

            <MyContext.Consumer>
                {value => {
                    return (
                        <div>

                            <Button onClick={() => {

                                // 模拟登录成功后，获取到昵称，将昵称传递到 Context 中
                                value.setNickname("Jack")

                            }}>登录</Button>

                            <div>
                                <Link to={'/contextDemo'}>返回第一个页面</Link>
                            </div>
                        </div>

                    )
                }}
            </MyContext.Consumer>

        </div>
    );
}

export default ContextFoo;