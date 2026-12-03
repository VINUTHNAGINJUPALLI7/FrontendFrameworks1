import './App.css'
import Sample from './Sample';
import Sample1 from './Sample1';
import ArrayEx from './ArrayEx';
import Student from './Student';

function App() {
  return (
    <div style={{textAlign:"center",color:"orange"}}>
      <h2>Hello!</h2>
      {/* <Sample /> */}
      {/* <Sample1 /> */}
      {/* <ArrayEx /> */}
      <Student />   {/* ✅ fixed */}
    </div>
  )
}

export default App
