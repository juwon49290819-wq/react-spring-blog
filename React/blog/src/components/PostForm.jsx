function PostForm(props) {
  return (
    <div>
      <input
        type="text"
        value={props.inputValue}
        placeholder="제목"
        onChange={function(e) {
          props.setInputValue(e.target.value);
        }}
      />

      <input
        type="text"
        value={props.contentValue}
        placeholder="내용"
        onChange={function(e) {
          props.setContentValue(e.target.value);
        }}
        onKeyDown={function(e) {
          if (e.key === 'Enter') {
            props.addPost();
          }
        }}
      />

      <button onClick={props.addPost}>
        {props.editId === null ? '글 추가' : '수정 완료'}
      </button>
    </div>
  );
}

export default PostForm;