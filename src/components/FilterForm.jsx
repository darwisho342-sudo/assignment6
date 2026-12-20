function FilterForm({ filter, setFilter }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="title-filter">Filter by title</label>{" "}
      <input
        id="title-filter"
        type="text"
        placeholder="Filter by title..."
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />
    </form>
  );
}

export default FilterForm;
