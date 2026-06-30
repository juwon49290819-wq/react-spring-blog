function Pagination(props) {
  return (
    <div>
      <button
        disabled={props.page === 0}
        onClick={function() {
          props.fetchPostPage(props.page - 1);
        }}
      >
        이전
      </button>

      <span>
        {props.page + 1} / {props.totalPages}
      </span>

      <button
        disabled={props.page + 1 >= props.totalPages}
        onClick={function() {
          props.fetchPostPage(props.page + 1);
        }}
      >
        다음
      </button>
    </div>
  );
}

export default Pagination;