// import React from 'react';
// export default function PropsEx(props){
//     return(
//         <div>
//             <h1>Welcome To Props</h1>
//             <h3>My Name is {props.myName}</h3>
//             <h3>My Name is {props.lastName}</h3>
//         </div>
//     )
// }
// --------------------------------------------
//  import React from 'react';
//  function ImageComp(props){
//     return(
//         <div>
//             <img src={props.url} alt={props.alterNative} />
//         </div>
//     )
//  };
//  export {ImageComp}

// --------------------------------------------------
// import React from 'react';
// function Numberprop(numprops){
//     return(
//         <div>
//             <h1>My LuckyNumber is = {numprops.lucknum}</h1>
//         </div>
//     )
// }
// export {Numberprop}

// ---------------------------------------------------------
// import React from 'react'

//  function FunctionComponent(propsfunc) {
//   return (
//     <div>
//       <h1>Welcome to Functions</h1>
//       {/* <p>{propsfunc.myFunc()}</p> */}
//       <button onclick={propsfunc.myFunc}>Click Button..!</button>
//     </div>
//   )
// }
// function ObjComp(props){
//     return(
//         <>
//         <h1>Object Details</h1>
//         {/* <h2>Name : {props.obj.name}</h2>
//         <h2>Age : {props.obj.age}</h2> */}
//         {JSON.stringify(props.ObjComp)}
//         </>
//     )
// }
// export {FunctionComponent,ObjComp}

// -------------------------------------------------
// import React from 'react'

// export default function PropsEx(props) {
//   return (
//     <div>
//       {props.myArr.map((cv)=> {
//         return <h3>{cv}</h3>

// })}
//     </div>
//   )
// }

// -----------------------------------------------
// import React from 'react'

// export default function PropsEx(props) {
//   return (
//     <div>
//     <ol>
//       {props.myArr.map((cv)=> {
//         return <li>{cv}</li>

// })}
// </ol>
//     </div>
//   )
// }

// --------------------------------------------------------
// Class Component Examples:
// import React, { Component } from 'react'

// export default class PropsEx extends Component {
//   render() {
//     return (
//       <div>
//         <h1>Accessing props in Class Component</h1>
//         <p>Name : {this.props.name}</p>
//       </div>
//     )
//   }
// }
// ----------------------------------------------------
// Using Number
// import React, { Component } from 'react'

// export default class PropsEx extends Component {
//   render() {
//     return (
//       <div>
//         <h1>My LuckyNumber is = {this.props.lucknum}</h1>
//       </div>
//     );
//   }
// }

// -------------------------------------------------
// Using Function
// import React, { Component } from 'react'

// export  class FunctionComponent extends Component {
//   render() {
//     return (
//       <div>
//         <h1>Welcome to functions</h1>
//         <button onClick={this.props.myFunc}>Click Button..!</button>
//       </div>
//     )
//   }
// }
// ---------------------------------------------------
// using Object
// import React, { Component } from 'react'

// export  class ObjComp extends Component {
//   render() {
//     return (
//       <div>
//         <h1>Welcome to Object Props</h1>

//         <h2>Name: {this.props.obj.name}</h2>
//         <h2>Age: {this.props.obj.age}</h2>

//       </div>
//     )
//   }
// }
// ------------------------------------------------
// Using Array
// import React, { Component } from 'react'

// export default class PropsEx extends Component {
//   render() {
//     return (
//       <div>
//         <ol>
//         {this.props.myArr.map((cv)=>{
//           return <li>{cv}</li>
//         })}
//         </ol>
//       </div>
//     )
//   }
// }

// -----------------------------------
// Using Url
// import React, { Component } from 'react'
// import './propsEx.css'
// export default class PropsEx extends Component {
//   render() {
//     return (
//       <div style={{display:"flex",justifyContent:"center", alignItems:"center"}}>
//         <img src={this.props.url}
//         alt={this.props.alternative} /> 
//       </div>
//     )
//   }
// }
// ----------------------------------------------------




// ----------------------------------------
// Creating a card
// import React from 'react'
// import "./propsEx.css"
// export default function PropsEx(movie) {
//   return (
    // <div className="card">
    //   <img src="assests\OIP.jpg" alt="bahubali"/>
    //   <h2>Movie:bahubali</h2>
    //   <h4>Rating:4.5/5⭐</h4>
    // </div>
//     <div>
//       <div className="movie-card">
//         <img src={movie.url} alt={movie.alt}/>
//         <h2>Movie:{movie.name}</h2> 
//         <h4>Rating:{movie.rating}/5</h4>
//       </div>
//     </div>
//   )
// }


// --------------------------------------------------

// import React from 'react';
// import "./propsEx.css";

// export default function PropsEx(props) {

//   return (
//     <div className="movie-card">

//       <img
//         src={props.url}
//         alt={props.name}
//       />

//       <h1 className="movie-number">
//         {props.number}
//       </h1>

//     </div>
//   );
// }

// -------------------------------------------------------------
import React from "react";
import "./propsEx.css";

export default function PropsEx(movie) {
  return (
    <div className="movie-card">

      <img src={movie.url} alt={movie.name} />

      <div className="movie-details">
        <h2>{movie.name}</h2>

        <h4>⭐ Rating: {movie.rating}/5</h4>
      </div>

    </div>
  );
}


