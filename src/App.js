import logo from './logo.svg';
import './App.css';
import Test03 from './components/test/TestCom03';
import { Route, Routes } from 'react-router-dom';
import LoginCon from './containers/LoginCon';
import IndexCon from './containers/IndexCon';
import ListCon from "./containers/ListCon";
import DetailCon from "./containers/DetailCon";


function App() {
  return (<>
    <Routes>
      <Route path='/' element={<IndexCon />}/>
      <Route path='/login' element={<LoginCon />}/>
      <Route path="/list" element={<ListCon />} />
      <Route path="/detail/:username" element={<DetailCon />} />
    </Routes>
  </>);
}

export default App;
