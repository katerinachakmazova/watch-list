import { Component } from 'react'

export class Cat extends Component {
  render() {
    const mouse = this.props.mouse
    return (
      <>
        <p style={{fontSize: '20px'}}>
          Horiz: {mouse.x},
          vert: {mouse.y}
        </p>
      </>
    )
  }
}

export default Cat
