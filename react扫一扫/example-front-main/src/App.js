import React from 'react';
import './App.less';
import {HashRouter, Switch, Route} from "react-router-dom"
import Main from "./main";
import Home from "./pages/login";

function App() {
    return (
        <div className="App">
            <HashRouter>
                <Switch>
                    <Route exact path={'/login'} component={Home}/>
                    <Route path={'/'} component={Main}/>
                </Switch>
            </HashRouter>
        </div>
    );
}

export default App;
