import { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import './App.css';
import RingLoader from 'react-spinners/RingLoader';
// import Mouse from './components/Mouse';
// import Cat from './components/Cat';
import WatchList from './components/WatchList/WatchList';
import WatchForm from './components/WatchForm/WatchForm';

function App() {
  const [arrMovies, setArrMovies] = useState([]);

  useEffect(getFromStorage, []);

  function getFromStorage() {
    const movies = JSON.parse(localStorage.getItem('movies'));
    if (!movies) {
      setArrMovies([]);
    } else {
      setArrMovies(movies);
    }
  }
  //   componentDidMount() {
  //   const movies = JSON.parse(localStorage.getItem('movies'))
  //   if(!movies){
  //     this.setState({
  //       movies: [],
  //     })
  //   }
  //   else{
  //     this.setState({
  //       movies: [...movies]
  //     })
  //   }

  // }

  function toggleToWatch(id) {
    const movies = arrMovies.map((movie) => {
      if (movie.id !== id) {
        return movie;
      }
      return { ...movie, isDone: !movie.isDone };
    });
    setArrMovies(movies);
    saveMovies(movies);
  }

  const addMovie = (movie) => {
    movie.id = nanoid();
    const movies = [...arrMovies, movie];
    setArrMovies(movies);
    saveMovies(movies);
  };

  const deleteMovie = (id) => {
    const movies = arrMovies.filter((movie) => movie.id !== id);
    setArrMovies(movies);
    saveMovies(movies);
  };

  const saveMovies = (movies) => {
    localStorage.setItem('movies', JSON.stringify(movies));
  };

  // componentDidUpdate() {
  //   console.log(`component was updated`)
  // }

  return (
    <>
      {this.state.movies.length === 0 && (
        <RingLoader color='#36d7b7' size='300' />
      )}
      <WatchList
        movies={arrMovies}
        onToggle={toggleToWatch}
        onDelete={deleteMovie}
      />
      <WatchForm onSubmit={addMovie} />
    </>
  );
}

export default App;
