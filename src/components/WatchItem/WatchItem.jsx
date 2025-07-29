import { Component } from 'react'
import './WatchItem.css'
export class WatchItem extends Component {
  
  // componentDidMount() {
  //   this.idInter = setInterval(() => { console.log(`${Date.now()}`)}, 5000)
  // }
  // componentWillUnmount() {
  //   console.log('clear interval')
  //   clearInterval(this.idInter)
  // }

  onMovieDelete = (event) => {
    event.stopPropagation();
    this.props.onDelete(this.props.movie.id)
  }
  render() {
    const {id, title, isDone} = this.props.movie;
    const {onToggle} = this.props;
    return (
      <div 
        className={'watch-item '+ (isDone ? 'done' : '') }
        onClick = {() => onToggle(id)}
        >
        <p className='content'>{title}</p>
        <span 
          className='delete-btn'
          onClick = {this.onMovieDelete}
        >X</span>
      </div>
    )
  }
}

export default WatchItem
