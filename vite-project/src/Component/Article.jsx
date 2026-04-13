// import React from 'react'

// function Article() {
//   return (
//     <div>
//         <h1>Article Title</h1>
//         <ul>
//             <li>Article Point 1</li>
//             <li>Article Point 2</li>
//             <li>Article Point 3</li>
//         </ul>
//         <h2>Article Subheading</h2>
//         <p>Article content goes here. This is a sample article to demonstrate the structure of an article component in React.</p>
//     </div>
//   )
// }

// export default Article
import React, { Component } from 'react'

 class Article extends Component {
   constructor(props) {
     super(props) 
     this.state = {
      count : 0
     }
    }


  render() {
    return (
      <div>
          <h1>Mohit</h1>
          <h3>{this.state.count}</h3>
          
          <button onClick={() => this.setState({count : this.state.count + 1})}>Increment</button>
          <button onClick={() => this.setState({count : this.state.count - 1})}>Decrement</button>
          <button onClick={() => this.setState({count : 0})}>Reset</button>
          <h3>{this.props.title}</h3>
          <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. voluptas , voluptate</p>

      </div>
    )
  }
}
export default Article