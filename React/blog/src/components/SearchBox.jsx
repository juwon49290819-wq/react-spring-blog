function SearchBox(props) {
  return (
    <div>
      <input
        type="text"
        value={props.searchKeyword}
        placeholder="게시글 검색"
        onChange={function(e) {
          props.setSearchKeyword(e.target.value);
        }}
        onKeyDown={function(e) {
          if (e.key === 'Enter') {
            props.searchPosts();
          }
        }}
      />

      <button onClick={props.searchPosts}>검색</button>

      <button onClick={function() {
        props.setSearchKeyword('');
        props.fetchPostPage(0);
      }}>
        전체 보기
      </button>
    </div>
  );
}

export default SearchBox;