import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import {FunCom} from './FunCom.jsx';
import State  from './State';
import Props from './Props';
import Inpu from './Inputval.jsx';

import Passp from './Pass.jsx';
import Fra from './Reacfra.jsx';
import Constru from './Constru.jsx';

import CompMoun from './Compontmo.jsx';
import CompoUn from './CompoUn.jsx';
import Hooks from './hooks.jsx';
import Effect from './useeffect.jsx';
import UseProps from './useeffectprops.jsx';
import Usec from './useeffeeprwithc.jsx';


function App() {
  const [count, setCount] = useState(0);
  function getdata(){
    alert("hello devesh")
  }

  return (
    <div>
      <FunCom />
      <State />
      <Props />
      <Inpu />
      <Passp data={getdata} />
      <Fra />
      <Constru />
      <CompMoun /> 
      <CompoUn/>
      <Hooks/>
      <Effect/>
      <UseProps data={count}/>
      <button onClick={()=>setCount(count+1)}>Counter</button>
      <Usec/>
    </div>
  );
}

export default App;

