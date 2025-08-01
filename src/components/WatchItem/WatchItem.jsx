import { Component } from 'react';
import './WatchItem.css';

  const divStyles = {
    color: 'red',
  }

  function toggleBackground (movie) {
    return {
      ...divStyles,
      backgroundColor: movie.isDone ? 'blue' : 'yellow'
    }
  }
export const WatchItem = ({ movie, onToggle, onDelete }) => {
  const { id, title, isDone } = movie;
  const onMovieDelete = (event) => {
    event.stopPropagation();
    onDelete(id);
  };
  return (
    <div
      className='watch-item'
      style={toggleBackground(movie)}
      onClick={() => onToggle(id)}
    >
      <p className='content'>{title}</p>
      <span className='delete-btn' onClick={onMovieDelete}>
        X
      </span>
    </div>
  );
};

export default WatchItem;
