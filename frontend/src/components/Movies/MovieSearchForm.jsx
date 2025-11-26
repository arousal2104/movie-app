import { useState } from 'react';

function MovieSearchForm({ onSearch }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="映画タイトルで検索"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">検索</button>
    </form>
  );
}

export default MovieSearchForm;
