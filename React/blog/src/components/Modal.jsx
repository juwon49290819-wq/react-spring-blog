function Modal(props) {
  return (
    <div className='modal'>
      <h4>{props.post?.title}</h4>
      <p>작성자: {props.post?.userName}</p>
      <p>{props.post?.content}</p>
      <p>조회수: {props.post?.viewCount || 0}</p>

      <hr />

      <h4>댓글</h4>

      {
  props.comments.map(function(comment) {
    const isCommentOwner = props.loginUserId === comment.userId;

    return (
      <div key={comment.id}>
        {
          props.editCommentId === comment.id
          ? (
            <div>
              <input
                type="text"
                value={props.editCommentInput}
                onChange={function(e) {
                  props.setEditCommentInput(e.target.value);
                }}
              />

              <button onClick={function() {
                props.updateComment(comment.id);
              }}>
                수정 완료
              </button>
            </div>
          )
          : (
            <p>
              <b>{comment.userName}</b>: {comment.content}
            </p>
          )
        }

        {
          isCommentOwner === true
          ? (
            <>
              <button onClick={function() {
                props.startEditComment(comment);
              }}>
                댓글 수정
              </button>

              <button onClick={function() {
                props.deleteComment(comment.id);
              }}>
                댓글 삭제
              </button>
            </>
          )
          : null
        }
      </div>
    )
  })
}

      <input
        type="text"
        value={props.commentInput}
        placeholder="댓글 입력"
        onChange={function(e) {
          props.setCommentInput(e.target.value);
        }}
        onKeyDown={function(e) {
          if (e.key === 'Enter') {
            props.addComment();
          }
        }}
      />

      <button onClick={props.addComment}>
        댓글 작성
      </button><br />

      <button onClick={function() {
        props.setModalOpen(false);
      }}>
        닫기
      </button>
    </div>
  )
}

export default Modal;