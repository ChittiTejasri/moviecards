
// import React from 'react';
// import FirstComp from './MyComponents/FirstComp';

// function App(){
//   return(
//     <>
//     <FirstComp/>
//     </>
//   )
// }
// export default App;

// import React, {Component} from 'react';
// import PropsEx from './MyComponents/PropsEx';
// export default class App extends Component{
//   render(){
//     return(
//       <div>
//         <PropsEx myName="Hero" 
//         lastName="Zero"/>
//       </div>
//     )
    
//   }
// }
// --------------------------------------------
// import React, {Component} from 'react';

// import {ImageComp} from './MyComponents/PropsEx';
// export default class App extends Component{
//   render(){
//     return(
//       <div>
//         <ImageComp url="https://tse1.mm.bing.net/th/id/OIP.XTdil75iMBQs8D6Ycva_1QHaEI?r=0&pid=Api&h=220&P=0" alterNative="nature"/>
//       </div>
//     )
//   }
// }
// -----------------------------------------------
// import React, {Component} from 'react';

// import {Numberprop} from './MyComponents/PropsEx';
// export default class App extends Component{
//   render(){
//     return(
//       <div>
//         <Numberprop lucknum={13}/>
//       </div>
//     )
//   }
// }

// ------------------------------------------------------
// import React, {Component} from 'react';

// import {FunctionComponent} from './MyComponents/PropsEx';
// export default class App extends Component{
//   render(){
//     return(
//       <div>
//         <FunctionComponent 
//            myFunc={()=>
//             alert("I am Function")
//            }
//            />
//       </div>
//     )
//   }
// }
// ------------------------------------------------
// import React, {Component} from 'react';

// import {ObjComp} from './MyComponents/PropsEx';
// let myObj = {
//     name : "Hero",
//     age : 21
// };
// export default class App extends Component{
//     render(){
//         return(
//             <div>
//                 {/* <ObjComp obj={myObj} */}
//                 <ObjComp obj={{name:"Zero",age:21}}/>
//             </div>
//         )
//     }

// }

// -----------------------------------------------------
// import React, { Component } from 'react'
// import ArrayEx from "./MyComponents/PropsEx"
// let nuts=["groundnuts","Almonds","walnuts"]
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <ArrayEx myArr={nuts} />
//       </div>
//     )
//   }
// }
// ----------------------------------------------------
// import React, { Component } from 'react'
// import ArrayEx from "./MyComponents/PropsEx"
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <ArrayEx fruits={["Apple","Banana","Kiwi","Mango"]} />
//       </div>
//     )
//   }
// }

// ----------------------------------------------------------------
// Class Components Example
// import React, { Component } from 'react'
// import PropsEx from "./MyComponents/PropsEx"
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <PropsEx name="Hero"/>
//       </div>
//     )
//   }
// }

// ------------------------------------------------------
// using Number
// import React, { Component } from 'react';
// import PropsEX from './MyComponents/PropsEx';
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <PropsEX  lucknum = {13}/>
//       </div>
//     )
//   }
// }

// ---------------------------------------------------
// Using Function
// import React, { Component } from 'react'
// import {FunctionComponent} from './MyComponents/PropsEx';
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <FunctionComponent myFunc={() =>{
//           alert("I am a Function")
//         }} />
//       </div>
//     )
//   }
// }
// ------------------------------------------------------------
// Using Object
// import React, { Component } from 'react'
// import {ObjComp} from './MyComponents/PropsEx';

// let myObj={
//   name:"Tejasri",
//   age:22,
  
// };
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <ObjComp obj={myObj} />
//       </div>
//     );
//   }
// }
// ----------------------------------------------------
// Using Array
// import React, { Component } from 'react'
// import PropsEx from './MyComponents/PropsEx';
// let fruits=["Apple","kiwi","Mango","Banana"]
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <PropsEx myArr={fruits}/>
//       </div>
//     )
//   }
// }
// ------------------------------------------
// Using url
// import React, { Component } from 'react'
// import PropsEx from './MyComponents/PropsEx'
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         <PropsEx
//         url="https://images.stockcake.com/public/d/2/8/d289ec1f-7dfc-41ff-97b3-8b9636c2d760_large/peacock-displays-feathers-stockcake.jpg" alterNative="Peacock"/>
//       </div>
//     )
//   }
// }
// ---------------------------------------------
// import React, { Component } from 'react'
// import PropsEx from "./MyComponents/PropsEx"
// export default class App extends Component {
//   render() {
//     return (
//       <div style={{display: "flex", justifyContent:"center",alignItems:"center"}}>
//         <PropsEx url="assests\OIP.jpg" name="bahubali" rating={4.5} alt="bahubali"/>
//         <PropsEx url="assests\ishq.jpg" name="ishq" rating={4.7} alt="ishq"/>
//         <PropsEx url="assests\paradise.webp" name="paradise" rating={4.8} alt="paradise"/>
//         <PropsEx url="assests\Marco.jpeg" name="Macro" rating={5} alt="Macro"/>
//       </div>
//     );
//   }
// }
// -----------------------------------------------------------------

// import React, { Component } from 'react';
// import PropsEx from './MyComponents/PropsEx';
// import './App.css';

// export default class App extends Component {

//   constructor(props) {
//     super(props);
//     this.movieRef = React.createRef();
//   }

//   scrollRight = () => {
//     this.movieRef.current.scrollBy({
//       left: 450,
//       behavior: "smooth"
//     });
//   };

//   render() {
//     return (
//       <div className="trending-section">

//         <h2>Trending Now</h2>

//         <div className="movie-wrapper">

//           <div className="movie-container" ref={this.movieRef}>

//             <PropsEx
//               url="assests/OIP.jpg"
//               name="bahubali"
//               rating={4.5}
//               number={1}
//             />

//             <PropsEx
//               url="assests/ishq.jpg"
//               name="ishq"
//               rating={4.7}
//               number={2}
//             />

//             <PropsEx
//               url="assests\paradise.webp"
//               name="paradise"
//               rating={4.8}
//               number={3}
//             />

//             <PropsEx
//               url="assests\Macro.jpeg"
//               name="Marco"
//               rating={4.9}
//               number={4}
//             />

//             <PropsEx
//               url="assests\sambala.avif"
//               name="sambala"
//               rating={4.6}
//               number={5}
//             />

//             <PropsEx
//               url="assests\Acharya.jpg"
//               name="Aacharya"
//               rating={4.4}
//               number={6}
//             />

//             <PropsEx
//                url="assests\Sankranthiki Vasthunam.jpg"
//                name="Sankrathiki vastunam"
//                rating={4.5}
//                number={7}
//                />
            
//              <PropsEx
//                url="assests\Hii Nanna.avif"
//                name="Hii Nanna"
//                rating={4.6}
//                number={8}
//                />

//           </div>

//           <button
//             className="next-button"
//             onClick={this.scrollRight}
//           >
            
//           </button>

//         </div>

//       </div>
//     );
//   }
// }

// ----------------------------------------------------------

import React from "react";
import "./App.css"
import PropsEx from "./MyComponents/PropsEx";
let movies = [
    { url: "assests/Acharya.jpg", name: "Acharya", rating: 4.5 },
    { url: "assests/ishq.jpg", name: "ishq", rating: 4.6 },
    { url: "assests/Sankranthiki Vasthunam.jpg", name: "SankranthikiVasthunam", rating: 4.8 }
];

export default function App() {
    return (
        <div className="trending-section">
            <h2>Trending Movies</h2>

            <div className="movie-container">
             <PropsEx
             url={movies[0].url}
             name={movies[0].name}
             rating={movies[0].rating}/>
             <PropsEx
             url={movies[1].url}
             name={movies[1].name}
             rating={movies[1].rating}/>
                {movies.map((cv) => {
                   return (
                        <PropsEx
                           url={cv.url}
                           name={cv.name}
                           rating={cv.rating}
                       />
                   )
                })} 

            </div>
        </div>
    )
}
// ------------------------------------
// State Component
// import React from 'react';
// import StateEx from './MyComponents/StateEx';
// export default function App() {
//   return (
//     <div>
//       <StateEx />
//     </div>
//   );
// }

